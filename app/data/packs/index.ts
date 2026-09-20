// The pack loader: turns the catalogue plus a language's pack into the decks and
// cards the UI renders. Everything here is synchronous and pure, so it renders on
// the server and the client identically — do not make it lazy without measuring
// first (see README "Bundle size").
//
// Adding a language: a registry entry (`../languages.ts`), a pack file, one line
// in `packData` below and one in `../audio/index.ts`. `Record<LangId, ...>` makes
// forgetting either a compile error.

import { catalog } from "../catalog.ts";
import type { Deck, DeckGroup, Flashcard } from "../flashcards.ts";
import { getLanguage, type Language, type LangId } from "../languages.ts";
import { ar } from "./ar.ts";
import { es } from "./es.ts";
import { fr } from "./fr.ts";
import { frCa } from "./fr-ca.ts";
import { it } from "./it.ts";
import { ja } from "./ja.ts";
import { pt } from "./pt.ts";
import { zh } from "./zh.ts";
import type { CardObject, CardRow, PackData, PackEntry, PronunciationKeyItem } from "./types.ts";

export const packData: Record<LangId, PackData> = { fr, "fr-ca": frCa, es, it, ar, pt, zh, ja };

export interface Pack {
  lang: LangId;
  language: Language;
  decks: Deck[];
  deckById: ReadonlyMap<string, Deck>;
  /** Groups in display order, each present only if the pack has a deck in it. */
  deckGroups: DeckGroup[];
  /** Every card across every deck, in deck order. */
  cards: Flashcard[];
  cardByKey: ReadonlyMap<string, Flashcard>;
  pronunciationKey: readonly PronunciationKeyItem[];
}

const GROUP_ORDER: DeckGroup[] = ["Travel Phrasebook", "Drinks", "Local Life", "Characters"];

function isRow(entry: PackEntry): entry is CardRow {
  return Array.isArray(entry);
}

function toObject(entry: PackEntry): CardObject {
  if (!isRow(entry)) return entry;
  const [text, pronunciation, detail] = entry;
  return { text, pronunciation, detail };
}

/**
 * The catalogue's English, with the pack's language named where a card asks for
 * it ("I don't speak {language} well").
 */
function englishFor(english: string, language: Language): string {
  return english.replace("{language}", language.name);
}

function build(lang: LangId): Pack {
  const language = getLanguage(lang);
  const data = packData[lang];
  const decks: Deck[] = [];

  for (const def of catalog) {
    decks.push({
      id: def.id,
      group: def.group,
      label: def.label,
      subtitle: def.subtitle,
      color: def.color,
      cards: def.cards.map((c): Flashcard => {
        const entry = toObject(data.cards[c.id]);
        return {
          id: c.id,
          lang,
          set: def.id,
          kind: "phrase",
          text: entry.text,
          textAlt: entry.textAlt,
          pronunciation: entry.pronunciation,
          romanization: entry.romanization,
          english: englishFor(c.english, language),
          detail: entry.detail,
          speak: entry.speak,
        };
      }),
    });
  }

  for (const extra of data.extraDecks ?? []) {
    decks.push({
      id: extra.id,
      group: extra.group,
      label: extra.label,
      subtitle: extra.subtitle,
      color: extra.color,
      cards: extra.cards.map(
        (c): Flashcard => ({
          id: c.id,
          lang,
          set: extra.id,
          kind: extra.kind,
          text: c.text,
          textAlt: c.textAlt,
          pronunciation: c.pronunciation,
          romanization: c.romanization,
          english: englishFor(c.english, language),
          detail: c.detail,
          speak: c.speak,
        }),
      ),
    });
  }

  const cards = decks.flatMap((d) => d.cards);
  return {
    lang,
    language,
    decks,
    deckById: new Map(decks.map((d) => [d.id, d])),
    deckGroups: GROUP_ORDER.filter((g) => decks.some((d) => d.group === g)),
    cards,
    cardByKey: new Map(cards.map((c) => [c.id, c])),
    pronunciationKey: data.pronunciationKey,
  };
}

const cache = new Map<LangId, Pack>();

/** The complete pack for `lang`. Built once per language, then reused. */
export function getPack(lang: LangId): Pack {
  let pack = cache.get(lang);
  if (!pack) {
    pack = build(lang);
    cache.set(lang, pack);
  }
  return pack;
}

/**
 * Resolves stored card keys back into cards, silently dropping any key whose
 * card no longer exists (e.g. the pack changed since the key was saved).
 */
export function resolveCards(pack: Pack, keys: readonly string[]): Flashcard[] {
  return keys.map((k) => pack.cardByKey.get(k)).filter((c): c is Flashcard => c !== undefined);
}
