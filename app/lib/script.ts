import type { Flashcard } from "../data/flashcards";
import type { Language, ScriptOption } from "../data/languages";

/**
 * The script to show for `language`: the user's stored choice if this language
 * has it, otherwise the language's first script. `undefined` for a language with
 * a single script, which is nearly all of them.
 */
export function activeScript(language: Language, script: string): ScriptOption | undefined {
  const options = language.scripts;
  if (!options || options.length === 0) return undefined;
  return options.find((s) => s.id === script) ?? options[0];
}

/** The card's text in the active script, falling back to its base text. */
export function displayText(card: Flashcard, language: Language, script: string): string {
  const active = activeScript(language, script);
  return (active && card.textAlt?.[active.id]) || card.text;
}

/** The `lang` attribute for card text — the script's own tag where it has one ("zh-Hant"). */
export function textLang(language: Language, script: string): string {
  return activeScript(language, script)?.bcp47 ?? language.bcp47;
}

export interface AlternateForm {
  script: ScriptOption;
  text: string;
}

/**
 * The card's text in every script other than the one on show, where it differs
 * — Mandarin's Traditional form on the back of a Simplified card, and the
 * reverse. The first script in the list is the one `text` itself is written in.
 */
export function alternateForms(card: Flashcard, language: Language, script: string): AlternateForm[] {
  const options = language.scripts;
  const active = activeScript(language, script);
  if (!options || !active) return [];
  const shown = displayText(card, language, script);
  const forms: AlternateForm[] = [];
  options.forEach((option, i) => {
    if (option.id === active.id) return;
    const text = i === 0 ? card.text : card.textAlt?.[option.id];
    if (text && text !== shown) forms.push({ script: option, text });
  });
  return forms;
}
