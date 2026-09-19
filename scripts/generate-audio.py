"""Pre-renders an audio clip for every card in every language pack.

Firefox ships no voices of its own — it can only speak with a voice installed in
the OS, and a Windows or Linux box without the right speech pack has none for
that language. So pronunciation cannot rely on the Web Speech API alone. These
clips are generated once, committed, and served from the app itself, which works
in every engine and needs no network at use time.

Usage (from the project root):

    pip install edge-tts
    npm run audio                      # every language
    npm run audio -- --lang fr         # one language; repeat --lang for several

`npm run audio` runs scripts/extract-phrases.mjs first, which writes
scripts/phrases/<lang>.json from the registry and the packs, then this script,
which reads those files and writes:

    public/audio/<lang>/<stem>.mp3     one clip per distinct spoken text
    app/data/audio/<lang>.ts           the text -> stem lookup the client uses

Existing clips are left alone, so re-running after adding cards only fetches the
new ones. Options:

    --lang <id>   only this language (repeatable; default: every language found)
    --force       re-render everything, e.g. after changing a language's voice
    --prune       delete clips no card references — listed first, then removed
    --dry-run     make no network calls; report what would render and still
                  write the manifest for the clips already on disk
"""

from __future__ import annotations

import argparse
import asyncio
import hashlib
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PHRASES_DIR = ROOT / "scripts" / "phrases"
AUDIO_DIR = ROOT / "public" / "audio"
MANIFEST_DIR = ROOT / "app" / "data" / "audio"

# Enough to keep the run short without hammering the endpoint.
CONCURRENCY = 6
ATTEMPTS = 3

# Long enough to be collision-free across a deck this size, short enough to keep
# the manifest that ships to the browser small. Changing this re-stems every clip.
STEM_LENGTH = 12

# A run of underscores is a blank for the learner to fill in ("私は___です"), not
# something to sound out — read literally, the voice works through the run one
# character at a time. A blank of any length, full-width or ASCII, is held open
# as silence instead, leaving room to say the missing word. The same gap
# separates the readings of a "/" alternation — see speech_segments() below.
BLANK = re.compile(r"[＿_]+")
PAUSE = 0.6

# A "/" (half- or full-width) in a card's text always means two spoken options
# ("Un / Une"): each is spoken separately with a pause between, the same gap a
# blank gets. Alternations are rare — a card uses "/" only when the language
# really has two spoken options — so there is no pronunciation comparison.
SLASH = re.compile(r"\s*[/／]\s*")


def speech_segments(spoken: str) -> list[str]:
    """The card's spoken text, split into the pieces the voice says separately."""
    return SLASH.split(spoken) if ("/" in spoken or "／" in spoken) else [spoken]


# One frame of digital silence in the format edge-tts returns (MPEG-2 Layer III,
# 24 kHz, 48 kbps, mono): its own 4-byte frame header followed by an empty frame
# body, which decodes to 576 silent samples. Building the pause out of frames the
# voice already produces keeps concatenation valid and this script's only
# dependency `edge-tts` — there is no encoder to install.
SILENT_FRAME = bytes.fromhex("fff364c4") + bytes(140)
FRAME_SECONDS = 576 / 24_000


def silence(seconds: float) -> bytes:
    """A run of silent frames lasting about `seconds`, to the nearest frame."""
    return SILENT_FRAME * round(seconds / FRAME_SECONDS)


def speech_parts(text: str) -> list[str]:
    """One segment split at its blanks — the pieces the voice actually reads.

    Every joint between two pieces is a blank, and becomes a pause.

    A piece with no letter or digit in it — the "?" left over after "Où est ___ ?"
    — is treated as empty: the voice has nothing to say for bare punctuation and
    the endpoint returns no audio at all, which would fail the whole card.
    """
    pieces = [part.strip() for part in BLANK.split(text)]
    return [p if any(ch.isalnum() for ch in p) else "" for p in pieces]


def card_parts(spoken: str) -> list[str]:
    """Every pause-separated piece of one card, in speaking order.

    A card can be split by a "/" alternation (speech_segments) and each side of
    that can itself be split by a blank (speech_parts) — nesting the two keeps a
    card correct even if it ever needs both at once.
    """
    parts: list[str] = []
    for segment in speech_segments(spoken):
        parts.extend(speech_parts(segment))
    return parts


def stem_for(parts: list[str]) -> str:
    """Content-addressed name, so editing a card's text yields a fresh clip.

    Keyed on how the card sounds rather than how it is written: changing the
    length of a pause re-renders exactly the clips that have one and leaves the
    rest alone, and two cards that sound identical share a clip. A card with no
    pause is a single part, keyed on itself unchanged — which is what keeps every
    clip rendered before the app went multi-language valid.
    """
    recipe = f"\x00pause:{PAUSE}\x00".join(parts)
    return hashlib.sha256(recipe.encode("utf-8")).hexdigest()[:STEM_LENGTH]


async def synthesise(edge_tts, text: str, voice: str, rate: str) -> bytes:
    """The voice reading one uninterrupted piece of text."""
    communicate = edge_tts.Communicate(text, voice, rate=rate)
    audio = bytearray()
    async for chunk in communicate.stream():
        if chunk["type"] == "audio":
            audio.extend(chunk["data"])
    if not audio:
        raise RuntimeError("no audio returned")
    return bytes(audio)


async def render(edge_tts, parts: list[str], path: Path, voice: str, rate: str) -> None:
    """Writes one clip, retrying — this is a network call and does flake."""
    for attempt in range(1, ATTEMPTS + 1):
        try:
            audio = bytearray()
            for index, part in enumerate(parts):
                # Every piece after the first follows a pause, so the pause
                # goes in front of it — including when the piece is empty,
                # which is a blank at one end of the card.
                if index:
                    audio.extend(silence(PAUSE))
                if part:
                    audio.extend(await synthesise(edge_tts, part, voice, rate))
            # Write via a temp file so an interrupted run cannot leave a
            # truncated clip that a later run would treat as already done.
            tmp = path.with_suffix(".partial")
            tmp.write_bytes(bytes(audio))
            tmp.replace(path)
            return
        except Exception as err:  # noqa: BLE001 - reported and retried below
            if attempt == ATTEMPTS:
                raise
            print(f"  retry {attempt}/{ATTEMPTS - 1} for {parts!r}: {err}", file=sys.stderr)
            await asyncio.sleep(1.5 * attempt)


def write_manifest(lang: str, entries: list[tuple[str, str]]) -> Path:
    """Emits the display text -> clip lookup the client uses to pick a file.

    Keyed on every form a card is displayed in, which is what the client looks
    clips up by; the clip itself is rendered from the card's spoken text, so a
    card with a "/" alternation, a Zhuyin symbol spoken as a syllable, or a
    Traditional form of Simplified text still resolves to the right file.
    """
    body = "\n".join(
        f"  {json.dumps(display, ensure_ascii=False)}: {json.dumps(stem)}," for display, stem in entries
    )
    path = MANIFEST_DIR / f"{lang}.ts"
    path.write_text(
        "// GENERATED FILE - do not edit by hand.\n"
        f"// Run `npm run audio -- --lang {lang}` to regenerate.\n"
        "\n"
        "/**\n"
        f" * Maps a card's text to the stem of its pre-rendered clip under\n"
        f" * `/audio/{lang}/`. Bundled audio is what makes pronunciation work in Firefox,\n"
        " * which has no voice of its own to fall back on.\n"
        " */\n"
        "export const audioClips: Readonly<Record<string, string>> = {\n"
        f"{body}\n"
        "};\n",
        encoding="utf-8",
    )
    return path


def load(lang: str) -> dict:
    path = PHRASES_DIR / f"{lang}.json"
    if not path.exists():
        raise FileNotFoundError(f"missing {path.relative_to(ROOT)} - run scripts/extract-phrases.mjs first")
    return json.loads(path.read_text(encoding="utf-8"))


async def run_language(edge_tts, lang: str, args: argparse.Namespace) -> int:
    data = load(lang)
    voice, rate = data["voice"], data["rate"]
    out_dir = AUDIO_DIR / lang
    out_dir.mkdir(parents=True, exist_ok=True)
    MANIFEST_DIR.mkdir(parents=True, exist_ok=True)

    # One clip per phrase, plus the manifest entries for every form it displays as.
    cards: list[tuple[list[str], list[str]]] = []  # (spoken parts, display forms)
    for p in data["phrases"]:
        spoken = p.get("speak") or p["text"]
        cards.append((card_parts(spoken), [p["text"], *p.get("alts", [])]))

    collisions: dict[str, tuple[str, ...]] = {}
    for parts, _ in cards:
        stem, key = stem_for(parts), tuple(parts)
        # Compared on the pieces, not the text: cards that differ only in how
        # long their blank is sound the same and rightly share a clip.
        if stem in collisions and collisions[stem] != key:
            print(f"hash collision: {collisions[stem]!r} and {key!r}", file=sys.stderr)
            return 1
        collisions[stem] = key

    todo = list({stem_for(parts): (parts, out_dir / f"{stem_for(parts)}.mp3") for parts, _ in cards}.values())
    if not args.force:
        todo = [(parts, p) for parts, p in todo if not p.exists() or p.stat().st_size == 0]

    print(f"[{lang}] {len(cards)} phrases, {len(todo)} to render with {voice}")
    failures: list[str] = []

    if args.dry_run:
        for parts, _ in todo:
            print(f"  would render: {' _ '.join(parts)}")
    else:
        semaphore = asyncio.Semaphore(CONCURRENCY)
        done = 0

        async def worker(parts: list[str], path: Path) -> None:
            nonlocal done
            async with semaphore:
                try:
                    await render(edge_tts, parts, path, voice, rate)
                except Exception as err:  # noqa: BLE001 - collected, reported at the end
                    failures.append("".join(parts))
                    print(f"FAILED {parts!r}: {err}", file=sys.stderr)
                done += 1
                if done % 25 == 0 or done == len(todo):
                    print(f"  {done}/{len(todo)}")

        await asyncio.gather(*(worker(parts, p) for parts, p in todo))

    # Only phrases that actually have a clip belong in the manifest; a missing
    # entry makes the app fall back to Web Speech rather than 404 on play.
    entries: list[tuple[str, str]] = []
    have = 0
    for parts, displays in cards:
        stem = stem_for(parts)
        if (out_dir / f"{stem}.mp3").exists():
            have += 1
            entries.extend((display, stem) for display in displays)
    manifest = write_manifest(lang, entries)

    wanted = {f"{stem_for(parts)}.mp3" for parts, _ in cards}
    orphans = sorted(p.name for p in out_dir.glob("*.mp3") if p.name not in wanted)
    if orphans:
        print(f"[{lang}] {len(orphans)} clip(s) no longer referenced by any card:")
        for name in orphans:
            print(f"  {name}")
        if args.prune:
            for name in orphans:
                (out_dir / name).unlink()
            print(f"[{lang}] pruned {len(orphans)} clip(s)")
    for leftover in out_dir.glob("*.partial"):
        leftover.unlink()

    total = sum(p.stat().st_size for p in out_dir.glob("*.mp3"))
    print(f"[{lang}] {have}/{len(cards)} clips present, {total / 1_048_576:.1f} MiB total")
    print(f"[{lang}] manifest -> {manifest.relative_to(ROOT)}")

    if failures:
        print(f"[{lang}] {len(failures)} phrase(s) failed; re-run to retry them", file=sys.stderr)
        return 1
    return 0


async def main() -> int:
    # Card text is not ASCII, and a Windows console defaults to a legacy code page.
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8")

    parser = argparse.ArgumentParser(description="Pre-render pronunciation clips for every language pack.")
    parser.add_argument("--lang", action="append", help="language id; repeatable; default: all")
    parser.add_argument("--force", action="store_true", help="re-render every clip")
    parser.add_argument("--prune", action="store_true", help="delete clips no card references")
    parser.add_argument("--dry-run", action="store_true", help="no network; write the manifest for clips on disk")
    args = parser.parse_args()

    langs = args.lang or sorted(p.stem for p in PHRASES_DIR.glob("*.json"))
    if not langs:
        print(f"no {PHRASES_DIR.relative_to(ROOT)}/*.json - run scripts/extract-phrases.mjs first", file=sys.stderr)
        return 1

    edge_tts = None
    if not args.dry_run:
        import edge_tts  # noqa: PLC0415 - only needed when rendering

    status = 0
    for lang in langs:
        try:
            status |= await run_language(edge_tts, lang, args)
        except FileNotFoundError as err:
            print(err, file=sys.stderr)
            status = 1
    return status


if __name__ == "__main__":
    raise SystemExit(asyncio.run(main()))
