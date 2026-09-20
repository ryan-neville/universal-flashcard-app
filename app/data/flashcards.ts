// The card and deck shapes every component works with. The content itself lives
// in the catalogue (`catalog.ts`) and the per-language packs (`packs/`); the
// pack loader (`packs/index.ts`) turns those into these.
//
// Types only, so it is safe for Node (scripts/) and the client alike.

import type { LangId } from "./languages.ts";

export type DeckGroup = "Travel Phrasebook" | "Drinks" | "Local Life" | "Characters";

/** A deck id: a catalogue deck, or an `extraDecks` deck a pack adds for itself. */
export type DeckId = string;

/** Which face layout a card uses. */
export type CardKind = "phrase" | "character";

export interface Flashcard {
  /** Stable slug (`greetings.hello`); the identity behind `cardKey`. */
  id: string;
  lang: LangId;
  /** The deck this card belongs to. */
  set: DeckId;
  kind: CardKind;
  /** The card in the language's native script. */
  text: string;
  /** The same text in another script, by script id — Mandarin's Traditional form. */
  textAlt?: Readonly<Record<string, string>>;
  /** English-style respelling: ASCII, hyphenated syllables, stress in CAPITALS. */
  pronunciation: string;
  /** A scholarly romanization shown as a small extra line (Mandarin's pinyin). */
  romanization?: string;
  english: string;
  /**
   * Background beyond the plain translation — register, gender variants, a usage
   * note. Shown as smaller subtext under `english`.
   */
  detail?: string;
  /**
   * What the voice says, when that is not `text` — a Zhuyin symbol is spoken as
   * an example syllable. Absent means the voice says `text`.
   */
  speak?: string;
}

export interface Deck {
  id: DeckId;
  group: DeckGroup;
  label: string;
  subtitle: string;
  /** Tailwind text-colour class used for the set badge on the card. */
  color: string;
  cards: Flashcard[];
}

/**
 * Stable identity for a card within a language. It is the card's catalogue id,
 * not its wording, so rewording a translation never orphans a starred or hidden
 * card. Stored state is per language, so the id alone is unique enough.
 */
export function cardKey(card: Flashcard): string {
  return card.id;
}
