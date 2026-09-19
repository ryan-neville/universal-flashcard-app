// What a language pack is: a mapping from every catalogue card id to that
// language's text and pronunciation, plus anything the language adds for itself.

import type { CardId } from "../catalog.ts";
import type { CardKind, DeckGroup } from "../flashcards.ts";
import type { LangId } from "../languages.ts";

/** `[text, pronunciation, detail?]` — the common case, kept terse for authoring. */
export type CardRow = readonly [text: string, pronunciation: string, detail?: string];

/** The long form, for cards that need more than a row can carry. */
export interface CardObject {
  text: string;
  pronunciation: string;
  detail?: string;
  /** The same text in another script, by script id (`{ hant: "..." }`). */
  textAlt?: Readonly<Record<string, string>>;
  /** Scholarly romanization (pinyin with tone marks). */
  romanization?: string;
  /** What the voice says when it is not `text`. */
  speak?: string;
}

export type PackEntry = CardRow | CardObject;

/** One line of a pack's pronunciation key: a symbol and what it sounds like. */
export interface PronunciationKeyItem {
  symbol: string;
  meaning: string;
}

/** A card of an `extraDecks` deck, which is not in the shared catalogue. */
export interface ExtraCard extends CardObject {
  /** Stable slug, `<deck>.<concept>` like a catalogue id. */
  id: string;
  english: string;
}

/** A deck only this language has (Mandarin's Characters). Any pack may add some. */
export interface ExtraDeck {
  id: string;
  group: DeckGroup;
  label: string;
  subtitle: string;
  color: string;
  kind: CardKind;
  cards: readonly ExtraCard[];
}

export interface PackData {
  lang: LangId;
  /** Every catalogue card id, no more and no fewer — a missing one is a compile error. */
  cards: Record<CardId, PackEntry>;
  extraDecks?: readonly ExtraDeck[];
  /** The non-obvious symbols in this pack's respelling; about 8 to 12 entries. */
  pronunciationKey: readonly PronunciationKeyItem[];
}

/** Identity function that makes the compiler check a pack against `PackData`. */
export function definePack(pack: PackData): PackData {
  return pack;
}
