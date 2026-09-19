import { getLanguage } from "../data/languages";
import type { Flashcard } from "../data/flashcards";
import { displayText, textLang } from "../lib/script";

interface Props {
  card: Flashcard;
  /** The stored script preference; only matters for a language with several. */
  script: string;
  className?: string;
  style?: React.CSSProperties;
  as?: "span" | "p";
}

/**
 * A card's native-language text, tagged with its language and direction. The tag
 * is what picks the right font (Han unification renders the same code point
 * differently for each CJK language), lets a screen reader pronounce it, and
 * makes right-to-left text lay out correctly — `<html lang>` stays "en" because
 * the interface is English.
 */
export default function NativeText({ card, script, className, style, as: Tag = "span" }: Props) {
  const language = getLanguage(card.lang);
  return (
    <Tag lang={textLang(language, script)} dir={language.dir} className={className} style={style}>
      {displayText(card, language, script)}
    </Tag>
  );
}
