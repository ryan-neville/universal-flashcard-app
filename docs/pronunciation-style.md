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

## Spanish, Spain (`es-es`)

The Spanish of Spain (es-ES), polite *usted* form. Everything in the Spanish section above holds, with these differences.

- **`th` for c and z.** *c* before e/i and *z* are said like the "th" in "think" in Spain, so *gracias* is `GRAH-thyahs` and *cinco* is `THEEN-koh`. The Latin American pack says `s`. Every other consonant is as for `es`.
- The pack's wording differs from `es` where Spain does (*billete, zumo, carta, caña, aseos*, *me he perdido*), and `detail` says so.

## German (`de`)

Standard German (de-DE), polite *Sie* form.

- **Stress:** the stressed syllable of every word of two or more syllables, in capitals: `DAHN-kuh`, `ows-VEE-duh-zay-un`. Small function words are lowercase. A compound is stressed on its first part.
- `kh` is *ch* (after a, o, u, au as in "loch"; after e, i, ö, ü softer, like a hissed "h"); `sh` is *sch* and the *s* of *st-* and *sp-* at the start of a word; `ts` is *z*; `v` is *w*; `f` is *v* and *f*; `z` is a voiced *s* before a vowel; `y` is *j*.
- `ew` is *ü*; `ur` is *ö*; `eye`, `ow`, `oy` are *ei / ai*, *au*, *eu / äu*; `ay` is a long *e* with no glide. A weak final *-e* and *-er* are `uh`, *-en* is `un`.

## Dutch (`nl`)

Dutch of the Netherlands (nl-NL), polite *u* form.

- **Stress:** as for German.
- `kh` is *g* and *ch*, a rasp at the back of the throat; `v` is *w* and `f` is *v*; `y` is *j*; `ch` is *-tje* at the end of a word.
- `ay` and `oh` are the long *ee* and *oo*, held steady with no glide. `ew` is *uu*, `ur` is *eu*, `ow` is *au / ou / ui*, `eye` is *ij / ei*. A weak *-e*, *-en*, *-er* is `uh` / `uhr`.

## Greek (`el`)

Modern Greek (el-GR), polite plural form.

- **Stress:** the syllable that carries the accent mark in Greek, in capitals; small function words are lowercase.
- `dh` is *δ* ("this"), `th` is *θ* ("think"), `gh` is *γ* before a, o, ou (a soft gargled g), `y` is *γ* before e, i, `kh` is *χ*. `b`, `d`, `g` are *μπ, ντ, γκ* at the start of a word and `mb`, `nd`, `ng` inside one. `ts` and `dz` are *τσ* and *τζ*.
- `ee` is *η, ι, υ, ει, οι*; `ah eh oh oo` are *α, ε / αι, ο / ω, ου*. The question mark is written ";" in the Greek text.

## Polish (`pl`)

Polish (pl-PL), polite form built on *pan* / *pani*.

- **Stress:** the second-to-last syllable, in capitals.
- `sh zh ch` are *sz*, *rz / ż*, *cz*; the soft *ś ć ź* (and *si ci zi*) are written `sh`, `ch`, `zh` too, said lighter. `kh` is *ch* and *h*; `ts dz j` are *c*, *dz*, *dź / dż*; `v` is *w* and `w` is *ł*.
- `awn` and `ehn` are the nasal vowels *ą* and *ę* (a final *ę* is `eh`); `ih` is *y*; `oo` is *ó* and *u*; `ahy ay oy` are *aj, ej, oj*.

## Russian (`ru`)

Russian (ru-RU), polite *вы* form. The card is masculine and `detail` gives the feminine.

- **Stress:** the stressed syllable in capitals. Russian reduces its vowels away from the stress, and the respelling writes what is heard: an unstressed *о* is `ah` (`spah-SEE-bah`).
- `kh zh sh shch ch ts` are *х, ж, ш, щ, ч, ц*. A consonant followed by `y` is soft (`nyeht`, `tyeh`). `yeh yah yoo yoh` are *е, я, ю, ё*; `ih` is *ы*; `ahy` and `oy` are *ай* and *ой*.

## Swedish (`sv`)

Swedish (sv-SE), *du* to everyone.

- **Stress:** the stressed syllable in capitals. Swedish also has a pitch accent and vowel length that a respelling cannot show.
- `ew` is *y* and *u* (rounded lips); `ur` is *ö*; `oh` is *å*; `oo` is a long *o*; `ay` is a long *e*; `eh` is a short *e* and *ä*.
- `sh` is *sj, tj* and *k* before a front vowel; `y` is *j* and *g* before a front vowel.

## Norwegian, Bokmål (`no`)

Norwegian Bokmål (nb-NO), *du* to everyone. The differences from Swedish are these.

- `kh` is *kj* and *tj*, a hissed "h" as in "huge"; `sh` is *sj* and *skj*; `eye` is *ei / ej*; `oy` is *øy*.
- The vowel letters are as for Swedish: `ew` is *y* and *u*, `ur` is *ø*, `oh` is *å*.

## Danish (`da`)

Danish (da-DK), *du* to everyone and *I* for a group.

- **A best-effort respelling.** Danish consonants soften or vanish and the glottal catch (the *stød*) cannot be written, so the respelling shows the shape of a word and the voice is the reference.
- `dh` is the soft *d* after a vowel (like "th" in "this", said lightly). `ah` at the end of a syllable stands for *r* after a vowel. `aw` is a short *o* / *å*; `oh` is a long one. `uh` is the weak final vowel.
- `ew` is *y*, `ur` is *ø*, `eye` is *ej*, `oy` is *øj*.

## Finnish (`fi`)

Finnish (fi-FI), polite *te* form for staff, and "kiitos" after most requests.

- **Stress:** always the first syllable of each word, in capitals.
- `ae` is *ä*, `ur` is *ö*, `ew` is *y*. A doubled letter is a long sound and stays doubled: `KEE-tohs`, `KAHK-see`. `y` is *j*.
- Nouns change their endings for almost every use, so where a blank stands for a place or a food, `detail` gives the ending to add.

## Turkish (`tr`)

Turkish (tr-TR), polite *siz* form.

- **Stress:** usually the last syllable, in capitals; a small particle such as *mi* is lowercase.
- `uh` is *ı* (dotless i), `ee` is *i*, `ur` is *ö*, `ew` is *ü*. `ch` and `sh` are *ç* and *ş*; `j` is *c* ("jam") and `zh` is *j* ("measure"). *ğ* is silent and is not written.

## Ukrainian (`uk`)

Ukrainian (uk-UA), polite *ви* form. The card is masculine and `detail` gives the feminine.

- **Stress:** the stressed syllable in capitals. Unlike Russian, Ukrainian does not reduce its vowels: an unstressed *о* stays `oh`.
- `h` is *г* (a soft "h") and `g` is *ґ*; `ih` is *и*, `ee` is *і*, `yee` is *ї*, `yeh` is *є*. `kh zh sh shch ch ts` are as in Russian, and a consonant followed by `y` is soft.

## Czech (`cs`)

Czech (cs-CZ), polite *vy* form.

- **Stress:** always the first syllable of a word, in capitals. Small function words (prepositions, *se*, *si*, *jsem*) stay lowercase. A long vowel (*á é í ó ú ů ý*) is longer, not stressed.
- `rzh` is *ř* (a rolled r and a "zh" at once); `ch sh zh ts` are *č, š, ž, c*; `kh` is *ch*. `ty dy ny` are *ť, ď, ň*, and *ti, di, ni* and *ě* after *t, d, n* are soft the same way (`tyeh`, `dyih`); *mě* is `mnyeh`.
- `ee` is *í / ý*, `ih` is short *i / y*; `oh` is *o* and *ou*; `oo` is *u, ú, ů*; `ahy ay ow` are *aj, ej, au*.

## Hungarian (`hu`)

Hungarian (hu-HU), polite third-person register (*Beszél angolul?*, *Hívjon mentőt*) with *kérem / kérek*.

- **Stress:** always the first syllable of a word, in capitals; the articles *a / az* stay lowercase.
- `aw` is *a* (like British "hot") and `ah` is *á*; `eh` is *e* and `ay` is *é*; `ur` is *ö / ő* (British "fur", no r) and `ew` is *ü / ű*.
- `sh` is *s* and `s` is *sz*; `ch zh ts` are *cs, zs, c*; `dy ty ny` are *gy, ty, ny*; `y` is *j* and *ly*. A doubled letter or long vowel is held longer.
- A place name in a blank takes a case ending (*Budapestre*, *Londonból*); the card leaves the blank bare and says so in `detail`.

## Romanian (`ro`)

Romanian (ro-RO), polite *dumneavoastră* form (*Aveți…?*, *vă rog*).

- **Stress:** the stressed syllable of every word of two or more syllables, in capitals; it moves from word to word.
- `uh` is *ă*; `ih` is *â / î* (a closed "i", like the "i" in British "roses"); `sh ts` are *ș, ț*.
- `ch` is *c* before e/i; `k` is *c* before a/o/u and *ch*; `j` is *g* before e/i; `zh` is *j*; `g` is *gh* before e/i.
- `yah wah yeh` are *ea / ia, oa, ie*; a final *-i* is barely heard (`-tsee` said lightly).

## Croatian (`hr`)

Croatian (hr-HR), ijekavian, polite *vi* form, with Croatian vocabulary (*kolodvor, zračna luka, liječnik, tisuća*).

- **Stress:** the stressed syllable of every word of two or more syllables, in capitals. Croatian stress is a pitch accent that never falls on the last syllable; the respelling marks the louder syllable and is the least certain part.
- `ch` is *č* and *ć*; `j` is *đ* and *dž*; `zh sh ts` are *ž, š, c*; `y` is *j*; `ny ly` are *nj, lj*; `yeh` is *je* and *ije* (`LYEH-voh` for *lijevo*).
- A syllabic *r* is written `ur` (`HUR-vaht-skee`, `PURT-lyah-gah`); `h` is light.

## Portuguese, Portugal (`pt-pt`)

European Portuguese (pt-PT), polite forms (the verb alone, or *o senhor / a senhora*), with Portugal vocabulary (*comboio, autocarro, bilhete, ementa, casa de banho, pequeno-almoço, sumo, palavra-passe, cartão*). The Portuguese section above holds except where it turns on Brazilian sounds.

- **Stress:** as for Spanish. European Portuguese swallows its unstressed vowels: a final *-e* is nearly silent and left out (`TAHRD`, `KAYNT`), an unstressed *a* is `uh`, and an unstressed *o* and *u* are `oo`.
- *d* and *t* never turn into `j` and `ch` before "ee"; a syllable-final *s* is `sh` (`DOYSH`, `shTAH`); *x* and *ch* are `sh`; `zh` is *j*, and *g* before e/i.
- `rr` is the throaty r at the start of a word and for *rr*. Nasal vowels are `own ayn een ohn oom ahn`.

## Catalan (`ca`)

Central Catalan (ca-ES), polite *vostè* forms (*Parla anglès?*, *Pot repetir?*).

- **Stress:** the stressed syllable of every word of two or more syllables, in capitals. An unstressed *a* or *e* is `uh` and an unstressed *o* is `oo`.
- `eh` is *è* and `ay` is a closed *é*; `oh` is *o / ó / ò*. `ly ny` are *ll, ny*; `sh` is *x*; `zh` is *j* and *g* before e/i; `ch` is *tx* and final *-ig*; `z` is *s* between vowels.
- A final *r* is silent in speech and left out (`muhn-ZHAH`).

## Bulgarian (`bg`)

Bulgarian (bg-BG), Cyrillic script, polite *Вие* form. The "Да" card says that Bulgarians shake the head for yes.

- **Stress:** the stressed syllable of every word of two or more syllables, in capitals; it moves from word to word and is the least certain part of the respelling. Unstressed vowels weaken in speech but are written in full.
- `uh` is *ъ* (a short, deep "uh"); `zh sh sht ch ts kh` are *ж, ш, щ, ч, ц, х*; `yah yoo` are *я, ю*, and a consonant before them is soft (`MOH-lyah`).

## Serbian (`sr`)

Serbian (sr-RS), ekavian, polite *Ви* form, with Serbian vocabulary (*voz, karta, apoteka, pasoš, kafa, hiljada*). The Croatian section above holds for the sounds; the differences are these.

- **Two scripts.** The card text is Cyrillic and `textAlt.latn` is Latin (*љ → lj, њ → nj, џ → dž*); the Script control switches between them, and both share one clip, since the voice reads Cyrillic. "Tax free" is Latin in both, as on shop signs.
- `eh` is *е* where Croatian says `yeh` (*lepo* `LEH-poh`, not *lijepo*); the syllabic *р* is `ur` (`SURP-skee`).

## Slovak (`sk`)

Slovak (sk-SK), polite *vy* form, with Slovak words (*ďakujem, lístok, kde sú*), not the Czech ones.

- **Stress:** always the first syllable of a word, in capitals; small function words stay lowercase.
- As for Czech, except: `ty dy ny ly` are *ť, ď, ň, ľ* (and *ti, di, ni, li*); `woh` is *ô* (`STWOHL`); `eh` is *ä*; `yah yeh yoo` are *ia, ie, iu*.

## Slovenian (`sl`)

Slovenian (sl-SI), polite *vi* form. Slovenian has a dual: "za dva" (two) is not "za tri" (three).

- **Stress:** the stressed syllable of every word of two or more syllables, in capitals; it moves from word to word and is the least certain part.
- `ch sh zh ts` are *č, š, ž, c*; `y` is *j*; `ly ny` are *lj, nj*; `kh` is *h*; `ur` is a syllabic *r* (`PURT-lyah-gah`, `UR-deh-cheh`).

## Lithuanian (`lt`)

Lithuanian (lt-LT), polite *jūs* form. Nouns change their ending with the case; a blank that needs one is left bare and `detail` says which.

- **Stress:** the stressed syllable of every word of two or more syllables, in capitals. It is a pitch accent that can fall on any syllable and moves as a word changes: the least certain part of the respelling.
- `ch sh zh ts` are *č, š, ž, c*; `y` is *j* and softens a consonant (`KYEHK`); `ee` is *y* and *į*; `ih` is a short *i*; `ay` is *ė*; a long *ą*, *ū* and *ų* are `ah` and `oo`; `yeh` is *ie* and `woh` is *uo*.

## Latvian (`lv`)

Latvian (lv-LV), polite *jūs* form.

- **Stress:** always the first syllable of a word, in capitals; prepositions stay lowercase. A long vowel (*ā ē ī ū*) is longer, not stressed.
- `ch sh zh ts dz j` are *č, š, ž, c, dz, dž*; `ty dy ly ny` are *ķ, ģ, ļ, ņ*; `ah ay ee oo` are *ā, ē, ī, ū*; `yeh` is *ie*; a native *o* is often `woh`.

## Estonian (`et`)

Estonian (et-EE), polite plural *te* form. Estonian has no grammatical gender, and three lengths of sound that the respelling cannot show: a double letter is simply held longer.

- **Stress:** the first syllable of a word, in capitals; small function words (*kas, ma, te, mis*) stay lowercase.
- `ae` is *ä* (the a of "cat"); `uh` is *õ* (an unrounded "uh", tongue back); `ur` is *ö* and `ew` is *ü*; `sh zh ch` are *š, ž, tš*; `y` is *j*.

## Icelandic (`is`)

Icelandic (is-IS). There is no formal "you": the pack uses *þú* for one person and *þið* for staff. Iceland has no railway, so the train cards say so.

- **Stress:** always the first syllable of a word, in capitals.
- `th` is *þ* (as in "thin") and `dh` is *ð* (as in "this"); `ow oh oo ee` are *á, ó, ú, í / ý*; `eye` (`KYE-rahr`) is *æ*; `ay yeh` are *ei / ey* and *é*; `uy` is *au*; `ur` is *ö* and `ew` a short *u*; `tl` is *ll* after a vowel; `kv` is *hv*.
- A doubled *p, t, k* is said with a puff of breath before it, which the respelling does not show.

## Irish (`ga`)

Standard written Irish (Gaeilge), addressing one person as *tú* and staff as *sibh / agaibh*. Irish has no plain "yes" or "no": the cards for those explain *tá / níl*. The start of a word changes after certain words (lenition and eclipsis), so *dhuine, bheirt, an bhfuil* look different from their dictionary forms.

- **Stress:** the first syllable of nearly every word here, in capitals; small function words stay lowercase.
- The respelling is the roughest of any pack: Irish spelling hides most of its sounds, dialects differ (Connacht, Munster, Ulster), and English has no letters for several of them. It follows a Connacht-leaning pronunciation.
- `kh` is *ch*; `w` / `v` are *bh / mh* before a broad / slender vowel; a slender *t* is `ch` and a slender *d* is `j` (`SLAWN-chuh`, `JEER-ukh`); `aw ay ee oh oo` are *á, é, í, ó, ú*; `uh` fills most unstressed syllables.
