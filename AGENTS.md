<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project overview

A universal flashcard and phrasebook app: it teaches vocabulary and phrases in **any language pair**, not one specific language. Do not hardcode assumptions about a particular language, script, or writing direction anywhere in the UI, data model, or tooling. The app's first deck happened to be Japanese; treat that as one deck among many, never as the default or the shape every other language must fit.

## Language-agnostic design

- **Data drives the content.** Language-specific facts (language code, script, direction, reading/romanization, audio clips) live in deck and card data, not in components or logic. A component that needs to know "is this Japanese?" is a sign the data model is missing a field.
- **Where language data lives.** The registry is [languages.ts](app/data/languages.ts) (voice, direction, speech match, scripts), the shared list of concepts is [catalog.ts](app/data/catalog.ts), and each language's translations are `app/data/packs/<lang>.ts`, keyed by catalogue id. **Packs load on demand**: [packs/loaders.ts](app/data/packs/loaders.ts) is the only place that imports one, and components get a language's cards from `usePack(lang)`, which is `null` until they arrive — handle that, and never import a pack or an audio manifest directly, or that language is bundled into every page again. Saved progress is only shape-checked when read; `reconcileProgress` checks it against the pack once loaded. The language is the `?lang=` query parameter and never a route segment (`/fr/phrasebook`): `AppLink.mountPath` derives where the app is mounted from a fixed route list. State that belongs to one language (deck, position, hidden cards, My List) is stored per language in [progress.ts](app/lib/progress.ts).
- **Tag text with its language.** Set `lang` (a BCP 47 tag such as `ja`, `es`, `ar`, `zh-Hans`) on every element that renders card text, and `dir` where the direction differs from the UI's. This drives correct font selection, hyphenation, screen-reader pronunciation, and `speechSynthesis` voice matching.
- **Support right-to-left and bidirectional text.** Use logical CSS properties (`margin-inline-start`, `padding-inline`, `text-align: start`) rather than `left`/`right`, and check that the card flip, swipe direction, and progress UI still make sense in an RTL deck.
- **Do not assume word boundaries or casing.** Scripts such as Chinese, Japanese, and Thai have no spaces between words; many scripts have no upper/lower case. Do not split on spaces, truncate by character count, or rely on `toLowerCase()` for comparison or search. Use `Intl.Segmenter` (all four engines) and `localeCompare`/`Intl.Collator` with an explicit locale where it matters.
- **Normalize before comparing.** The same text can be encoded several ways (composed vs decomposed accents, half-width vs full-width forms). Apply `String.prototype.normalize()` to both sides of any answer check, search, or dedupe, and consider accent- and case-insensitive matching as an option for languages where learners cannot easily type diacritics.
- **Optional annotation fields.** Reading aids (furigana, pinyin, romanization, transliteration, vowel marks) are optional per card and per language. Render them only when the data provides them, and never make a card layout depend on their presence.
- **Fonts.** Do not assume one font stack covers every script. Fall back gracefully, and avoid shipping a large per-script font unless a deck needs it and loads it on demand.
- **Neutral UI strings.** Keep interface text (buttons, labels, errors) separate from card content so the UI language and the study languages can vary independently.

# Browser compatibility

Every change must work in current Chrome, Edge, Firefox, and Safari on desktop, and in Safari on iOS and Chrome on Android. Treat Firefox and iOS Safari as first-class targets, not afterthoughts — they are where this app has actually broken before. A change that only renders correctly in Chrome is not done.

## Before writing code

Check support for any CSS property, selector, or web API you are about to introduce. If it is newer than roughly the last two years, or if support differs across the four engines (Blink, Gecko, WebKit), either pick an older equivalent or add a fallback. Do not assume a feature is safe because it is common in Chrome-first code.

## CSS and layout

- **3D transforms**: keep the `-webkit-` prefixed twin alongside every `perspective`, `transform-style`, and `backface-visibility` — older iOS Safari needs it. See [Flashcard.tsx:291-354](app/components/Flashcard.tsx#L291-L354).
- **`backface-visibility` is not reliable in Firefox**: Gecko promotes elements with `backdrop-filter` into their own rendering group and stops honouring it, so a flipped face shows through mirrored. Drive face visibility with `opacity` instead, as [Flashcard.tsx:33-45](app/components/Flashcard.tsx#L33-L45) does. Any new flip, fold, or card-stack effect needs the same treatment.
- **Viewport height**: `100vh` is wrong on mobile Safari (it excludes the collapsing toolbar and clips content). Use `100dvh`, or flex from `min-h-full` on `<body>` as [layout.tsx:30](app/layout.tsx#L30) does.
- **`backdrop-filter`**: still expensive and imperfectly composited in Firefox. Always pair it with a solid or translucent background colour so the surface stays legible if the blur is dropped.
- **Container queries** (`container-type`, `cqw`) and `:has()` are supported across all four engines and are fine to use; `@container style()` queries and `field-sizing` are not — avoid them.
- Do not ship `-moz-`-only or `-webkit-`-only styling as the sole implementation of anything load-bearing.

## Touch and pointer input

- Anything tappable needs a **minimum 44×44 px hit area** (`min-h-[48px]` is the convention here) and `touch-manipulation` to suppress the iOS 300 ms double-tap-zoom delay.
- Pair every hover affordance with an `active:` state — mobile browsers have no hover, and iOS Safari leaves sticky `:hover` styles behind after a tap.
- Custom swipe or drag gestures must guard against the click that fires after the gesture ends (the `didSwipe` ref in [Flashcard.tsx:116-160](app/components/Flashcard.tsx#L116-L160)), and must not `preventDefault` on `touchstart` in a way that kills native scrolling.
- Keep keyboard equivalents for any gesture-only interaction — desktop Firefox and Safari users have no touchscreen.
- If a `viewport` export is added to [layout.tsx](app/layout.tsx), never set `maximum-scale` or `user-scalable=no`; blocking pinch-zoom is an accessibility regression.

## JavaScript and web APIs

- Guard browser-only APIs behind a `typeof window !== "undefined"` check — this app server-renders, and `localStorage`, `matchMedia`, and `navigator` do not exist during SSR.
- Wrap `localStorage` reads and writes in `try/catch`. Safari Private Browsing and iOS storage pressure make them throw, and an uncaught throw takes the whole render down. [app/lib/progress.ts](app/lib/progress.ts) is the pattern to follow.
- Feature-detect before use rather than sniffing user agents: `if ("vibrate" in navigator)`, `if (window.speechSynthesis)`. Never branch on the UA string.
- Web Speech, Web Share, wake lock, and persistent-storage APIs are all partially implemented across these engines — every call site needs a working no-API path, not a broken one.
- **Pronunciation does not go through Web Speech.** Firefox ships no voices of its own and can only speak with one installed in the OS, so for any given language it has no voice unless the user installed a speech pack — and on Windows those land in the `Speech_OneCore` registry hive, which Firefox does not read. Chrome and Edge bundle their own voices and hide this entirely, and voice coverage varies widely by language and platform, so less widely supported languages are hit hardest. Cards are therefore pronounced from clips committed under `public/audio/<lang>/` (one folder per language id in [languages.ts](app/data/languages.ts), e.g. `ja`, `fr`, `ar`), resolved through the generated manifest `app/data/audio/<lang>.ts`, which loads on demand with its language's pack and is registered in [audio/index.ts](app/data/audio/index.ts) (`hasClip` is false for a language whose pack has not loaded, which never affects a card on screen); `speechSynthesis` is only the fallback for text with no clip, and when it is used, pick the voice by the language registry's `speech.match` rather than assuming one. Every function in [speech.ts](app/lib/speech.ts) takes the language (`hasClip(lang, text)`, `speak(lang, text, key)`, `useSpeech(lang)`). Each language has one authoring-time voice, held in the registry and rendered by `scripts/generate-audio.py`. Adding or editing a card in any language means running `npm run audio -- --lang <id>`, then `npm run check`, which fails if any card lacks a clip. Do not "simplify" [speech.ts](app/lib/speech.ts) back to synthesis-only — that is the bug this replaced.
- Prefer widely-supported syntax over the newest additions. Anything that reached all four engines two or more years ago is safe (`at`, `findLast`, `toSorted`, `structuredClone`, `Object.groupBy`, `Array.fromAsync`). Still uneven, and to be avoided or polyfilled: `Temporal`, `Promise.try`, decorators, and the View Transitions API (missing in Firefox).

## Verification

Before calling a UI change complete, confirm it in **at least two different engines** (e.g. Edge/Chrome plus Firefox), and check the mobile layout at a 375 px-wide viewport with touch emulation on. `npm run dev:lan` serves on `0.0.0.0:3002` for testing against a real phone on the LAN — use it for anything touching gestures, the flip animation, or viewport sizing, since device emulation does not reproduce iOS Safari's compositing or toolbar behaviour. State which browsers you actually checked; if you could not verify one, say so rather than implying you did.

# Commit messages

Prefix the subject line with `feat:` for a new feature or enhancement, or `fix:` for a bug fix — e.g. `feat: Use prerendered audio for playback.` or `fix: Changed to pause instead of pronouncing underscore.` For a commit that's mostly one or the other, pick the dominant change; there's no third prefix for pure refactors or docs.
