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

## Québécois French (`fr-ca`)

The French spoken in Québec, polite *vous* form for strangers. Everything in the French section above holds; the differences are these.

- **Affrication:** *t* and *d* before an *ee* or *ew* sound are said with a hiss, and are written `ts` and `dz`: *petite* is `puh-TSEET`, *sortie* `sawr-TSEE`, *du* `dzew`, *dix* `DZEES`, *poutine* `poo-TSEEN`, *crédit* `kray-DZEE`. A *t* or *d* before any other vowel is unchanged (`tay`, `day`).
- The pack's wording differs from `fr` where Québec does: *bienvenue* for "you're welcome", *déjeuner / dîner / souper* for breakfast / lunch / dinner, *liqueur* for soda. `detail` says so, and what France would say.
- **Local Life decks** (`quebecois-speech`, `quebec-essentials`, `quebec-food`) use the same respelling. A card with two spoken options is written `A / B` in the text and the respelling, and its clip says each with a pause between.
- Informal words (*pantoute*, *tiguidou*, *asteure*) are spelled as Québécois write them; the respelling is what the voice says.

## Japanese (`ja`)

The `ja` pack keeps the Hepburn romaji the app always used, since it is already readable by an English speaker. It is exempt from rule 3, and rules 4 and 5 hold as follows.

- **No stress accent, so no capitals.**
- Long vowels are written out (`ou`, `oo`, `uu`, `ii`, `aa`) and held about twice as long.
- `ch sh j ts` as in *church, ship, jam, cats*; `g` is always hard; `r` is a single tap of the tongue.
- A doubled consonant (`kk pp tt ss`) is a tiny pause before it. `n'` splits *n* from a following vowel (`Kin'en`).
- Macrons are not used (`ou`, not `ō`), so the character-set check passes.

## Spanish (`es`)

Latin American Spanish (es-MX), polite *usted* form.

- **Stress:** the stressed syllable of every word of two or more syllables, in capitals: `GRAH-syahs`, `pohr fah-BOHR`. Small function words (articles, prepositions, *me*, *de*) are left in lowercase; a one-syllable content word (a number, *sí*) is capitalised.
- `s` is used for *c* before e/i and for *z*, as in Latin America: `GRAH-syahs`, not the Spain *th*. `kh` is *j* and *g* before e/i. `y` is *ll* and *y*. `ny` is *ñ*. `rr` is the rolled r; `b` is both *b* and *v*. *H* is silent and never written.
- `eye`, `ow` and `oy` are the diphthongs *ai/ay*, *au* and *oy*: `eye`, `ow-toh-BOOS`, `soy`.
- Vowels are short and pure: `ah eh ee oh oo`.

## Italian (`it`)

Italian (it-IT), polite *Lei* form.

- **Stress:** as for Spanish, the stressed syllable of every word of two or more syllables, in capitals.
- A doubled consonant is written doubled, because Italian holds it: `BEER-rah`, `KOHS-tah`.
- `ch` is *c* before e/i (`CHEH-nah`), `j` is *g* before e/i, `sh` is *sc* before e/i, `ny` is *gn*, `ly` is *gli*. `ts` / `dz` is *z*: `GRAHT-syeh`. *H* is silent and never written.

## Portuguese (`pt`)

Brazilian Portuguese (pt-BR), polite forms ("o senhor / a senhora", or the verb alone).

- **Stress:** as for Spanish.
- Nasal vowels are written `own` (*ão*), `ayn` (*em*), `een` (*im*), `ohn` (*on*), `oom` (*um*): let the sound go through your nose and barely say the n.
- Brazilian final unstressed *-o* is `oo`, final *-e* is `ee`, and *d* / *t* before an "ee" sound become `j` / `ch`: `jee` (*de*), `KEHN-chee` (*quente*).
- `h` is the initial *r* and *rr* (`heh-ZEHR-vah`); a final *l* is `oo` (`ohs-pee-TOW`); `zh` is *j* and *g* before e/i; `ly` is *lh*; `ny` is *nh*; `sh` is *x* and *ch*. `eye`/`y` is *ai*: `mice` for *mais*, `vye` for *vai*.

## Arabic (`ar`)

Modern Standard Arabic, without vowel marks in the script. The masculine form is the card; the feminine is in `detail` where it differs. Numbers show the Eastern Arabic numeral in `detail`.

- **Stress:** the stressed syllable of every word of two or more syllables, in capitals.
- **Vowels:** short `a i u` (as in *cat, sit, put*) and long `ah ee oo`. This is why *shukran* is written `SHUK-ran`, so a search for "shukran" finds it. Diphthongs are `ay` and `aw`.
- **Consonants with no English letter:** `kh` (خ, "loch"), `gh` (غ, a gargled r), `hh` (ح, a breathy h from the throat), `'` (ع, and the hamza), `q` (ق, a deep k), `dh` (ذ, "this"), `th` (ث, "think"). The heavy letters ص ض ط ظ are written as plain `s d t dh`.
- The Arabic text is `dir="rtl"` on the card, in the Phrasebook and in the hidden-cards list. The pronunciation, English and detail lines stay left-to-right, and the `___` blank sits inside the sentence.

## Mandarin (`zh`)

Mainland Mandarin (zh-CN). The card shows Simplified or Traditional, chosen by the script toggle in the menu; both play the same clip. Every card has pinyin with tone marks as a small extra line, because an English respelling cannot express tone.

- **Stress:** Mandarin has tones, not stress, so the **last syllable of the phrase** is capitalised: `nee-HOW`.
- Pinyin `j q x` (before ee and ew) are `j ch sh`; the "buzzing" syllables *zhi chi shi ri* are `jr chr shr rr`, and *zi ci si* are `dzuh tsuh suh`; pinyin `z` and `c` are `dz` and `ts`.
- `ew` is *ü*; `uh` is *e*; `un` is *en*; `ung` is *eng*; `ow`, `eye` and `ay` are *ao*, *ai* and *ei*.
- **Characters group** (`essential-hanzi`, `zhuyin`): the front is a single glyph at display size. The back shows the sound, the pinyin, the English, and the Traditional form when it differs. For Zhuyin the `english` line describes the sound ("b as in boy — unaspirated"), and a spoken example syllable is played instead of the bare symbol.
