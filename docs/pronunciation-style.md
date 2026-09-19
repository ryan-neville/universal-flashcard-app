# Pronunciation style guide

Every card has a `pronunciation`: an English-style respelling that lets an English speaker read the phrase aloud. It is shown under the native text on the card face and in the Phrasebook, searched by the Phrasebook search, and named in the speak button's `aria-label`. `npm run check` enforces the character set below.

All respellings are Claude-drafted and **not native-reviewed**. Treat them as a learning aid, not an authority.

## Rules for every pack

1. **ASCII letters only.** No IPA, no diacritics, no accents. Digits, spaces, hyphens, apostrophes and `? ! . , /` are also allowed (`npm run check` rejects anything else).
2. **Hyphens between syllables, spaces between words.** `bohn-ZHOOR`, `mehr-see boh-KOO`. A hyphenated word in the native text (French *va-t-il*) is still several words here: `vah teel`.
3. **Stress in CAPITALS.** Write the stressed syllable in uppercase and everything else in lowercase. Which syllable is stressed is a per-language rule, given below. A language with no stress accent (Japanese) has no capitals.
4. **Ordinary English sound-spellings.** `ah ay ee oh oo` for the vowels, `kh` for the "loch" sound, `zh` for the *s* in "measure", and so on. Prefer a spelling an English reader would sound out correctly on first sight.
5. **The same sound is respelled the same way across the whole pack.** If `aw` is the open *o* in one card it is the open *o* in every card. Add any symbol that is not obvious to the pack's pronunciation key (rule 7).
6. **Blanks are `___`** (three ASCII underscores), in the pronunciation exactly where they are in the text. The audio generator holds a blank open as silence.
7. **Each pack has a pronunciation key**: a short list (about 8 to 12 entries) of the non-obvious symbols, in `pronunciationKey` in the pack file. The app opens it from the "?" beside the pronunciation line and from the Phrasebook.
8. **Do not respell what English already spells right.** A card whose native text is already readable (`Taxi`, `Pizza`) still gets a pronunciation, but it may be the same word with the stress marked.

## French (`fr`)

Standard French (fr-FR), polite *vous* form for strangers.

- **Stress:** the last full syllable of the phrase, in capitals: `bohn-ZHOOR`, `zhuh nuh kohn-prahn PAH`. A word-final unstressed *-re / -le* is written `-truh`, `-bluh`: `KAH-truh`, `TAH-bluh`, and stays lowercase when it is not the last syllable heard.
- **Nasal vowels:** `ahn` (an, en), `ohn` (on), `an` (in, ain, ien), `uhn` (un). The final *n* is not said.
- `zh` is the *s* in "measure"; `ew` is French *u* (say "ee" with rounded lips); `uh` is the schwa and the vowel in *peu*; `aw` is the open *o* in *porte*; `oh` is the closed *o* in *gauche*; `ay` is *é*; `eh` is *è / ê / ai*; `ny` is *gn*; `wah` is *oi*; `r` is the throaty French *r*.
- Liaison and elision are written as heard: `zhuh mah-PEHL` (*je m'appelle*).

## Japanese (`ja`)

The `ja` pack keeps the Hepburn romaji the app always used, since it is already readable by an English speaker. It is exempt from rule 3, and rules 4 and 5 hold as follows.

- **No stress accent, so no capitals.**
- Long vowels are written out (`ou`, `oo`, `uu`, `ii`, `aa`) and held about twice as long.
- `ch sh j ts` as in *church, ship, jam, cats*; `g` is always hard; `r` is a single tap of the tongue.
- A doubled consonant (`kk pp tt ss`) is a tiny pause before it. `n'` splits *n* from a following vowel (`Kin'en`).
- Macrons are not used (`ou`, not `ō`), so the character-set check passes.

## Languages still to come

Sections for Spanish (Latin American), Italian, Portuguese (Brazilian), Arabic (Modern Standard) and Mandarin will be added here with their packs. The illustrative examples from the feature spec, which the packs may refine:

| Language | Native | Pronunciation | Notes |
|---|---|---|---|
| Spanish | Gracias | `GRAH-syahs` | Latin American *c/z* is *s* |
| Italian | Grazie | `GRAHT-syeh` | |
| Portuguese | Obrigado | `oh-bree-GAH-doo` | Brazilian |
| Arabic | شكرا | `SHOO-kran` | `kh` = Scottish *loch* |
| Mandarin | 你好 | `nee-HOW` | pinyin `nǐ hǎo` shown as a second line |
