"use client";

import { useRef, useState } from "react";
import { type Flashcard as FlashcardType } from "../data/flashcards";
import { getLanguage } from "../data/languages";
import type { Pack } from "../data/packs";
import { cardKey } from "../lib/progress";
import { alternateForms, displayText, textLang } from "../lib/script";
import { stop as stopSpeech } from "../lib/speech";
import NativeText from "./NativeText";
import PronunciationKey from "./PronunciationKey";
import SpeakButton from "./SpeakButton";

interface Props {
  card: FlashcardType;
  /** The card's language pack, for its deck's label and colour and its pronunciation key. */
  pack: Pack;
  /** The stored script preference; only matters for a language with several. */
  script: string;
  onNext: () => void;
  onPrev: () => void;
  /** Drops this card out of the rotation until it is unhidden. */
  onHide: () => void;
  /** Whether this card is in the user's custom "My List". */
  isStarred: boolean;
  onToggleStar: () => void;
  /** Shows the English side before the native side, on phrase cards. */
  englishFirst: boolean;
  current: number;
  total: number;
}

// Flip animation length, mirrored by `duration-500` on the rotating element.
const FLIP_MS = 500;
// Firefox renders elements with a backdrop-filter into their own group and stops
// honouring `backface-visibility: hidden`, so the front face shows through the
// back mirrored. Hide the away-facing side explicitly, swapped at the halfway
// point of the rotation so the change is invisible mid-flip.
// A face at `opacity: 0` still takes clicks, so the away-facing side is also
// made click-through — otherwise its speak button would swallow taps aimed at
// the face on show. Its `inert` twin below covers keyboard and screen readers;
// this stays as the fallback for engines predating `inert`.
const faceVisibility = (visible: boolean): React.CSSProperties => ({
  opacity: visible ? 1 : 0,
  pointerEvents: visible ? "auto" : "none",
  transition: `opacity 0s linear ${FLIP_MS / 2}ms`,
});

/** Han characters, syllabaries and full-width punctuation — the glyphs that advance a whole em. */
const FULL_WIDTH = /[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/u;
const ARABIC = /[\u0600-\u06ff]/u;

/** Width of a string in em, counting half-width ASCII as half a glyph. */
function emWidth(text: string): number {
  let em = 0;
  for (const ch of text) em += FULL_WIDTH.test(ch) ? 1 : 0.5;
  return em;
}

/**
 * The room a phrase has: the face's width less its padding. `cqw` measures the
 * card face, so one rule covers both the small and large card.
 */
const ROOM = "(100cqw - 3.5rem)";

/**
 * Sizes a phrase to fit the card face.
 *
 * CJK phrases have no spaces to wrap at and every glyph is one em wide, so they
 * stay on a single line at the largest size that fits — divide the room by the
 * phrase's width in em, capped so short phrases stay display-sized.
 *
 * Alphabetic and Arabic phrases wrap. They take the largest size at which the
 * whole phrase fits in about three lines, and at which the longest word still
 * fits on one, but never below 18px: past that, more lines are better than
 * unreadable ones. Average glyph width is a heuristic — about 0.55 em for Latin
 * letters and 0.5 em for Arabic, whose joined letters and narrow spaces run
 * tighter — rather than a measured fit: the 18px floor and the wrap absorb the
 * error, and it renders identically on the server and the client.
 */
function phraseStyle(text: string): React.CSSProperties {
  const chars = [...text];
  const wide = chars.filter((ch) => FULL_WIDTH.test(ch)).length;
  if (wide > 0 && wide * 2 >= chars.length) {
    return {
      whiteSpace: "nowrap",
      fontSize: `min(20cqw, calc(${ROOM} / ${emWidth(text)}))`,
    };
  }

  const glyph = ARABIC.test(text) ? 0.5 : 0.55;
  const longestWord = Math.max(...text.split(/\s+/).map((w) => [...w].length));
  return {
    overflowWrap: "anywhere",
    fontSize: [
      "max(18px, min(12cqw,",
      `calc(${ROOM} * 2.4 / ${chars.length * glyph}),`,
      `calc(${ROOM} / ${longestWord * glyph})))`,
    ].join(" "),
  };
}

export default function Flashcard({
  card,
  pack,
  script,
  onNext,
  onPrev,
  onHide,
  isStarred,
  onToggleStar,
  englishFirst,
  current,
  total,
}: Props) {
  const [flipped, setFlipped] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const handleFlip = () => setFlipped((f) => !f);

  // Leaving a card silences it: the audio would otherwise run on over whatever
  // card replaced it.
  const handleNext = () => {
    stopSpeech();
    setFlipped(false);
    onNext();
  };

  const handlePrev = () => {
    stopSpeech();
    setFlipped(false);
    onPrev();
  };

  const handleCardClick = () => {
    if (didSwipe.current) {
      didSwipe.current = false;
      return;
    }
    handleFlip();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    didSwipe.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
      didSwipe.current = true;
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const language = getLanguage(card.lang);
  const deck = pack.deckById.get(card.set);
  const setLabel = deck?.label ?? card.set;
  const setColor = deck?.color ?? "text-white/60";
  const shown = displayText(card, language, script);

  // Both faces carry the same control, so the card can be heard whichever way
  // round it is. They are two elements, but one shared key: the pair is one
  // card's audio, and only the face on show can be pressed.
  const speak = (
    <div className="absolute top-2 right-2">
      <SpeakButton
        lang={card.lang}
        text={shown}
        spoken={card.speak}
        pronunciation={card.pronunciation}
        phraseKey={cardKey(card)}
      />
    </div>
  );

  // Phrase cards: the front shows the native text with its pronunciation, and the
  // flip side reveals the translation. Character cards are a single glyph on the
  // front and reveal the sound, romanization and meaning on the back.
  const isPhrase = card.kind === "phrase";

  const pronunciationLine = (
    <span className="mt-4 px-6 flex items-center justify-center gap-1">
      <span
        className={`text-center font-medium text-white/70 ${
          card.pronunciation.length > 30 ? "text-base sm:text-lg" : "text-lg sm:text-xl"
        }`}
      >
        {card.pronunciation}
      </span>
      <PronunciationKey lang={card.lang} items={pack.pronunciationKey} />
    </span>
  );

  const romanizationLine = card.romanization && (
    <span className="mt-1 px-6 text-center text-sm text-white/50">{card.romanization}</span>
  );

  // The native-side and English-side content, independent of which physical
  // face (front/back) they end up on — the "English first" toggle swaps their
  // positions for phrase cards, but never touches the flip mechanics below.
  const nativeBlock = (
    <>
      <NativeText
        card={card}
        script={script}
        className="font-light text-white leading-tight text-center px-6 text-balance"
        style={phraseStyle(shown)}
      />
      {pronunciationLine}
      {romanizationLine}
    </>
  );

  const englishBlock = (
    <>
      <span
        className={`px-6 text-center font-semibold text-white leading-snug ${
          card.english.length > 34 ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
        }`}
      >
        {card.english}
      </span>
      {card.detail && (
        <span className="mt-3 px-6 text-center text-sm sm:text-base font-normal text-white/60 leading-snug">
          {card.detail}
        </span>
      )}
    </>
  );

  const otherForms = alternateForms(card, language, script);

  const characterFront = (
    <NativeText
      card={card}
      script={script}
      className="text-8xl sm:text-9xl font-light text-white leading-tight text-center px-6"
    />
  );

  const characterBack = (
    <>
      <NativeText
        card={card}
        script={script}
        className="text-6xl sm:text-7xl font-light text-white mb-2 leading-none"
      />
      <span className="flex items-center justify-center gap-1 px-6">
        <span className="text-3xl sm:text-4xl font-bold text-white/90 text-center">
          {card.pronunciation}
        </span>
        <PronunciationKey lang={card.lang} items={pack.pronunciationKey} />
      </span>
      {romanizationLine}
      <span
        className={`mt-3 px-6 text-center font-semibold text-white leading-snug ${
          card.english.length > 36 ? "text-base sm:text-lg" : "text-xl sm:text-2xl"
        }`}
      >
        {card.english}
      </span>
      {card.detail && (
        <span className="mt-2 px-6 text-center text-sm text-white/60 leading-snug">{card.detail}</span>
      )}
      {otherForms.map((form) => (
        <span key={form.script.id} className="mt-2 px-6 text-center text-sm text-white/60">
          {form.script.label}:{" "}
          <span lang={form.script.bcp47} dir={language.dir} className="text-base text-white/80">
            {form.text}
          </span>
        </span>
      ))}
    </>
  );

  // Only phrase cards have an English side to lead with; character cards always
  // show the glyph on front and everything else on the back, toggle or not.
  const frontIsEnglish = isPhrase && englishFirst;
  const frontContent = isPhrase ? (frontIsEnglish ? englishBlock : nativeBlock) : characterFront;
  const backContent = isPhrase ? (frontIsEnglish ? nativeBlock : englishBlock) : characterBack;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="text-sm font-medium tracking-widest uppercase opacity-60">
        {current} / {total}
      </div>

      {/* Card */}
      <div
        className="relative w-72 h-72 sm:w-96 sm:h-96 cursor-pointer select-none touch-manipulation"
        style={{ perspective: "1000px", WebkitPerspective: "1000px" } as React.CSSProperties}
        onClick={handleCardClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        data-lang={textLang(language, script)}
      >
        <div
          className="relative w-full h-full transition-transform duration-500"
          style={{
            transformStyle: "preserve-3d",
            WebkitTransformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          } as React.CSSProperties}
        >
          {/* Front */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-white/10 border border-white/20 shadow-2xl backdrop-blur-sm"
            // Keeps the turned-away speak button out of the tab order and out of
            // the accessibility tree — an invisible face is not a reachable one.
            inert={flipped}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              // Makes `cqw` on the phrase text resolve against the card face.
              containerType: "inline-size",
              ...faceVisibility(!flipped),
            } as React.CSSProperties}
          >
            {speak}
            <span className={`text-xs font-semibold tracking-widest uppercase mb-4 ${setColor}`}>
              {setLabel}
            </span>
            {frontContent}
            <span className="text-xs text-white/40 mt-6">tap to reveal</span>
          </div>

          {/* Back */}
          <div
            className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-3xl bg-white/10 border border-white/20 shadow-2xl backdrop-blur-sm"
            inert={!flipped}
            style={{
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              // Makes `cqw` on the phrase text resolve against the card face —
              // needed here too since "English first" can put the native
              // block (which sizes itself in cqw) on either face.
              containerType: "inline-size",
              ...faceVisibility(flipped),
            } as React.CSSProperties}
          >
            {speak}
            <span className={`text-xs font-semibold tracking-widest uppercase mb-4 ${setColor}`}>
              {setLabel}
            </span>
            {backContent}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex gap-4 mt-2">
        <button
          onClick={handlePrev}
          className="px-6 py-3 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/20 active:bg-white/30 text-white font-medium transition-colors border border-white/10 disabled:opacity-30 touch-manipulation"
          disabled={current === 1}
        >
          ← Prev
        </button>
        <button
          onClick={handleFlip}
          className="px-6 py-3 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/20 active:bg-white/30 text-white font-medium transition-colors border border-white/10 touch-manipulation"
        >
          Flip
        </button>
        <button
          onClick={handleNext}
          className="px-6 py-3 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/20 active:bg-white/30 text-white font-medium transition-colors border border-white/10 disabled:opacity-30 touch-manipulation"
          disabled={current === total}
        >
          Next →
        </button>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onToggleStar}
          aria-pressed={isStarred}
          className={`px-4 py-2 min-h-[44px] rounded-lg text-sm font-medium transition-colors touch-manipulation ${
            isStarred
              ? "text-amber-300 hover:text-amber-200 hover:bg-white/10 active:bg-white/20"
              : "text-white/60 hover:text-white hover:bg-white/10 active:bg-white/20"
          }`}
        >
          {isStarred ? "★ In My List" : "☆ Add to My List"}
        </button>
        <button
          onClick={onHide}
          className="px-4 py-2 min-h-[44px] rounded-lg text-white/60 hover:text-white hover:bg-white/10 active:bg-white/20 text-sm font-medium transition-colors touch-manipulation"
        >
          Hide this card
        </button>
      </div>
    </div>
  );
}
