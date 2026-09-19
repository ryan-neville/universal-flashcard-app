import type { Flashcard } from "../data/flashcards";

/**
 * Phrasebook search over a card's English, its pronunciation and the language
 * itself. Two folds, because the fields are two different kinds of text:
 *
 * - Latin-script fields (`pronunciation`, `romanization`, `english`, `detail`)
 *   are lowercased, stripped of accents ("nǐ hǎo" → "ni hao") and reduced to
 *   letters and digits, so "onegai shimasu", "onegaishimasu" and
 *   "Onegai-shimasu" are all one string.
 * - Native text (`text`, and other-script forms like Traditional Chinese) is
 *   lowercased, stripped of accents and vowel marks — French "café" becomes
 *   "cafe", Arabic harakat are dropped — and its whitespace collapsed. It is
 *   NOT reduced to `[a-z0-9]`, which would delete Arabic and CJK outright.
 *
 * Both sides of every comparison go through the same function, so the folding
 * can be lossy without making a search asymmetric. A match on any field counts.
 */

// Combining marks: the Latin/IPA diacritics, and Arabic tashkil (harakat and the
// dagger alef). Deliberately not `\p{M}`: that would also strip the voicing
// marks (U+3099, U+309A) some syllabaries use, merging distinct letters.
const MARKS = /[\u0300-\u036f\u064b-\u065f\u0670]/g;

function stripMarks(text: string): string {
  return text.normalize("NFD").replace(MARKS, "").toLowerCase();
}

/** The fold for Latin-script fields: letters and digits only. */
function foldLatin(text: string): string {
  return stripMarks(text).replace(/[^a-z0-9]/g, "");
}

/** The fold for native text: marks stripped, whitespace collapsed, script kept. */
function foldNative(text: string): string {
  return stripMarks(text).replace(/\s+/g, " ").trim();
}

/**
 * Folding every card on every keystroke is cheap but repeated across a few
 * hundred cards and every render, so results are memoized by source string.
 * Card text is static, which keeps this bounded.
 */
const latinCache = new Map<string, string>();
const nativeCache = new Map<string, string>();

function memo(cache: Map<string, string>, fold: (s: string) => string, text: string): string {
  let value = cache.get(text);
  if (value === undefined) {
    value = fold(text);
    cache.set(text, value);
  }
  return value;
}

/** A search query prepared once, then tested against many cards. */
export interface PhraseQuery {
  /** Folded for Latin-script fields. Empty if the query is all non-Latin. */
  latin: string;
  /** Folded for native text. */
  native: string;
}

export function parseQuery(raw: string): PhraseQuery | null {
  const native = foldNative(raw);
  if (!native) return null;
  return { latin: foldLatin(raw), native };
}

/** True when the card matches on its English, pronunciation or native text. */
export function matchesQuery(card: Flashcard, query: PhraseQuery): boolean {
  if (query.latin !== "") {
    const latinFields = [card.english, card.pronunciation, card.romanization, card.detail];
    for (const field of latinFields) {
      if (field && memo(latinCache, foldLatin, field).includes(query.latin)) return true;
    }
  }
  if (memo(nativeCache, foldNative, card.text).includes(query.native)) return true;
  if (card.textAlt) {
    for (const alt of Object.values(card.textAlt)) {
      if (memo(nativeCache, foldNative, alt).includes(query.native)) return true;
    }
  }
  return false;
}
