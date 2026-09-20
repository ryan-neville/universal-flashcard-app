# Universal Flashcards

An interactive flashcard and travel-phrasebook app for learning a handful of phrases in thirty-five language packs, from French and Japanese to Estonian and Irish (the [full list](#supported-languages) is below). It is built to [docs/universal-flashcards-features.md](docs/universal-flashcards-features.md).

> **The translations and respellings are Claude-drafted and have not been reviewed by native speakers.** Each language's `reviewed` flag in the registry is `false`. Do not rely on them, especially the Emergencies & Health phrases, for anything that matters.

## Features

- **One shared catalogue, one pack per language** — 143 travel concepts (Greetings & Basics, Getting Around, Dining, Shopping, Hotel, Emergencies & Health, Useful Everyday Phrases, Numbers, and Alcoholic and Non-Alcoholic Drinks), translated by a per-language pack, so every language covers the same ground and can be checked mechanically
- **Language switcher** in the header of both pages, synced to the URL (`?lang=fr`) with a localStorage fallback
- **Per-language progress** — deck, position, shuffle order, hidden cards and My List are remembered separately for each language; English-first, playback speed and script are global
- **English-style pronunciation** under every card ("bohn-ZHOOR"), with a per-language pronunciation key behind a "?" button; Mandarin also shows pinyin with tone marks
- **Right-to-left Arabic** — text, rows and the `___` blanks lay out correctly right to left, while the pronunciation and English stay left to right
- **Mandarin scripts and characters** — a Simplified / Traditional toggle that swaps every card instantly (both play the same clip), plus a Characters group with Essential Hanzi (67 signs, numbers and menu characters) and Zhuyin (Bopomofo)
- **Serbian in Cyrillic or Latin** — the same Script control switches every Serbian card between the two scripts; both play the one clip, which the voice reads from the Cyrillic
- **Québécois French** — its own pack (`?lang=fr-ca`, voice `fr-CA-SylvieNeural`): all 143 concepts in Québec wording (*bienvenue*, *arrêt d'autobus*, *liqueur*, *déjeuner* for breakfast), with the Québec t/d hiss (`ts`, `dz`) in the respelling, plus a Local Life group of three decks — Québécois Speech, Getting By in Québec and Québec Food & Treats
- **Bundled audio** — every card has a pre-rendered native-voice clip, so pronunciation works in Firefox and on machines with no speech pack installed
- **Dedicated Phrasebook page** — browse and search a language's sections by English, pronunciation or the language itself; accent-insensitive
- **My List** — star any card into one persistent per-language list, reorder it by drag-and-drop on the Phrasebook page, and study it directly
- **English-first toggle**, **3D flip animation**, **swipe navigation**, **shuffle**, progress indicator
- **Import / export** of settings, including the export from the earlier Japanese-only version of this app
- **Migration** — a user of the Japanese-only app keeps their starred and hidden cards, which move under Japanese on first load (the old data is left in place)

## Supported languages

Thirty-five language packs, each covering all 143 shared concepts and each with its own bundled audio. The **Code** is the `?lang=` value and the audio folder name. The registry, [`app/data/languages.ts`](app/data/languages.ts), is the source of truth for this list.

| Language | Native name | Code | Notes |
|---|---|---|---|
| French | Français | `fr` | France |
| French (Québécois) | Français (Québec) | `fr-ca` | Québec wording, plus three Local Life decks |
| Spanish (Latin American) | Español (Latinoamérica) | `es` | |
| Spanish (Spain) | Español (España) | `es-es` | |
| Italian | Italiano | `it` | |
| Portuguese (Brazilian) | Português (Brasil) | `pt` | |
| Portuguese (Portugal) | Português (Portugal) | `pt-pt` | |
| German | Deutsch | `de` | |
| Dutch | Nederlands | `nl` | |
| Swedish | Svenska | `sv` | |
| Norwegian (Bokmål) | Norsk (bokmål) | `no` | |
| Danish | Dansk | `da` | |
| Finnish | Suomi | `fi` | |
| Icelandic | Íslenska | `is` | |
| Irish | Gaeilge | `ga` | |
| Catalan | Català | `ca` | |
| Greek | Ελληνικά | `el` | |
| Polish | Polski | `pl` | |
| Czech | Čeština | `cs` | |
| Slovak | Slovenčina | `sk` | |
| Slovenian | Slovenščina | `sl` | |
| Croatian | Hrvatski | `hr` | |
| Serbian | Српски | `sr` | Cyrillic or Latin script toggle |
| Bulgarian | Български | `bg` | |
| Romanian | Română | `ro` | |
| Hungarian | Magyar | `hu` | |
| Lithuanian | Lietuvių | `lt` | |
| Latvian | Latviešu | `lv` | |
| Estonian | Eesti | `et` | |
| Russian | Русский | `ru` | |
| Ukrainian | Українська | `uk` | |
| Turkish | Türkçe | `tr` | |
| Arabic (Modern Standard) | العربية | `ar` | Right to left |
| Mandarin | 中文 | `zh` | Simplified or Traditional toggle, pinyin, plus a Characters group |
| Japanese | 日本語 | `ja` | |

## Tech Stack

- [Next.js](https://nextjs.org) 16 (App Router, Turbopack)
- React 19
- Tailwind CSS 4
- TypeScript
- [dnd-kit](https://dndkit.com) for My List drag-and-drop reordering
- [edge-tts](https://github.com/rany2/edge-tts) (authoring time only) for the audio clips

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Testing on your phone

```bash
npm run dev:lan
```

Then browse to `http://<your-lan-ip>:3002` from a device on the same Wi-Fi. Find your IP with:

```powershell
Get-NetIPAddress -AddressFamily IPv4 | Where-Object { $_.IPAddress -notlike '127.*' }
```

> The `Network: http://0.0.0.0:3002` line Next prints is the *bind address*, not a reachable URL. `0.0.0.0` means "all interfaces" — phones need the actual LAN IP.

If the phone still can't connect, check in this order: the server is actually running (see below), the phone is on Wi-Fi rather than cellular, and the SSID isn't a guest network with AP/client isolation enabled.

## Project Structure

```
app/
  page.tsx              # Flashcard UI; deck and language state, URL sync
  layout.tsx            # Root layout, metadata and font setup
  phrasebook/
    page.tsx            # Standalone Phrasebook page (search, My List, drag-to-reorder)
  data/
    languages.ts        # Language registry: voice, direction, speech match, scripts
    catalog.ts          # The shared concepts (decks and card ids) every pack translates
    flashcards.ts       # Card and deck types, and cardKey
    packs/
      types.ts          # Pack shapes and definePack
      fr.ts, es.ts, it.ts, ar.ts, pt.ts, zh.ts, ja.ts
                        # One pack per language: card id -> text, pronunciation, detail
      loaders.ts        # One dynamic import() per language: its pack and clip manifest
      index.ts          # loadPack(lang): fetches on demand, builds decks, cards and lookups
    audio/
      <lang>.ts         # Generated: card text -> clip stem
      index.ts          # Registry of the manifests loaded so far
  components/
    Flashcard.tsx       # Card component: flip, swipe, auto-fit text
    DeckControls.tsx    # Menu body: language, deck and script pickers, shuffle, restart, English-first
    DeckSelector.tsx    # The deck <select>, in the flashcard menu
    LanguageSwitcher.tsx# The language <select> (flashcard menu and phrasebook)
    PronunciationKey.tsx# The "?" dialog for a pack's pronunciation key
    PackStatus.tsx      # "Loading French…", or why a language did not load
    NativeText.tsx      # Card text tagged with lang and dir
    PhraseList.tsx      # Phrasebook list, search, star/My List, drag-to-reorder
    HiddenCards.tsx     # UI for cards hidden from the active deck
    SpeakButton.tsx     # Plays a card's pronunciation clip
    AppLink.tsx         # Link wrapper that preserves the mount path across pages
  lib/
    progress.ts         # Persisted state (v2): language, deck, index, order, lists, prefs
    migrate.ts          # One-off import of the Japanese-only app's storage
    section.ts          # Persists the active Phrasebook section, per language
    search.ts           # English / pronunciation / native-text query matching
    script.ts           # Script selection helpers (Simplified / Traditional, Cyrillic / Latin)
    speech.ts           # Clip playback, and the Web Speech fallback
    usePack.ts          # usePack(lang): a language's pack, loaded on demand
scripts/
  extract-phrases.mjs   # Registry + packs -> scripts/phrases/<lang>.json
  generate-audio.py     # phrases -> public/audio/<lang>/ and app/data/audio/<lang>.ts
  check-packs.mjs       # Consistency checks (npm run check)
docs/
  universal-flashcards-features.md   # The feature spec this app is built to
  pronunciation-style.md             # How pronunciation respellings are written
```

### Adding a card

1. Add `{ id: "<deck>.<concept>", english: "..." }` to a deck in [`app/data/catalog.ts`](app/data/catalog.ts). The id is permanent: it is what a user's starred and hidden cards are stored under.
2. Add the same id to **every** pack in `app/data/packs/`. A pack with a missing id does not compile.
3. `npm run audio` to render the new clips, then `npm run check`.

A `___` in a card is a blank: write it as three ASCII underscores in the text, the pronunciation and the English. Use `/` in the text only when the language really has two spoken options; each side is then spoken separately.

### Adding a language

1. Add an entry to [`app/data/languages.ts`](app/data/languages.ts): name, native name, `bcp47`, `dir`, `speech.match` (the primary subtag), the edge-tts voice and rate, and `reviewed: false`. Pick one regional variant (Spanish: Latin American; Portuguese: Brazilian) and say which in `variant`. A second regional variant of a language the app already has gets its own entry and pack, with a hyphenated id (`fr-ca` beside `fr`), the same audio folder name, and its own voice.
2. Write `app/data/packs/<id>.ts` covering every catalogue id, with a `pronunciationKey`. Follow [docs/pronunciation-style.md](docs/pronunciation-style.md) and add the language's section to it.
3. Write an empty audio manifest with `npm run audio -- --lang <id> --dry-run`, then add the language to [`packs/loaders.ts`](app/data/packs/loaders.ts): one entry importing its pack and that manifest. Then generate its clips.
4. `npm run lint`, `npm run build`, `npm run check`, and look at it at 375px in more than one browser.

Removing a language is the reverse: a registry entry, one pack, one audio directory, one manifest and one entry in `packs/loaders.ts`.

A language can add decks of its own that are not in the shared catalogue with `extraDecks` in its pack (for example a Characters deck, or Québec's Local Life decks); those cards need ids and their own English, and `kind: "character"` for a Characters deck. The deck's `group` is one of `DeckGroup` in [`flashcards.ts`](app/data/flashcards.ts), which also fixes the order groups appear in (`GROUP_ORDER` in [`packs/index.ts`](app/data/packs/index.ts)).

### Pronunciation audio

Every card has a pre-rendered clip in `public/audio/<lang>/`, looked up through the generated manifest `app/data/audio/<lang>.ts`, which loads with its language's pack. These are committed on purpose, and **must not be replaced with speech synthesis at runtime**.

They exist because the Web Speech API cannot carry this on its own: **Firefox ships no voices of its own** and can only speak with one installed in the OS, so a machine without the right speech pack has no voice for that language at all. On Windows it is worse than it sounds — the packs install under the `Speech_OneCore` registry hive, which Firefox does not read. Chrome and Edge hide the problem by bundling their own voices, which is why the feature can look fine in testing and be silent in Firefox. Coverage varies widely by language, so Arabic and Mandarin are the most exposed. The clips play identically in all four engines and need no OS support. Web Speech is kept only as a fallback for text with no clip, picked by the language's `speech.match`.

Each language has one voice, held in the registry (`tts.voice`, `tts.rate`). To regenerate after adding or editing cards:

```bash
pip install edge-tts                   # once
npm run audio                          # every language; renders only the clips that are missing
npm run audio -- --lang fr             # one language (repeat --lang for several)
```

The generator is a network call to Microsoft's TTS endpoint at authoring time; the app itself never talks to a third party. Options for `scripts/generate-audio.py`, passed after `--`:

| Option | Effect |
|---|---|
| `--lang <id>` | Only this language (repeatable). Default: every language. |
| `--force` | Re-render every clip. Needed if you change a language's voice. |
| `--prune` | Delete clips no card references — they are listed first. |
| `--dry-run` | No network: report what would render, and write the manifest for the clips on disk. |

Clips are named by a hash of what is spoken, so an unchanged card never re-renders. A card's spoken text is its `speak` field if it has one, otherwise its `text`; every displayed form of it (Traditional as well as Simplified Chinese, Latin as well as Cyrillic Serbian) maps to the same clip.

### Checks

```bash
npm run check
```

Verifies that every pack covers every catalogue id, has no duplicate text in a deck, has a clean non-empty `pronunciation`, has an audio manifest entry and an mp3 on disk for every card, and contains no Japanese kana outside the `ja` pack. It exits non-zero on failure and warns about clips no card uses. It is a manual gate, not run by CI (which only releases); run it, along with `npm run lint` and `npm run build`, before merging.

### Bundle size and loading

A language is fetched the first time it is shown, not with the app. [`packs/loaders.ts`](app/data/packs/loaders.ts) holds one dynamic `import()` per language covering its pack and its clip manifest, so the bundler emits a chunk for each and a visitor downloads only the languages they open. `loadPack(lang)` in [`packs/index.ts`](app/data/packs/index.ts) fetches and caches them, and `usePack(lang)` gives a component the pack, or `null` while it loads. Every consumer must handle that `null`: nothing outside the loader may import a pack or a manifest statically, or it drags that language back into the main bundle.

The catalogue, the language registry and the pack builder stay in the main bundle, since every language needs them; a pack's contents do not. The pages are client-rendered (`useSearchParams` bails out of prerendering), so no language has to be bundled for server rendering either.

Measured as gzipped client JS (`.next/static/chunks`; "first load" is the scripts the prerendered HTML references):

| | Before (all eight packs bundled) | After (on demand) |
|---|---|---|
| First load, `/` | 248.3 KB | 198.4 KB (201.8 with 35 languages registered) |
| First load, `/phrasebook` | 259.9 KB | 209.9 KB (213.2 with 35 languages registered) |
| One language, fetched when opened | already in the above | about 6–7 KB (Québécois 10.7, Mandarin 12.5) |

Re-measure after adding a language: a new pack should appear as chunks of its own and not in either first-load figure.

A language that fails to load (offline, or a chunk replaced by a deploy) shows a message with a reload button. It cannot be retried in place: Turbopack's chunk loader keeps a failed chunk's rejection for the life of the page, so a second `import()` fails immediately without a request. Languages already loaded keep working.

Saved progress is checked for shape when it is read, but not against the packs, which may not have loaded. `reconcileProgress` (called by `useReconcileProgress`) drops unknown decks and card ids once a language's pack arrives. The one-off import of the Japanese-only app's storage loads the `ja` pack, and only when there is legacy progress to convert.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server on port 3000 |
| `npm run dev:lan` | Start dev server on port 3002, reachable from other devices on the LAN |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run check` | Check the packs, catalogue and audio for consistency |
| `npm run audio` | Render any missing pronunciation clips and rewrite the audio manifests |

---

## Troubleshooting

Nearly every issue below has one root cause: **`next dev` and `next build` both own the `.next` directory and cannot share it.** Two Next processes pointed at the same `.next` will corrupt each other.

### Avoid the problem entirely

**1. Run Next directly instead of through npm.**

```powershell
npx next dev -H 0.0.0.0 -p 3001
```

On Windows, `npm run` spawns a chain of processes and does not reliably forward Ctrl-C to them. Invoking `next` directly means Ctrl-C reaches the dev server itself, which shuts its workers down cleanly. This single change prevents most of the failures below.

**2. Stop the dev server before running `npm run build`.** There is no cache worth preserving — `build` clears `.next` anyway.

**3. Give each project its own port.** Running two apps on the default 3000 invites collisions.

### Ctrl-C doesn't actually stop the server

`npm run dev:lan` spawns a process chain: the npm wrapper, the `next` CLI, `start-server.js` (which owns the port), and a PostCSS worker that runs from a file *inside* `.next`.

Ctrl-C often kills only the npm wrapper and returns your prompt — so it **looks** stopped — while the server keeps the port and the PostCSS worker keeps `.next` locked.

**Kill whatever owns the port** (always correct, and precise):

```powershell
Stop-Process -Id (Get-NetTCPConnection -State Listen -LocalPort 3002).OwningProcess -Force
```

**Then sweep any stragglers for this project only:**

```powershell
Get-CimInstance Win32_Process -Filter "Name = 'node.exe'" |
  Where-Object { $_.CommandLine -like '*flashcard-app*' } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
```

**Always verify** before building:

```powershell
Get-NetTCPConnection -State Listen -LocalPort 3002 -ErrorAction SilentlyContinue
```

No output means it is genuinely stopped.

> Avoid `Get-Process node | Stop-Process -Force` — it kills node for *every* project, not just this one. Note also that the npm wrapper process does not contain the project path in its command line, so path-based filters miss it. Killing by port is the reliable tool.

### `Error: EPERM: operation not permitted, unlink '...\.next\static\...'`

A dev server (or its orphaned PostCSS worker) still has `.next` open, so `build` cannot delete files there. Windows surfaces the lock as `EPERM`.

1. Stop the dev server and verify with the commands above
2. Delete the half-wiped directory: `Remove-Item -Recurse -Force .next`
3. Build again

### `Error: Cannot find module './682.js'`

The `.next` build cache is stale or corrupt — `webpack-runtime.js` references a chunk that no longer exists on disk. This happens when two Next processes write to the same `.next`, for example a dev server and a production server running at once.

It often surfaces first on a 404 route, because `_not-found` is the page that demands the missing chunk.

```powershell
# stop every Next process for this project, then:
Remove-Item -Recurse -Force .next
npm run dev
```

Then start **one** server, not two.

### Running dev and a production build simultaneously

If you genuinely need both at once, give them separate output directories in `next.config.ts` so they never contend:

```ts
distDir: process.env.NODE_ENV === "production" ? ".next-build" : ".next",
```

If these errors recur with only one server running and the repo lives in a synced folder (OneDrive, Dropbox), the sync client is the likely culprit — it can lock or relocate `.next` files mid-write. The durable fix is keeping the repo outside the synced folder.
