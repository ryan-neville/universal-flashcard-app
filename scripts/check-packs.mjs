// Consistency checks across the catalogue, the packs and the audio. Exits
// non-zero if any check fails; warnings are printed but do not fail the run.
//
//   npm run check
//
// It is a manual gate (see README), not wired into CI, which only releases.
// Requires Node 22.6+ (TypeScript type stripping).
import { existsSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { catalog } from "../app/data/catalog.ts";
import { languages } from "../app/data/languages.ts";
import { buildPack } from "../app/data/packs/index.ts";
import { packLoaders } from "../app/data/packs/loaders.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// ASCII letters and digits, spaces, hyphens, apostrophes, sentence punctuation
// and the `___` blank. No IPA, no diacritics (docs/pronunciation-style.md).
const PRONUNCIATION = /^[A-Za-z0-9 '\-?!.,/_]+$/;
const KANA = /[\u3040-\u309f\u30a0-\u30ff]/;
const BLANK = /_{3}/;

const errors = [];
const warnings = [];
const fail = (lang, message) => errors.push(`[${lang}] ${message}`);
const warn = (lang, message) => warnings.push(`[${lang}] ${message}`);

/** Lists up to `limit` items, then a count of the rest. */
function some(items, limit = 8) {
  const shown = items.slice(0, limit).join(", ");
  return items.length > limit ? `${shown} … (+${items.length - limit} more)` : shown;
}

// --- catalogue ------------------------------------------------------------

const catalogIds = new Set();
for (const deck of catalog) {
  for (const card of deck.cards) {
    if (catalogIds.has(card.id)) fail("catalog", `duplicate card id ${card.id}`);
    catalogIds.add(card.id);
    if (!card.id.startsWith(`${deck.id}.`)) fail("catalog", `${card.id} is not prefixed by its deck "${deck.id}"`);
  }
}

// --- packs ----------------------------------------------------------------

for (const language of languages) {
  const lang = language.id;
  // The raw pack and its clip manifest, as the app fetches them on demand.
  const { data, clips: manifest } = await packLoaders[lang]();

  // Every catalogue id, no extras except declared extraDecks.
  const extraIds = new Set((data.extraDecks ?? []).flatMap((d) => d.cards.map((c) => c.id)));
  const have = new Set(Object.keys(data.cards));
  const missing = [...catalogIds].filter((id) => !have.has(id));
  const extra = [...have].filter((id) => !catalogIds.has(id));
  if (missing.length) fail(lang, `missing ${missing.length} catalogue card(s): ${some(missing)}`);
  if (extra.length) fail(lang, `${extra.length} card(s) not in the catalogue: ${some(extra)}`);
  for (const id of extraIds) {
    if (catalogIds.has(id)) fail(lang, `extraDecks card ${id} clashes with a catalogue id`);
  }
  // The pack loader cannot build a pack with holes; the rest of the checks need it.
  if (missing.length) continue;
  const pack = buildPack(lang, data);

  for (const deck of pack.decks) {
    const seen = new Map();
    for (const card of deck.cards) {
      // No duplicate text within a deck.
      const previous = seen.get(card.text);
      if (previous) fail(lang, `${deck.id}: "${card.text}" is used by both ${previous} and ${card.id}`);
      seen.set(card.text, card.id);

      // Pronunciation is present and plain.
      if (!card.pronunciation.trim()) {
        fail(lang, `${card.id}: empty pronunciation`);
      } else if (!PRONUNCIATION.test(card.pronunciation)) {
        fail(lang, `${card.id}: pronunciation "${card.pronunciation}" has characters outside the allowed set`);
      }

      // A template's blank must appear on every side, or the audio pause and the
      // English meaning drift out of step.
      const blanks = [BLANK.test(card.text), BLANK.test(card.pronunciation), BLANK.test(card.english)];
      if (blanks.some(Boolean) && !blanks.every(Boolean)) {
        fail(lang, `${card.id}: "___" must appear in text, pronunciation and english together`);
      }
      if (/[＿]/.test(card.text)) fail(lang, `${card.id}: use ASCII "___" for blanks, not full-width`);

      // Guard against copy-paste leaks from the Japanese pack.
      if (lang !== "ja") {
        const forms = [card.text, ...Object.values(card.textAlt ?? {}), card.speak ?? ""];
        if (forms.some((t) => KANA.test(t))) fail(lang, `${card.id}: contains Japanese kana`);
      }
    }
  }

  // Every card has a manifest entry and an mp3 on disk.
  const clipDir = join(root, "public", "audio", lang);
  const noEntry = [];
  const noFile = [];
  for (const card of pack.cards) {
    for (const form of new Set([card.text, ...Object.values(card.textAlt ?? {})])) {
      if (!Object.hasOwn(manifest, form)) {
        noEntry.push(card.id);
        break;
      }
      const file = join(clipDir, `${manifest[form]}.mp3`);
      if (!existsSync(file) || statSync(file).size === 0) {
        noFile.push(card.id);
        break;
      }
    }
  }
  if (noEntry.length) fail(lang, `${noEntry.length} card(s) have no audio manifest entry: ${some(noEntry)}`);
  if (noFile.length) fail(lang, `${noFile.length} card(s) have a manifest entry but no mp3: ${some(noFile)}`);

  // Clips no card references (warning only; `npm run audio -- --prune` removes them).
  if (existsSync(clipDir)) {
    const wanted = new Set(Object.values(manifest).map((stem) => `${stem}.mp3`));
    const orphans = readdirSync(clipDir).filter((f) => f.endsWith(".mp3") && !wanted.has(f));
    if (orphans.length) warn(lang, `${orphans.length} clip(s) no card references: ${some(orphans, 4)}`);
  }

  console.log(
    `[${lang}] ${pack.cards.length} cards in ${pack.decks.length} decks` +
      (language.reviewed ? "" : " (not native-reviewed)"),
  );
}

for (const message of warnings) console.warn(`warning: ${message}`);
for (const message of errors) console.error(`error: ${message}`);

if (errors.length > 0) {
  console.error(`\n${errors.length} problem(s) found.`);
  process.exit(1);
}
console.log("\nAll checks passed.");
