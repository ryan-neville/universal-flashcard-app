// The language registry — the single source of truth for which languages the
// app offers and how each is spoken. Imported by the UI, by `speech.ts`, and (via
// Node's TypeScript stripping) by `scripts/extract-phrases.mjs`, so it must stay
// plain data with `.ts` import specifiers and no framework imports.
//
// Removing a language is one entry here, its pack file, its audio directory, its
// manifest and its entry in `packs/loaders.ts`. Adding one is the same in reverse —
// see README "Adding a language".

export interface ScriptOption {
  id: string;
  label: string;
  /** BCP 47 tag for text in this script, used as the `lang` attribute. */
  bcp47: string;
}

export interface Language {
  /** Short stable id, also the audio folder name and the `?lang=` value. */
  id: string;
  /** English name, e.g. "French". */
  name: string;
  /** Name in the language itself, e.g. "Français". */
  nativeName: string;
  /** Regional variant the pack is written in, in English, e.g. "Latin American". */
  variant?: string;
  /** `lang` attribute for card text. */
  bcp47: string;
  dir: "ltr" | "rtl";
  /**
   * The Web Speech fallback. `match` tests only the primary subtag, so "fr",
   * "fr-FR" and Android's "fr_FR" all count while "frr" does not.
   */
  speech: { lang: string; match: RegExp };
  /** Authoring-time voice and pace for `scripts/generate-audio.py`. */
  tts: { voice: string; rate: string };
  /** Alternative scripts a language can be shown in (Mandarin: Simplified / Traditional). */
  scripts?: readonly ScriptOption[];
  /** True once a native speaker has checked the pack. Nothing has been yet. */
  reviewed: boolean;
}

// First entry is the language a first-time visitor lands on. Every voice is a
// neural voice confirmed present in edge-tts, and every rate is -15%, the
// learner-friendly pace the app has always used.
export const languages = [
  {
    id: "fr",
    name: "French",
    nativeName: "Français",
    bcp47: "fr",
    dir: "ltr",
    speech: { lang: "fr-FR", match: /^fr([-_]|$)/i },
    tts: { voice: "fr-FR-DeniseNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "fr-ca",
    name: "French",
    nativeName: "Français (Québec)",
    variant: "Québécois",
    bcp47: "fr-CA",
    dir: "ltr",
    // Same primary subtag as "fr" on purpose: Web Speech reports Québec voices as
    // "fr-CA", and any French voice is a better fallback than none.
    speech: { lang: "fr-CA", match: /^fr([-_]|$)/i },
    tts: { voice: "fr-CA-SylvieNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "es",
    name: "Spanish",
    nativeName: "Español (Latinoamérica)",
    variant: "Latin American",
    bcp47: "es-419",
    dir: "ltr",
    speech: { lang: "es-MX", match: /^es([-_]|$)/i },
    tts: { voice: "es-MX-DaliaNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "es-es",
    name: "Spanish",
    nativeName: "Español (España)",
    variant: "Spain",
    bcp47: "es-ES",
    dir: "ltr",
    // Same primary subtag as "es" on purpose: Web Speech reports Spain voices as
    // "es-ES", and any Spanish voice is a better fallback than none.
    speech: { lang: "es-ES", match: /^es([-_]|$)/i },
    tts: { voice: "es-ES-ElviraNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "it",
    name: "Italian",
    nativeName: "Italiano",
    bcp47: "it",
    dir: "ltr",
    speech: { lang: "it-IT", match: /^it([-_]|$)/i },
    tts: { voice: "it-IT-ElsaNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "ar",
    name: "Arabic",
    nativeName: "العربية",
    variant: "Modern Standard",
    bcp47: "ar",
    dir: "rtl",
    speech: { lang: "ar-SA", match: /^ar([-_]|$)/i },
    tts: { voice: "ar-SA-ZariyahNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "pt",
    name: "Portuguese",
    nativeName: "Português (Brasil)",
    variant: "Brazilian",
    bcp47: "pt-BR",
    dir: "ltr",
    speech: { lang: "pt-BR", match: /^pt([-_]|$)/i },
    tts: { voice: "pt-BR-FranciscaNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "zh",
    name: "Mandarin",
    nativeName: "中文",
    variant: "Mainland",
    bcp47: "zh-Hans",
    dir: "ltr",
    // Web Speech engines report Mandarin as "zh-CN", "zh-TW" or, on some
    // platforms, "cmn-Hans-CN".
    speech: { lang: "zh-CN", match: /^(zh|cmn)([-_]|$)/i },
    tts: { voice: "zh-CN-XiaoxiaoNeural", rate: "-15%" },
    // The voice reads Simplified; the Traditional form of a card shares its clip.
    scripts: [
      { id: "hans", label: "Simplified", bcp47: "zh-Hans" },
      { id: "hant", label: "Traditional", bcp47: "zh-Hant" },
    ],
    reviewed: false,
  },
  {
    id: "ja",
    name: "Japanese",
    nativeName: "日本語",
    bcp47: "ja",
    dir: "ltr",
    speech: { lang: "ja-JP", match: /^ja([-_]|$)/i },
    tts: { voice: "ja-JP-NanamiNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "de",
    name: "German",
    nativeName: "Deutsch",
    bcp47: "de",
    dir: "ltr",
    speech: { lang: "de-DE", match: /^de([-_]|$)/i },
    tts: { voice: "de-DE-KatjaNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "nl",
    name: "Dutch",
    nativeName: "Nederlands",
    bcp47: "nl",
    dir: "ltr",
    speech: { lang: "nl-NL", match: /^nl([-_]|$)/i },
    tts: { voice: "nl-NL-ColetteNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "el",
    name: "Greek",
    nativeName: "Ελληνικά",
    bcp47: "el",
    dir: "ltr",
    speech: { lang: "el-GR", match: /^el([-_]|$)/i },
    tts: { voice: "el-GR-AthinaNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "pl",
    name: "Polish",
    nativeName: "Polski",
    bcp47: "pl",
    dir: "ltr",
    speech: { lang: "pl-PL", match: /^pl([-_]|$)/i },
    tts: { voice: "pl-PL-ZofiaNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "ru",
    name: "Russian",
    nativeName: "Русский",
    bcp47: "ru",
    dir: "ltr",
    speech: { lang: "ru-RU", match: /^ru([-_]|$)/i },
    tts: { voice: "ru-RU-SvetlanaNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "sv",
    name: "Swedish",
    nativeName: "Svenska",
    bcp47: "sv",
    dir: "ltr",
    speech: { lang: "sv-SE", match: /^sv([-_]|$)/i },
    tts: { voice: "sv-SE-SofieNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "no",
    name: "Norwegian",
    nativeName: "Norsk (bokmål)",
    variant: "Bokmål",
    bcp47: "nb",
    dir: "ltr",
    // Web Speech engines report Norwegian as "nb-NO", "nn-NO" or the older "no-NO".
    speech: { lang: "nb-NO", match: /^(nb|nn|no)([-_]|$)/i },
    tts: { voice: "nb-NO-PernilleNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "da",
    name: "Danish",
    nativeName: "Dansk",
    bcp47: "da",
    dir: "ltr",
    speech: { lang: "da-DK", match: /^da([-_]|$)/i },
    tts: { voice: "da-DK-ChristelNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "fi",
    name: "Finnish",
    nativeName: "Suomi",
    bcp47: "fi",
    dir: "ltr",
    speech: { lang: "fi-FI", match: /^fi([-_]|$)/i },
    tts: { voice: "fi-FI-NooraNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "tr",
    name: "Turkish",
    nativeName: "Türkçe",
    bcp47: "tr",
    dir: "ltr",
    speech: { lang: "tr-TR", match: /^tr([-_]|$)/i },
    tts: { voice: "tr-TR-EmelNeural", rate: "-15%" },
    reviewed: false,
  },
  {
    id: "uk",
    name: "Ukrainian",
    nativeName: "Українська",
    bcp47: "uk",
    dir: "ltr",
    speech: { lang: "uk-UA", match: /^uk([-_]|$)/i },
    tts: { voice: "uk-UA-PolinaNeural", rate: "-15%" },
    reviewed: false,
  },
] as const satisfies readonly Language[];

export type LangId = (typeof languages)[number]["id"];

export const DEFAULT_LANG: LangId = languages[0].id;

const byId = new Map<string, Language>(languages.map((l) => [l.id, l]));

export function isLangId(value: unknown): value is LangId {
  return typeof value === "string" && byId.has(value);
}

export function getLanguage(id: LangId): Language {
  return byId.get(id) as Language;
}

/** "Français — French", or "Español (Latinoamérica) — Spanish (Latin American)". */
export function languageLabel(language: Language): string {
  return `${language.nativeName} — ${languageName(language)}`;
}

/** "French", or "Spanish (Latin American)" — the language as named in English. */
export function languageName(language: Language): string {
  return language.variant ? `${language.name} (${language.variant})` : language.name;
}
