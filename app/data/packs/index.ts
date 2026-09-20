// The pack loader: turns the catalogue plus a language's pack into the decks and
// cards the UI renders. A language's pack and clips are fetched on demand — the
// first `loadPack(lang)` downloads its chunk (see `./loaders.ts`), later calls
// reuse it — so a visitor only pays for the languages they open. `buildPack`
// itself is synchronous and pure.
//
// Adding a language: a registry entry (`../languages.ts`), a pack file, its
// generated audio manifest and one entry in `./loaders.ts`. `Record<LangId, ...>`
// makes forgetting the last a compile error.

import { registerClips } from "../audio/index.ts";
import { catalog } from "../catalog.ts";
import type { Deck, DeckGroup, Flashcard } from "../flashcards.ts";
import { getLanguage, type Language, type LangId } from "../languages.ts";
import { packLoaders } from "./loaders.ts";
import type { CardObject, CardRow, PackData, PackEntry, PronunciationKeyItem } from "./types.ts";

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

/** Turns a language's pack data into the decks and lookups the UI renders. */
export function buildPack(lang: LangId, data: PackData): Pack {
  const language = getLanguage(lang);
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
const inflight = new Map<LangId, Promise<Pack>>();
const failed = new Set<LangId>();
const listeners = new Set<() => void>();

function notify(): void {
  for (const listener of listeners) listener();
}

async function load(lang: LangId): Promise<Pack> {
  const { data, clips } = await packLoaders[lang]();
  // Registered before the pack is published, so a card on screen always has its
  // manifest — `hasClip` in `speech.ts` relies on it.
  registerClips(lang, clips);
  const pack = buildPack(lang, data);
  cache.set(lang, pack);
  failed.delete(lang);
  notify();
  return pack;
}

/**
 * The complete pack for `lang`, fetched on first use. Concurrent calls share one
 * fetch and later ones reuse the result.
 *
 * A failed fetch (offline, or a chunk that changed under a deploy) is recorded
 * (`hasPackFailed`) but cannot be retried in place: the bundler's chunk loader
 * keeps a failed chunk's rejection for the life of the page, so asking again
 * fails at once without touching the network. Only a reload gets another attempt.
 */
export function loadPack(lang: LangId): Promise<Pack> {
  const ready = cache.get(lang);
  if (ready) return Promise.resolve(ready);

  let pending = inflight.get(lang);
  if (!pending) {
    pending = load(lang)
      .catch((error: unknown) => {
        failed.add(lang);
        notify();
        throw error;
      })
      .finally(() => inflight.delete(lang));
    inflight.set(lang, pending);
  }
  return pending;
}

/** The pack for `lang` if it has already loaded, without starting a fetch. */
export function peekPack(lang: LangId): Pack | undefined {
  return cache.get(lang);
}

/** Whether loading `lang` has failed, and so will keep failing until the page is reloaded. */
export function hasPackFailed(lang: LangId): boolean {
  return failed.has(lang);
}

/** Calls `onChange` whenever a pack finishes loading or fails to. */
export function subscribePacks(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
  };
}

/**
 * Resolves stored card keys back into cards, silently dropping any key whose
 * card no longer exists (e.g. the pack changed since the key was saved).
 */
export function resolveCards(pack: Pack, keys: readonly string[]): Flashcard[] {
  return keys.map((k) => pack.cardByKey.get(k)).filter((c): c is Flashcard => c !== undefined);
}
