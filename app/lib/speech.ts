"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getClips } from "../data/audio";
import { getLanguage, languages, type LangId } from "../data/languages";
import { getSnapshot as getProgress } from "./progress";

/**
 * Pronunciation, from a bundled clip where we have one and the Web Speech API
 * otherwise. Every function takes the language, because a clip lives under
 * `/audio/<lang>/` and the fallback voice is picked per language.
 *
 * Clips come first because Web Speech alone cannot be relied on: Firefox ships
 * no voices of its own and can only speak with one installed in the OS, so a
 * machine without the right speech pack has no voice for that language at all —
 * and on Windows the packs land in a registry hive Firefox does not even read.
 * Chrome and Edge hide this by bundling their own voices, and voice coverage
 * varies widely by language, so less common ones are hit hardest. Every card
 * therefore carries a pre-rendered clip (see `scripts/generate-audio.py`), which
 * plays the same way in all four engines and needs no OS support.
 *
 * Web Speech remains the fallback for any text with no clip — a card added
 * before the generator is re-run — so the state machine describing it is still
 * here: `checking` until the browser has been probed (also the server's answer,
 * so hydration matches), then `unsupported` where the API is missing,
 * `no-voice` where the API exists but the device has no voice for the language,
 * and `ready` when a phrase can actually be spoken.
 */
export type SpeechStatus = "checking" | "unsupported" | "no-voice" | "ready";

export interface SpeechState {
  status: SpeechStatus;
  /** Key of the phrase currently being spoken, or null when silent. */
  speakingKey: string | null;
}

/**
 * A learner-friendly pace — full speed clips the ends of short phrases. This is
 * the Web Speech fallback's baseline; the user's own speed control (see
 * `progress.ts`'s `playbackRate`) then scales it further, same as it scales the
 * bundled clips. At the control's default (100%) this reproduces the pace this
 * app has always spoken the fallback at.
 */
const FALLBACK_BASE_RATE = 0.85;

/**
 * Slowing audio down should not deepen its pitch — that is not how a native
 * speaker actually sounds slower, and it defeats the point of a control meant
 * to help pronunciation. `preservesPitch` already defaults to true in every
 * current engine, but it is set explicitly (with its old vendor-prefixed
 * names, harmless to set even where unsupported) so a slowed clip never
 * depends on an engine's default happening to still be true.
 */
interface VendorPitch {
  webkitPreservesPitch?: boolean;
  mozPreservesPitch?: boolean;
}

function setClipRate(el: HTMLAudioElement, rate: number): void {
  el.playbackRate = rate;
  // Some mobile engines expose these as read-only, which throws on assignment
  // in strict mode (every module here is strict). Losing pitch preservation is
  // a nicety to give up; losing playback entirely — which an uncaught throw
  // here would do, since it runs before `play()` — is not.
  try {
    el.preservesPitch = true;
    const vendor = el as unknown as VendorPitch;
    vendor.webkitPreservesPitch = true;
    vendor.mozPreservesPitch = true;
  } catch {
    // Clip still plays; it just may not hold pitch on this engine.
  }
}

/** Where `scripts/generate-audio.py` writes a language's clips, under `public/`. */
const clipBase = (lang: LangId): string => `/audio/${lang}/`;

/** A run of underscores on a card is a blank to fill in, not text to sound out. */
const BLANK = /[＿_]+/g;

/**
 * What the voice is given, which is not always the card's text. Read literally a
 * blank is sounded out one underscore at a time, so it is dropped here.
 *
 * The clips hold a blank open as silence instead (see
 * `scripts/generate-audio.py`), which this path cannot reproduce: Web Speech has
 * no timed pause, and the alternative — queueing the rest of the phrase behind a
 * timer — would strand it on iOS, which refuses to speak once the gesture that
 * started the utterance has ended. Dropping the blank keeps the fallback saying
 * the whole phrase; the pause lives in the clips, which is what every card
 * actually plays.
 */
function speechText(text: string): string {
  return text.replace(BLANK, " ").trim();
}

/**
 * The clip filename stem for `text` in `lang`, or undefined if there is none —
 * including while `lang`'s pack has not loaded, which never affects a card on
 * screen: a card only exists once its pack, and so its manifest, has loaded.
 */
function clipFor(lang: LangId, text: string): string | undefined {
  const clips = getClips(lang);
  // `Object.hasOwn` rather than a truthiness test: a bare lookup would find
  // inherited members like `toString` and treat them as clip names.
  return clips !== undefined && Object.hasOwn(clips, text) ? clips[text] : undefined;
}

/**
 * Whether `text` has a bundled clip in `lang`, and so can be pronounced
 * regardless of which voices the browser or OS provides. Pure and SSR-safe, so a
 * button can be rendered on the server rather than popping in after the browser
 * is probed.
 */
export function hasClip(lang: LangId, text: string): boolean {
  return clipFor(lang, text) !== undefined;
}

/** The synthesiser, or null during SSR and in browsers without Web Speech. */
function getSynth(): SpeechSynthesis | null {
  if (typeof window === "undefined") return null;
  return "speechSynthesis" in window && "SpeechSynthesisUtterance" in window
    ? window.speechSynthesis
    : null;
}

type StatusByLang = Record<LangId, SpeechStatus>;

const allStatus = (value: SpeechStatus): StatusByLang =>
  Object.fromEntries(languages.map((l) => [l.id, value])) as StatusByLang;

let statuses: StatusByLang = allStatus("checking");
let speakingKey: string | null = null;
const voices = new Map<LangId, SpeechSynthesisVoice | null>();

interface SpeechSnapshot {
  statuses: StatusByLang;
  speakingKey: string | null;
}

// getSnapshot must return a stable object while nothing has changed, or
// useSyncExternalStore re-renders forever — so the snapshot is rebuilt only when
// the state behind it actually moves.
let snapshot: SpeechSnapshot = { statuses, speakingKey };
const SERVER_SNAPSHOT: SpeechSnapshot = { statuses: allStatus("checking"), speakingKey: null };

const listeners = new Set<() => void>();

function emit(): void {
  snapshot = { statuses, speakingKey };
  for (const listener of listeners) listener();
}

/**
 * Picks the voice to speak each language with, matching on the primary subtag of
 * the voice's tag (`speech.match` in the language registry). Voices arrive
 * asynchronously in every engine, and Chrome reports an empty list until its own
 * list loads — an empty list therefore means "not known yet", not "none
 * installed", and must not be mistaken for a missing voice.
 */
function refreshVoice(): void {
  const synth = getSynth();
  if (!synth) return;

  let all: SpeechSynthesisVoice[] = [];
  try {
    all = synth.getVoices();
  } catch {
    // Some embedded WebViews throw here; treat it as "no voices yet".
  }

  let changed = false;
  const next = { ...statuses };
  for (const { id, speech } of languages) {
    const matching = all.filter((v) => speech.match.test(v.lang));
    const voice = matching.find((v) => v.default) ?? matching[0] ?? null;
    voices.set(id, voice);
    const status: SpeechStatus = voice !== null || all.length === 0 ? "ready" : "no-voice";
    if (status !== next[id]) {
      next[id] = status;
      changed = true;
    }
  }
  if (changed) {
    statuses = next;
    emit();
  }
}

let started = false;

/** Probes the browser once, and follows the voice list as it loads. */
function start(): void {
  if (started) return;
  started = true;

  const synth = getSynth();
  if (!synth) {
    statuses = allStatus("unsupported");
    emit();
    return;
  }

  statuses = allStatus("ready");
  refreshVoice();
  emit();

  // Safari has historically populated the list without ever firing the event, so
  // the listener is backed up by a couple of polls rather than trusted alone.
  if (typeof synth.addEventListener === "function") {
    synth.addEventListener("voiceschanged", refreshVoice);
  } else {
    synth.onvoiceschanged = refreshVoice;
  }
  window.setTimeout(refreshVoice, 250);
  window.setTimeout(refreshVoice, 1500);
}

export function subscribe(onChange: () => void): () => void {
  start();
  listeners.add(onChange);
  return () => {
    listeners.delete(onChange);
    // Last component using speech is going away (a navigation, usually): don't
    // leave a phrase talking over the next page.
    if (listeners.size === 0) stop();
  };
}

function getSnapshot(): SpeechSnapshot {
  return snapshot;
}

function getServerSnapshot(): SpeechSnapshot {
  return SERVER_SNAPSHOT;
}

/**
 * Subscribes to which phrase is currently playing, and to whether the Web
 * Speech fallback is usable for `lang`. Text with a clip plays whatever
 * `status` says.
 */
export function useSpeech(lang: LangId): SpeechState {
  const snap = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return useMemo(
    () => ({ status: snap.statuses[lang], speakingKey: snap.speakingKey }),
    [snap, lang],
  );
}

/** The clip now playing, held so it can be stopped and its handlers scoped. */
let clip: HTMLAudioElement | null = null;

// Chrome drops utterances that are garbage-collected mid-sentence, taking their
// `end` event with them — holding the live one keeps it alive.
let utterance: SpeechSynthesisUtterance | null = null;

function clearKey(): void {
  if (speakingKey !== null) {
    speakingKey = null;
    emit();
  }
}

export function stop(): void {
  // Cleared first: the clip's own handlers check identity, so dropping the
  // reference is what makes the `pause` below unable to run them.
  const playing = clip;
  clip = null;
  if (playing) playing.pause();

  const synth = getSynth();
  utterance = null;
  // Only cancel when there is something to cancel: some Safari builds drop an
  // utterance queued immediately after an idle `cancel()`.
  if (synth && (speakingKey !== null || synth.speaking || synth.pending)) synth.cancel();
  clearKey();
}

/**
 * Plays the bundled clip for `text` in `lang`, reporting whether there was one
 * to play.
 *
 * A fresh element per phrase rather than one reused: iOS Safari unlocks an
 * element when it is played inside a gesture, and per-play elements keep each
 * clip's handlers scoped to it, so a stale event cannot clear the state of the
 * phrase that replaced it.
 */
function playClip(lang: LangId, text: string, key: string, spoken: string): boolean {
  const stem = clipFor(lang, text);
  if (stem === undefined) return false;
  if (typeof window === "undefined" || typeof window.Audio !== "function") return false;

  const el = new window.Audio(`${clipBase(lang)}${stem}.mp3`);
  setClipRate(el, getProgress().playbackRate);

  const finish = () => {
    if (clip !== el) return;
    clip = null;
    clearKey();
  };

  // The clip could not be fetched or decoded. Dropping the reference first
  // makes this idempotent, since `error` and a rejected `play()` can both fire.
  // Falling back to a voice may be refused on iOS, the gesture having ended by
  // now, but on desktop it still recovers the phrase.
  const fail = () => {
    if (clip !== el) return;
    clip = null;
    clearKey();
    speakWithVoice(lang, spoken, key);
  };

  el.addEventListener("ended", finish);
  el.addEventListener("error", fail);

  clip = el;
  speakingKey = key;
  emit();

  const started = el.play();
  // Older Safari returns undefined here rather than a promise.
  if (started !== undefined) started.catch(fail);
  return true;
}

/** Speaks `text` through the Web Speech API — the path with no bundled clip. */
function speakWithVoice(lang: LangId, text: string, key: string): void {
  const synth = getSynth();
  if (!synth) return;

  const next = new SpeechSynthesisUtterance(speechText(text));
  const voice = voices.get(lang) ?? null;
  // A voice may still be pending; the language tag alone is enough for the
  // engine to choose one once it has loaded them.
  if (voice) next.voice = voice;
  next.lang = voice?.lang ?? getLanguage(lang).speech.lang;
  next.rate = FALLBACK_BASE_RATE * getProgress().playbackRate;

  const finish = () => {
    if (utterance !== next) return;
    utterance = null;
    clearKey();
  };
  next.onend = finish;
  next.onerror = finish;

  utterance = next;
  speakingKey = key;
  emit();

  try {
    synth.speak(next);
  } catch {
    finish();
  }
}

/**
 * Pronounces `text` in `lang`, tracking it under `key`. Playing the phrase that
 * is already sounding stops it instead. `text` is the card's displayed text and
 * so the clip's lookup key; `spoken` is what the fallback voice should say when
 * that differs (a Zhuyin symbol is spoken as an example syllable).
 *
 * Must be called straight from a user gesture: iOS Safari refuses both audio
 * playback and synthesis that is not, so nothing here may await before starting.
 */
export function speak(lang: LangId, text: string, key: string, spoken: string = text): void {
  const wasSpeaking = speakingKey;
  stop();
  if (wasSpeaking === key) return;

  if (playClip(lang, text, key, spoken)) return;
  speakWithVoice(lang, spoken, key);
}
