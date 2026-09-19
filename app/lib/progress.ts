import { useSyncExternalStore } from "react";
import { cardKey, type Flashcard } from "../data/flashcards";
import { DEFAULT_LANG, isLangId, languages, type LangId } from "../data/languages";
import { getPack } from "../data/packs";
import { legacyToStore, readLegacy } from "./migrate";

export { cardKey } from "../data/flashcards";

const STORAGE_KEY = "flashcards:progress";

/**
 * Set once the legacy single-language store has been considered, whether or not it
 * held anything. Without it, "Clear saved data" would empty the v2 store and the
 * next load would quietly import the legacy data back.
 */
const MIGRATED_KEY = "flashcards:legacy-migrated";

/** A deck id from the active language's pack, or the user's cross-deck list. */
export type Mode = string;

/**
 * What is remembered per language: the chosen deck, the position in it, the
 * shuffle order, the cards hidden from rotation and the user's custom list.
 * The shuffle order is stored as a permutation of the deck's indices — without
 * it a reload would reshuffle and the saved position would land on an unrelated
 * card. Hidden and custom hold card ids (`cardKey`).
 */
export interface LangProgress {
  mode: Mode;
  index: number;
  order: number[] | null;
  /** `cardKey` of every hidden card, across all of this language's decks. */
  hidden: string[];
  /** `cardKey` of every card starred into "My List", in the user's chosen order. */
  custom: string[];
}

/** What is stored: global preferences plus a `LangProgress` per language. */
export interface ProgressStore {
  version: 2;
  /** The language on screen, restored on the next visit. */
  lang: LangId;
  /** Shows the English side of a phrase card before the native side. */
  englishFirst: boolean;
  /** Pronunciation playback speed, as a fraction of normal speed (1 = normal). */
  playbackRate: number;
  /**
   * Which script to show for a language that has several (Simplified or
   * Traditional Mandarin). Empty means the language's first script.
   */
  script: string;
  byLang: Partial<Record<LangId, LangProgress>>;
}

/**
 * The flattened view the components use: the global preferences plus the
 * active language's `LangProgress`, so they keep destructuring the same names.
 */
export interface Progress extends LangProgress {
  lang: LangId;
  englishFirst: boolean;
  playbackRate: number;
  script: string;
}

/** The slowest and fastest pace the playback speed control allows. */
export const MIN_PLAYBACK_RATE = 0.25;
export const MAX_PLAYBACK_RATE = 1;

function isPlaybackRate(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= MIN_PLAYBACK_RATE &&
    value <= MAX_PLAYBACK_RATE
  );
}

/** A language's first deck — where it opens on a first visit. */
export function firstMode(lang: LangId): Mode {
  return getPack(lang).decks[0].id;
}

function defaultLangProgress(lang: LangId): LangProgress {
  return { mode: firstMode(lang), index: 0, order: null, hidden: [], custom: [] };
}

function defaultStore(): ProgressStore {
  return {
    version: 2,
    lang: DEFAULT_LANG,
    englishFirst: false,
    playbackRate: 1,
    script: "",
    byLang: {},
  };
}

export function isMode(value: unknown, lang: LangId): value is Mode {
  return value === "custom" || (typeof value === "string" && getPack(lang).deckById.has(value));
}

function flatten(store: ProgressStore): Progress {
  const { lang, englishFirst, playbackRate, script } = store;
  return { lang, englishFirst, playbackRate, script, ...(store.byLang[lang] ?? defaultLangProgress(lang)) };
}

export const DEFAULT_PROGRESS: Progress = flatten(defaultStore());

/** Adds `key` to `list` if absent, removes it if present. */
export function toggleCustomKey(list: string[], key: string): string[] {
  return list.includes(key) ? list.filter((k) => k !== key) : [...list, key];
}

/** Stars or unstars `card` in the custom list — the one place Flashcards and
 * the Phrasebook both toggle "My List" membership, so future changes (a size
 * cap, a dedup guard, analytics) only need to happen here. */
export function toggleStar(current: string[], card: Flashcard): string[] {
  return toggleCustomKey(current, cardKey(card));
}

/** Keeps only the ids of cards this language actually has. */
function knownKeys(value: unknown, lang: LangId): string[] {
  if (!Array.isArray(value)) return [];
  const { cardByKey } = getPack(lang);
  return [...new Set(value.filter((k): k is string => typeof k === "string" && cardByKey.has(k)))];
}

function sanitizeLang(value: unknown, lang: LangId): LangProgress {
  const fallback = defaultLangProgress(lang);
  if (typeof value !== "object" || value === null) return fallback;
  const { mode, index, order, hidden, custom } = value as Record<string, unknown>;
  return {
    mode: isMode(mode, lang) ? mode : fallback.mode,
    index: Number.isInteger(index) && (index as number) >= 0 ? (index as number) : 0,
    order: Array.isArray(order) && order.every((n) => Number.isInteger(n)) ? (order as number[]) : null,
    hidden: knownKeys(hidden, lang),
    custom: knownKeys(custom, lang),
  };
}

/**
 * Validates and sanitizes a v2 store, or `null` if the text isn't an object at
 * all — used to tell a corrupt/foreign import file apart from one that's merely
 * missing some fields. Languages this build doesn't have are ignored.
 */
function sanitizeStore(parsed: unknown): ProgressStore | null {
  if (typeof parsed !== "object" || parsed === null) return null;
  const { lang, englishFirst, playbackRate, script, byLang } = parsed as Record<string, unknown>;
  const store = defaultStore();
  if (isLangId(lang)) store.lang = lang;
  if (typeof englishFirst === "boolean") store.englishFirst = englishFirst;
  if (isPlaybackRate(playbackRate)) store.playbackRate = playbackRate;
  if (typeof script === "string") store.script = script;
  if (typeof byLang === "object" && byLang !== null) {
    for (const { id } of languages) {
      const entry = (byLang as Record<string, unknown>)[id];
      if (entry !== undefined) store.byLang[id] = sanitizeLang(entry, id);
    }
  }
  return store;
}

function tryParse(raw: string): ProgressStore | null {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  return sanitizeStore(parsed);
}

// In-memory copy of the last write, used only when storage refuses it (Safari
// private mode, a full quota). Without it a blocked write would leave the UI
// unable to change anything: getSnapshot reads storage back, and finds nothing.
let fallbackRaw: string | null = null;

function readRaw(): string | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage blocked (private mode): behave as though nothing was saved.
  }
  return raw ?? fallbackRaw;
}

function writeRaw(raw: string): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, raw);
    fallbackRaw = null;
    return true;
  } catch {
    // Storage full or blocked: progress just won't survive the refresh.
    fallbackRaw = raw;
    return false;
  }
}

/**
 * One-off import of the legacy single-language store. Runs when there is no v2
 * store and it has not run before; the legacy keys are left in place.
 */
function migrateOnce(): string | null {
  try {
    if (localStorage.getItem(MIGRATED_KEY) !== null) return null;
  } catch {
    return null;
  }
  const store = legacyToStore(readLegacy());
  try {
    localStorage.setItem(MIGRATED_KEY, "1");
  } catch {
    // Blocked storage held no legacy data to lose.
  }
  if (!store) return null;
  const sane = sanitizeStore(store);
  if (!sane) return null;
  const raw = JSON.stringify(sane);
  writeRaw(raw);
  return raw;
}

// getSnapshot must return the same object while the underlying data is
// unchanged, or React re-renders forever — so the last parse is cached against
// the raw string it came from.
let cache: { raw: string | null; store: ProgressStore; value: Progress } = {
  raw: null,
  store: defaultStore(),
  value: DEFAULT_PROGRESS,
};

const listeners = new Set<() => void>();

export function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  // `storage` only fires in *other* tabs; same-tab writes notify directly.
  window.addEventListener("storage", onChange);
  return () => {
    listeners.delete(onChange);
    window.removeEventListener("storage", onChange);
  };
}

function readStore(): ProgressStore {
  let raw = readRaw();
  if (raw === null) raw = migrateOnce();
  if (raw !== cache.raw) {
    const store = raw === null ? defaultStore() : (tryParse(raw) ?? defaultStore());
    cache = { raw, store, value: flatten(store) };
  }
  return cache.store;
}

export function getSnapshot(): Progress {
  readStore();
  return cache.value;
}

/** The server has no storage to read, so it always renders a fresh deck. */
export function getServerSnapshot(): Progress {
  return DEFAULT_PROGRESS;
}

/** The active language's flattened progress, and re-renders when it changes. */
export function useActiveProgress(): Progress {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

function notify(): void {
  for (const listener of listeners) listener();
}

function saveStore(store: ProgressStore): void {
  writeRaw(JSON.stringify(store));
  notify();
}

/**
 * Saves a change to the active language's progress or to the global
 * preferences. Switching language is `setLanguage`, never a patch.
 */
export function saveProgress(patch: Partial<Omit<Progress, "lang">>): void {
  const store = readStore();
  const { englishFirst, playbackRate, script, ...rest } = patch;
  const active = store.byLang[store.lang] ?? defaultLangProgress(store.lang);
  saveStore({
    ...store,
    ...(englishFirst !== undefined && { englishFirst }),
    ...(playbackRate !== undefined && { playbackRate }),
    ...(script !== undefined && { script }),
    byLang: { ...store.byLang, [store.lang]: { ...active, ...rest } },
  });
}

/** Makes `lang` the active language, opening it on the deck it was last on. */
export function setLanguage(lang: LangId): void {
  const store = readStore();
  if (store.lang === lang) return;
  saveStore({ ...store, lang });
}

/** Serializes every saved setting so it can be moved to another browser. */
export function exportProgress(): string {
  return JSON.stringify(readStore(), null, 2);
}

/**
 * Restores settings from a blob produced by `exportProgress`, or from the flat
 * export of the single-language version of this app. Returns `false` (and leaves
 * storage untouched) if `raw` isn't a recognizable settings export.
 *
 * A v2 export replaces whatever is stored. A legacy export only ever held
 * one language, so it replaces that language and leaves the others alone.
 */
export function importProgress(raw: string): boolean {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return false;
  }
  if (typeof parsed !== "object" || parsed === null) return false;

  let next: ProgressStore | null;
  if ((parsed as { version?: unknown }).version === 2) {
    next = sanitizeStore(parsed);
  } else {
    const legacy = sanitizeStore(legacyToStore({ progress: parsed, section: null }));
    if (!legacy) return false;
    const current = readStore();
    next = { ...legacy, byLang: { ...current.byLang, ja: legacy.byLang.ja } };
  }
  if (!next) return false;
  if (!writeRaw(JSON.stringify(next))) return false;
  notify();
  return true;
}

/** Forgets every saved preference — language, deck, position, shuffle order, lists. */
export function clearProgress(): void {
  fallbackRaw = null;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage blocked: there was nothing persisted to clear.
  }
  notify();
}
