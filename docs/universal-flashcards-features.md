# Universal Flashcards — Feature Spec

Converts this Japan-only phrasebook/flashcard app into a multi-language app. Each feature has requirements and acceptance criteria. Work in the phase order in section 4 and stop at the marked gates.

## 0. Read first (implementing agent)

- Read `AGENTS.md` before touching code. It is binding: Next.js 16 has breaking changes (read `node_modules/next/dist/docs/` first), the browser-compat rules (Firefox and iOS Safari are first-class), 44px touch targets, `try/catch` around `localStorage`, and the rule that **pronunciation must come from bundled clips, not Web Speech**.
- Commit subjects use `feat:` or `fix:` only. A PR merged to `main` triggers the release workflow, which tags a version and syncs the portfolio submodule. **Every phase merged to `main` must leave the app fully working.**
- Do **not** rename the repo, the `package.json` name, or the portfolio mount path (`/projects/japanese-flashcards`, see `AppLink.tsx`). Those are wired into the release workflow and are out of scope. Do **not** add per-language route segments such as `/fr/phrasebook`. `AppLink.mountPath` derives the mount from a fixed route list, so language must live in a query param.
- There is no test framework. Don't add one. Verification is `npm run lint`, `npm run build`, the node check scripts in F9, and manual browser checks per `AGENTS.md`.
- All translations and respellings will be Claude-drafted, not native-reviewed. Say so in the README and record `reviewed: false` in each pack's metadata (F1). Emergency phrases in particular should not read as authoritative.

## 1. Decisions and assumptions (defaults chosen; user may veto)

| # | Decision | Default | Why it matters |
|---|---|---|---|
| D1 | Is Japanese kept as a pack? | **Yes, as a 7th pack** built from the same universal catalogue, with all Japan-specific sections removed. | 505 clips already exist in `public/audio/ja/`, and it is the migration path for existing users' saved data. If vetoed, delete `app/data/packs/ja.ts` and `public/audio/ja/`, and start Phase 1 with `fr`. |
| D2 | Regional variants | **Spanish: Latin American** (`es-MX-DaliaNeural`). **Portuguese: Brazilian** (`pt-BR-FranciscaNeural`). **Arabic: Modern Standard** (`ar-SA-ZariyahNeural`). **Mandarin: Simplified, mainland** (`zh-CN-XiaoxiaoNeural`). **French** `fr-FR-DeniseNeural`, **Italian** `it-IT-ElsaNeural`. | The variant changes vocabulary (zumo vs jugo, suco vs sumo) and the respelling (Spain "thyah" vs LatAm "syah"), so each pack must pick one. Show the variant in the switcher label, for example "Español (Latinoamérica)". |
| D3 | Reading of "charactersets like Japanese" for Mandarin | A **Characters** group with **Essential Hanzi** (Simplified, Traditional counterpart on the back) and **Zhuyin (Bopomofo)**, plus a global Simplified/Traditional script toggle for all Mandarin cards (F8). | Japanese had kana decks and Mandarin has no syllabary. Zhuyin is the nearest analogue and Hanzi is the main script. |
| D4 | Mandarin gets pinyin in addition to the English respelling | Yes, as an optional secondary line. | An English respelling cannot express tone, so "nee-HOW" alone is ambiguous. Pinyin is the standard aid. Only Mandarin gets it in v1. |
| D5 | Product name | Working title **"Universal Flashcards"**. | Used in metadata, the H1 and the export filename. |
| D6 | First-run language | The first language in the registry (French). The switcher sits in the page header, not buried in the menu. | Avoids a null "no language chosen" state that SSR and hydration would have to handle. Existing users migrate to `ja` (F3). |
| D7 | UI language | Interface stays English. Only card content is multilingual. | |

## 2. Target state

- Language axis: `fr`, `es`, `it`, `ar`, `pt`, `zh`, plus `ja` (D1).
- Every pack shares one **catalogue** of about 140 concepts, so packs are parallel and checkable.
- Sections in every pack:
  - **Travel Phrasebook**: greetings, getting-around, dining, shopping, hotel, emergencies, everyday, numbers.
  - **Drinks**: alcoholic-drinks, non-alcoholic-drinks.
  - **Characters** (`zh` only): essential-hanzi, zhuyin.
- **Removed everywhere**: Kana group, "Both kana" mode, Menu Guide (appetizers, sushi, noodles, rice, grilled, hot pot, soups, dessert), Regional Delicacies, Japanese counters (つ / 泊 / 階), onsen and sake-specific cards.
- Card fields become `text` (native script), `pronunciation` (English-style respelling, replacing `romaji`), `english`, and optional `detail`.
- Audio: clips live in `public/audio/<lang>/`, with one generated manifest per language and a voice per language.

## 3. Features

### F1. Language registry and pack architecture

**Requirements**

- `app/data/languages.ts` holds the registry. Each language has:
  - `id`, `name` ("French"), `nativeName` ("Français"), `variant?`.
  - `bcp47` (used for the `lang` attribute), `dir` (`"ltr"` or `"rtl"`).
  - `speech: { lang, match }` for the Web Speech fallback. `match` tests the primary subtag only (`/^fr([-_]|$)/i`). Mandarin accepts `zh` and `cmn`.
  - `tts: { voice, rate }` for authoring-time audio.
  - `scripts?` for Mandarin (F8).
  - `reviewed: boolean`.
- `app/data/catalog.ts` is the single list of decks and concepts. Each deck has `id`, `group`, `label`, `subtitle`, `color`, and cards `{ id, english }`. `id` is a stable slug such as `greetings.hello`.
- `app/data/packs/<lang>.ts` maps each catalogue card id to `[text, pronunciation, detail?]`. Type it so a missing id is a compile error where practical.
- `app/data/packs/index.ts` exposes `getPack(lang)`, which returns `{ decks, deckById, deckGroups, cards, cardByKey }`. It replaces the module-level `decks`, `deckById`, `allCards`, `cardByKey` and `resolveCards` in `app/data/flashcards.ts` (lines 884-1155). Update every importer: `page.tsx`, `PhraseList.tsx`, `DeckControls.tsx`, `Flashcard.tsx`, `progress.ts`, `HiddenCards.tsx`.
- `Flashcard` becomes `{ id, lang, set, kind: "phrase" | "character", text, textAlt?, pronunciation, romanization?, english, detail?, speak? }`.
  - `speak` is the text sent to TTS when it differs from `text`, for example a Zhuyin symbol spoken as an example syllable.
  - `id` replaces `set|japanese` as the identity behind `cardKey`. Editing a card's wording must no longer orphan a user's starred or hidden cards.
- Keep the data files plain TypeScript imported statically, so the SSR-safe synchronous `hasClip` and render path in `speech.ts` and `SpeakButton.tsx` stays valid. After Phase 2, run `next build` and record first-load JS. If it grew by more than about 100 KB gzipped, code-split the packs, and only then.

**Acceptance**

- `getPack` returns a complete pack for every registered language.
- No `japanese` or `romaji` identifier remains outside `packs/ja.ts` comments and the F3 migration code.
- Removing a language is a registry line, one pack file, one audio directory and one manifest.

### F2. Universal content catalogue

**Requirements**

- Derive the catalogue from the existing Japanese decks (`flashcards.ts:324-534`), keeping the concept, dropping the Japan-ism:
  - **greetings**: drop "I don't speak Japanese well", replaced by "I don't speak [language] well" (the pack fills in its language). Drop the Japanese-only softeners (いえいえ…, とんでもない).
  - **dining**: drop the counter-based table sizes and portions (二人前, これを三つ). Keep "table for N" as 1 to 4 plus a `___` template. Drop いただきます / ごちそうさま unless the language has a natural equivalent.
  - **shopping**: drop the plastic-bag phrases. Keep price, card, cash, receipt, tax-free, size.
  - **hotel**: drop onsen/ofuro. Add "Is there Wi-Fi?" and "What time is check-out?".
  - **numbers**: 0 to 10, 20, 30, 40, 50, 100, 1,000. No counters, no 万.
  - **alcoholic-drinks**: beer, draft beer, red wine, white wine, sparkling wine, whisky, vodka, gin, rum, cocktail, "with ice", "no ice". No sake, shochu, umeshu or chuhai.
  - **non-alcoholic-drinks**: water, sparkling water, coffee, tea, milk, orange juice, apple juice, soda, lemonade.
- The final list must come from reading the Japanese decks and generalising. The counts above are a guide. **Target about 140 cards.**
- Templates with blanks use ASCII `___` in both `text` and `pronunciation`. The audio pipeline already treats `_` runs as a silent gap.
- **Register**: strangers get the polite form (French vous, Spanish usted, Italian Lei, Portuguese "o senhor/a senhora"). Use `detail` to flag register where it matters.
- **Arabic**: MSA only. Give the feminine variant in `detail` where it differs. Number cards show the Eastern Arabic numeral in `detail` (for example "١").
- Cards use `/` alternation only when the target language really has two spoken options (see F6).

**Gate 1**: stop after the catalogue and the `fr` pack draft are written, and ask the user to review before any audio is generated or the other packs are authored.

**Acceptance**

- Each pack covers every catalogue id (F9 check).
- No Japan-specific concept remains in the catalogue.

### F3. Language switching, persistence and migration

**Requirements**

- A native `<select>` language switcher, matching the existing deck selector's style.
  - Each option shows the native name and English name ("Français — French"), with `lang` and `dir` on the option.
  - It sits in the header of **both** `page.tsx` and `phrasebook/page.tsx`.
- URL: `?lang=<id>` on both routes, alongside `deck` / `section`.
  - Reuse the adopt-once pattern in `page.tsx:53-96` (`syncedUrlDeck` and its comment about async races). Extend it for `lang`, don't rewrite it.
  - An invalid `lang` is ignored. A bare URL is filled in from storage.
- Progress store v2 in `progress.ts`:
  - Shape: `{ version: 2, lang, englishFirst, playbackRate, script, byLang: { [lang]: { mode, index, order, hidden, custom } } }`.
  - **My List, hidden cards, deck position and shuffle order are per language.** `englishFirst`, `playbackRate` and `script` are global.
  - Provide an `useActiveProgress()`-style selector that returns the flattened active-language view, so components keep their current destructuring.
  - New storage key `flashcards:progress`. `getSnapshot` must still return a stable object between changes.
- `mode` becomes `deckId | "custom"`. Delete `"kana-both"`. `isMode` validates against the active pack.
- Phrasebook section memory (`section.ts`) is keyed per language. A stored section that doesn't exist in the new language falls back to `"all"`, using the existing `isValidSection` pattern.
- **Migration** (run once, `try/catch`-safe):
  - Read the legacy `japanese-flashcards:progress` and `japanese-flashcards:phrasebook-section`, and write them into the v2 store under `ja`.
  - Legacy card keys are `set|japanese`. Build a lookup from the current `ja` pack (`${card.set}|${card.text}` → `card.id`) and remap `hidden` and `custom`. Keys whose card no longer exists are dropped silently. A legacy `mode` of `hiragana`, `katakana`, `kana-both` or a removed deck maps to that language's first deck.
  - Leave the legacy keys in place. Do not delete user data.
- `importProgress` accepts both the old flat export and the v2 export. Unknown languages are ignored. Rename the export file to `flashcards-settings.json`.
- Switching language calls `stop()` from `speech.ts`, resets the card flip, and lands on that language's last-used deck.

**Acceptance**

- Reloading restores language, deck, position and My List per language.
- A pre-existing v1 localStorage blob migrates into `ja` with its starred and hidden cards intact. Test with a hand-built blob.
- `?lang=ar&deck=dining` loads Arabic Dining on a cold visit, and the bare URL restores the last state.
- Private-mode and blocked-storage paths still render (`AGENTS.md`).

### F4. English-style pronunciation (replaces romaji)

**Requirements**

- Rename `romaji` to `pronunciation` everywhere: data, components, `aria-label` text, the search placeholder ("Search phrases (English or pronunciation)"), and the audio `phrases.json` shape.
- **Style guide** (pin it in `docs/pronunciation-style.md` and follow it in every pack):
  - ASCII letters only, no IPA, no diacritics.
  - Hyphen between syllables, spaces between words.
  - Stressed syllable in UPPERCASE (French: the phrase-final syllable).
  - Use ordinary English sound-spellings: `ah ay ee oh oo`, `kh` for the "loch" sound, and so on.
  - The same sound is respelled the same way across the whole pack.
- Examples (illustrative, not authoritative): fr `Bonjour` → `bohn-ZHOOR`; es `Gracias` → `GRAH-syahs`; it `Grazie` → `GRAHT-syeh`; pt `Obrigado` → `oh-bree-GAH-doo`; ar `شكرا` → `SHOO-kran`; zh `你好` → `nee-HOW` with `nǐ hǎo` as pinyin.
- **Pronunciation key**: a small per-pack list of the non-obvious symbols ("kh = Scottish *loch*", "-n after a vowel = nasal, don't say the n"). It opens from a "?" button next to the pronunciation line and in the phrasebook header. Keep it to about 8 to 12 entries.
- The `ja` pack's existing romaji is already English-readable Hepburn. Keep it, but relabel the field. Re-spell only entries whose current romaji is opaque to an English reader.

**Acceptance**

- No user-visible "romaji" string remains.
- A pack-level check (F9) verifies that every `pronunciation` is non-empty and matches the allowed character set.

### F5. Multi-script card rendering

**Requirements**

- **Language and direction attributes**: wrap native text in an element with `lang={bcp47}` and `dir={dir}` (or `<bdi>` where mixed with `___`). Leave `<html lang="en">` alone. This also fixes Han-unification glyph selection for zh. For `zh-Hant` use `lang="zh-Hant"`.
- **Auto-fit sizing**: `Flashcard.tsx:40-48` (`FULL_WIDTH`, `emWidth`) and `126-138` assume CJK glyphs and a single unwrapped line. That will shrink a 50-character French sentence to about 9px on the 288px card. Fix:
  - CJK phrases keep the single-line fit.
  - Alphabetic and Arabic phrases wrap. Pick the font size from length tiers, with a minimum of 18px on the card face.
  - The largest phrase in each language must fit the card without overflow.
  - Arabic needs its own width heuristic (roughly 0.45 to 0.5 em per glyph), or use a measure-and-scale approach. Choose one and apply it consistently.
- **RTL (Arabic)**: the card face, `PhraseList` rows and `HiddenCards` rows show right-aligned native text. Pronunciation and English stay LTR and left/centre aligned. The UI chrome stays LTR. Check that `___` blanks sit correctly inside an RTL sentence.
- **Fonts**: start from system font stacks selected by `:lang()` CSS rules. Add a webfont via `next/font` only if a target browser shows tofu or wrong glyphs (`AGENTS.md`).
- **Character cards** (F8): the front is a single glyph at display size. The back shows glyph, pronunciation, pinyin and English. This replaces the kana card layout (`Flashcard.tsx:172-181`), which showed the romaji only.
- `isPhrase = Boolean(card.english)` becomes `card.kind === "phrase"`.

**Acceptance**

- Verified at 375px with touch emulation in Chrome or Edge, **Firefox**, and (if a device is available) iOS Safari, for Arabic and Mandarin and for the longest French or Portuguese phrase. State which browsers you actually checked.
- The flip and swipe behaviour is unchanged (`AGENTS.md` invariants preserved).

### F6. Multi-language audio engine

**Runtime (`speech.ts`, `SpeakButton.tsx`)**

- Every function takes a language: `hasClip(lang, text)`, `speak(lang, text, key)` (renamed from `speakJapanese`), `useSpeech(lang)`.
- The clip path becomes `/audio/${lang}/${stem}.mp3`. Keep the base-path resolution semantics of `CLIP_BASE` (`speech.ts:76`) identical to today's.
- Manifests: `app/data/audio/<lang>.ts` (generated) plus an index `audioManifests: Record<LangId, Record<string, string>>`. Delete `audio-manifest.ts`. Keep `Object.hasOwn` lookups.
- Web Speech fallback:
  - Replace the hard-coded `JA` regex (`speech.ts:35`) with the active language's `speech.match`.
  - Voice selection, the `no-voice` status and `refreshVoice()` are recomputed when the language changes.
  - The utterance `lang` fallback uses `speech.lang`.
  - `SpeakButton` strings say "no {Language} voice installed" (`SpeakButton.tsx:43-50`).
- Keep everything else unchanged: fresh `Audio` per play, the iOS gesture constraint, `preservesPitch`, and the `playbackRate` control applying to clips and fallback alike.

**Generator (`scripts/`)**

- `extract-phrases.mjs` imports the registry and packs and writes `scripts/phrases/<lang>.json` (`{ lang, voice, rate, phrases: [{ text, pronunciation?, speak? }] }`). It no longer prints to stdout. The registry is the single source of truth for voices.
- `generate-audio.py` reads that file and writes `public/audio/<lang>/` and `app/data/audio/<lang>.ts`.
  - CLI: `--lang <id>` (repeatable, default all), `--force`, `--prune` (delete clips no card references, only after listing them).
  - `npm run audio` keeps working, and `npm run audio -- --lang fr` must reach the Python script. npm appends the arguments to the end of the script line, so keep the extractor first and the Python call last. The extractor still has to extract every language, or accept `--lang` itself.
  - A card's spoken text is `speak ?? text`. For scripts with variants (F8), the manifest maps **every** display form to the same clip stem, so Traditional text needs no second clip.
  - Keep the content-addressed stems, the `_` blank silence and retry logic. Existing `ja` stems must not change for unchanged text, so **no `ja` clip is re-rendered**.
  - The `/` alternation rule (`generate-audio.py`, `SLASH` and `speech_segments`) depends on the romaji containing a `/`, which is a Japanese-specific homophone-spelling trick. Simplify it: a `/` in `text` always splits into separately spoken segments with a pause. Alternations are rare (F2), so there is no romaji comparison.
- Voices (all confirmed present in the installed edge-tts 7.2.8):

| Lang | Voice | Notes |
|---|---|---|
| fr | `fr-FR-DeniseNeural` | |
| es | `es-MX-DaliaNeural` | D2 |
| it | `it-IT-ElsaNeural` | |
| ar | `ar-SA-ZariyahNeural` | Modern Standard |
| pt | `pt-BR-FranciscaNeural` | D2 |
| zh | `zh-CN-XiaoxiaoNeural` | Reads Simplified. Traditional maps to the same clip |
| ja | `ja-JP-NanamiNeural` | Existing clips are reused |

- Rate `-15%` for all, held per language in the registry. A voice change needs `--force` for that language, as today.
- **Every card must have a clip.** The Web Speech fallback exists but is unreliable for ar and zh, especially in Firefox. F9 fails the check if any card lacks one.
- Repo growth is about 12 MB of committed mp3s (about 140 cards × 6 languages × about 14 KB, plus about 140 Mandarin character clips). That is expected and intentional per `AGENTS.md`. Generation makes network calls to Microsoft's endpoint at authoring time only, so run it once per language and after Gate 1.

**Acceptance**

- Playing a card in each language works in Chrome and Firefox with no OS voices installed. Firefox is the one that matters.
- Switching language mid-playback stops the audio.
- The playback speed control affects every language.
- The `AGENTS.md` pronunciation bullet and the README audio section are updated to describe the per-language setup. **Keep the warning against reverting to synthesis-only.**

### F7. Search

**Requirements**

- `search.ts` `normalize` is romaji-specific (`ou` → `o`, doubled-vowel collapse, `[^a-z0-9]` strip). That would delete Arabic and CJK text. Replace it:
  - Latin-script fields (`pronunciation`, `romanization`, `english`, `detail`): lowercase, NFD, strip combining marks, strip non-alphanumerics. Keep tone-mark stripping so "ni hao" finds `nǐ hǎo`.
  - Native `text`: lowercase, NFD, strip combining marks (which drops French accents and Arabic harakat), and collapse whitespace. Do not apply the `[^a-z0-9]` strip.
  - The query is folded the same way. A match on any field counts.
- The Japanese-only vowel folding goes away, but the search is still symmetric (both sides use the same function).
- The placeholder and `aria-label` say "English, pronunciation or the language itself".

**Acceptance**

- "cafe" finds "café", "shukran" finds شكرا (through pronunciation), and typing native script finds the card.

### F8. Mandarin: characters and scripts

**Requirements**

- `zh` pack `scripts: [{ id: "hans", label: "Simplified" }, { id: "hant", label: "Traditional" }]`.
  - `text` holds the Simplified form. `textAlt.hant` holds the Traditional form where it differs.
  - A global toggle (in the controls menu, shown only when the active language has scripts) chooses which is displayed. It persists as `script`.
  - Search matches both forms.
- **Characters group** (`zh` only, defined as `extraDecks` in the pack, not the shared catalogue):
  - `essential-hanzi` (about 60 to 80 cards): numbers 0 to 10, 百, 千; wayfinding and signs (出口, 入口, 男, 女, 禁止, 医院, 药, 警察, 站, 路, 左, 右); food and drink (水, 茶, 酒, 米饭, 肉, 鱼, 菜, 面, 汤). Front is the glyph. Back is pronunciation, pinyin and English, plus the Traditional form when it differs.
  - `zhuyin` (37 symbols plus the four tone marks): front is the symbol, back is the sound in English terms ("b as in *boy*, unaspirated") and a pinyin equivalent. Set `speak` to an example syllable.
- Phrases in the Travel and Drinks decks carry `romanization` (pinyin with tone marks), shown as a small line under the pronunciation.
- The Characters group is a generic mechanism: any pack may add `extraDecks`. Do not add other languages' character decks in this pass.

**Acceptance**

- The script toggle swaps phrase text and character backs instantly, with no reload.
- Simplified and Traditional both play the same clip.
- Character cards work in the flashcard flow, My List and the phrasebook.

### F9. Consistency checks

- `scripts/check-packs.mjs` (run as `npm run check`) verifies, and exits non-zero on failure:
  - Every pack covers every catalogue id, with no extras except declared `extraDecks`.
  - No duplicate `text` within a deck.
  - `pronunciation` is non-empty and uses only allowed characters.
  - Every card has a manifest entry and the mp3 exists on disk.
  - No orphan clips (warning only).
  - `text` never contains Japanese kana outside the `ja` pack (guard against copy-paste leaks).
- Wire it into nothing automatic. It is a manual gate documented in the README, because CI currently only releases.

### F10. Branding, docs and cleanup

- Update `layout.tsx` metadata (title "Universal Flashcards", description), the `phrasebook/page.tsx` title, and the H1 (`page.tsx:194-196`). Show the active language as the subtitle. Check `app/icon.svg` for kanji.
- Rewrite `README.md`: features, structure, "Adding a language" and "Adding a card" (replacing "Adding a deck"), the audio workflow, and the unreviewed-translations caveat.
- Update the `AGENTS.md` pronunciation bullet (F6) and any other `ja`-specific text. `CLAUDE.md` only includes `AGENTS.md`.
- Final grep gate over `app/`, `scripts/`, `README.md` and `AGENTS.md` for `japanese`, `romaji`, `kana`, `sushi`, `sake` and `日本`. Every remaining hit must be legitimate, meaning the `ja` pack, the registry entry, or the migration code.

## 4. Phasing and gates

1. **Architecture, ja only** (F1, F3 storage and migration, minimal F2). Build registry, catalogue and pack loader, and prune Japan-specific content. Convert `ja` to the catalogue. The app behaves as before minus removed sections, and migration works. *If D1 is vetoed, use `fr` here.*
2. **Switcher and pronunciation** (F3 UI, F4, F7, F5 attributes). Add the header switcher and URL sync, rename to `pronunciation`, update search. Still one or two languages.
3. **Audio engine** (F6). Refactor the runtime and generator, and verify with `ja` (no clips re-rendered).
   - **Gate 1** sits here: user reviews the catalogue and the `fr` pack before bulk generation (F2).
4. **Add packs**, one PR each:
   - `es`, `fr`, `it`, `pt` (Latin script).
   - `ar` (RTL, F5).
   - `zh` (F5 CJK, F8).
   - Each PR includes its clips and passes `npm run check`.
5. **Docs and cleanup** (F10, F9, grep gate).

## 5. Definition of done

- `npm run lint`, `npm run build` and `npm run check` all pass.
- Every language plays audio for every card in a browser with no OS voices, verified in Firefox and one Chromium browser.
- The app is checked at 375px with touch emulation. Arabic and Mandarin are checked in Firefox. Browsers not verified are stated as such.
- A v1 localStorage blob migrates correctly (F3).
- The grep gate (F10) is clean.
- The README and `AGENTS.md` match the shipped behaviour.

## 6. Out of scope

- Translating the UI chrome.
- Native-speaker review of the content.
- Regional or cuisine decks and more sections.
- Character decks for languages other than Mandarin (an Arabic alphabet deck fits the same `extraDecks` mechanism later).
- Renaming the repo, package or portfolio mount path.
- Spaced repetition and quizzes.
- Adding a test framework.
