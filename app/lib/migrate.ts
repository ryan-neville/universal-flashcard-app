// One-off migration of the storage the Japanese-only version of this app wrote.
//
// That app kept a single flat blob under `japanese-flashcards:progress` and the
// last Phrasebook section under `japanese-flashcards:phrasebook-section`. Both
// belong to Japanese in the multi-language store, so they are read here and
// handed to `progress.ts` as a v2-shaped object under `ja`. The legacy keys are
// never modified or deleted — this only reads them.
//
// Cards used to be identified by `${set}|${japanese text}`. They are now
// identified by catalogue id, so each legacy key is looked up in the current
// `ja` pack (`${card.set}|${card.text}` → `card.id`); a key whose card no longer
// exists (the kana and menu-guide decks, reworded cards) is dropped silently.
//
// The `ja` pack is loaded on demand like any other, so the conversion is async —
// and only fetches it when there is legacy progress to convert.

import { loadPack, type Pack } from "../data/packs";

export const LEGACY_PROGRESS_KEY = "japanese-flashcards:progress";
export const LEGACY_SECTION_KEY = "japanese-flashcards:phrasebook-section";

export interface LegacyStore {
  /** The parsed legacy progress blob, or null when none was stored. */
  progress: unknown;
  /** The legacy Phrasebook section, or null. */
  section: string | null;
}

/** Reads the legacy keys. Never throws: blocked storage simply has nothing. */
export function readLegacy(): LegacyStore {
  let progress: unknown = null;
  let section: string | null = null;
  try {
    const raw = localStorage.getItem(LEGACY_PROGRESS_KEY);
    if (raw !== null) progress = JSON.parse(raw);
  } catch {
    // Blocked storage or a corrupt blob: nothing to migrate.
  }
  try {
    section = localStorage.getItem(LEGACY_SECTION_KEY);
  } catch {
    // As above.
  }
  return { progress, section };
}

/** The old blanks were full-width (＿＿＿); the pack now uses ASCII (___). */
const normalizeBlank = (text: string): string => text.replace(/＿+/g, "___");

/** `set|text` (legacy key) → current card id, built from the `ja` pack. */
function legacyKeyLookup(ja: Pack): Map<string, string> {
  const lookup = new Map<string, string>();
  for (const card of ja.cards) lookup.set(`${card.set}|${normalizeBlank(card.text)}`, card.id);
  return lookup;
}

const LEGACY_FIELDS = ["mode", "index", "order", "hidden", "custom", "englishFirst", "playbackRate"];

function mapKeys(value: unknown, lookup: Map<string, string>): string[] {
  if (!Array.isArray(value)) return [];
  const ids = value
    .filter((k): k is string => typeof k === "string")
    .map((k) => lookup.get(normalizeBlank(k)))
    .filter((id): id is string => id !== undefined);
  return [...new Set(ids)];
}

/**
 * Turns legacy storage into a v2-shaped object with everything under `ja`, ready
 * for `progress.ts` to sanitize. `null` when there is no legacy progress (or the
 * blob has none of the legacy fields, as a foreign JSON file wouldn't). The
 * legacy section, if any, is written to the per-language section key here.
 * Rejects if the `ja` pack cannot be loaded.
 */
export async function legacyToStore({ progress, section }: LegacyStore): Promise<unknown> {
  if (section !== null) saveLegacySection(section);
  if (typeof progress !== "object" || progress === null) return null;
  const legacy = progress as Record<string, unknown>;
  if (!LEGACY_FIELDS.some((f) => f in legacy)) return null;

  const ja = await loadPack("ja");
  const lookup = legacyKeyLookup(ja);
  const { mode, index, hidden, custom, englishFirst, playbackRate } = legacy;

  // A deck that survived keeps its place; kana (`hiragana`, `katakana`,
  // `kana-both`) and any other removed deck fall to Japanese's first deck.
  // The stored shuffle order is a permutation of the old deck's indices, which
  // no longer line up with a deck whose cards changed, so it is dropped.
  const keptDeck = typeof mode === "string" && (mode === "custom" || ja.deckById.has(mode));
  return {
    version: 2,
    lang: "ja",
    englishFirst,
    playbackRate,
    script: "",
    byLang: {
      ja: {
        mode: keptDeck ? mode : ja.decks[0].id,
        index: keptDeck ? index : 0,
        order: null,
        hidden: mapKeys(hidden, lookup),
        custom: mapKeys(custom, lookup),
      },
    },
  };
}

/** Carries the legacy Phrasebook section over to the per-language section key. */
function saveLegacySection(section: string): void {
  try {
    localStorage.setItem(`flashcards:phrasebook-section:ja`, section);
  } catch {
    // Storage full or blocked: the section just won't carry over.
  }
}
