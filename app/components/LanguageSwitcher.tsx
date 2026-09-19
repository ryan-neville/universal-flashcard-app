"use client";

import { languageLabel, languages, type LangId } from "../data/languages";

interface Props {
  lang: LangId;
  onChange: (lang: LangId) => void;
  /** Width classes; the default matches the card. */
  widthClass?: string;
}

/**
 * The language picker — in the phrasebook header and the flashcard menu. A
 * native `<select>` like the deck selector, so it gets the platform's own picker
 * on phones. Each option is tagged with its own `lang` and `dir` so the native
 * name renders with the right font and, for Arabic, the right direction.
 */
export default function LanguageSwitcher({ lang, onChange, widthClass = "w-72 sm:w-96" }: Props) {
  return (
    <select
      value={lang}
      onChange={(e) => onChange(e.target.value as LangId)}
      className={`min-h-[44px] ${widthClass} rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 active:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 touch-manipulation`}
      aria-label="Choose a language"
    >
      {languages.map((language) => (
        <option
          key={language.id}
          value={language.id}
          lang={language.bcp47}
          dir={language.dir}
          className="text-gray-900"
        >
          {languageLabel(language)}
        </option>
      ))}
    </select>
  );
}
