"use client";

import { Suspense, useState, useCallback, useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { Flashcard as FlashcardType } from "./data/flashcards";
import { getLanguage, isLangId, languageName, type LangId } from "./data/languages";
import { resolveCards } from "./data/packs";
import AppLink from "./components/AppLink";
import Flashcard from "./components/Flashcard";
import PackStatus from "./components/PackStatus";
import ControlsMenu from "./components/ControlsMenu";
import {
  cardKey,
  clearProgress,
  DEFAULT_PROGRESS,
  getSnapshot,
  isMode,
  saveProgress,
  setLanguage,
  toggleStar,
  useActiveProgress,
  type Mode,
} from "./lib/progress";
import { stop as stopSpeech } from "./lib/speech";
import { usePack, useReconcileProgress } from "./lib/usePack";

/** A random permutation of `0..length - 1`. */
function shuffledOrder(length: number): number[] {
  const a = Array.from({ length }, (_, i) => i);
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function FlashcardsView() {
  // Language, deck, position and shuffle order live in localStorage so a refresh
  // picks up where the last one left off. Position, order, hidden cards and My
  // List are kept per language; this is the active language's view of them.
  const { lang, mode, index, order, hidden, custom, englishFirst, script } = useActiveProgress();
  const [seed, setSeed] = useState(0);

  // The language's cards arrive with its pack, fetched the first time the
  // language is shown. `pack` is null until then.
  const { pack, failed } = usePack(lang);
  useReconcileProgress(pack);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlLangParam = searchParams.get("lang");
  const urlLang: LangId | null = isLangId(urlLangParam) ? urlLangParam : null;
  const urlDeck = searchParams.get("deck");

  // The `lang` and `deck` values from the URL that have already been dealt with —
  // either we wrote them ourselves (setUrl) or we already adopted them into
  // storage. Deliberately keyed on the URL values ALONE (never compared against
  // `mode` or `lang`): two independent async processes update the stored state (a
  // synchronous localStorage write) and the URL (a router transition that
  // resolves on its own schedule, which — per AGENTS.md — can differ enough
  // between engines that Chrome and Firefox don't necessarily interleave the same
  // way). Comparing them against each other made the correctness of this code
  // depend on which one happened to update first on a given render; tracking
  // "have I already accounted for this exact URL value" does not.
  const syncedUrlLang = useRef<string | null>(null);
  const syncedUrlDeck = useRef<string | null>(null);

  const setUrl = useCallback(
    (l: LangId, m: Mode) => {
      syncedUrlLang.current = l;
      syncedUrlDeck.current = m;
      const params = new URLSearchParams(searchParams.toString());
      params.set("lang", l);
      params.set("deck", m);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, pathname, router],
  );

  // A bookmarked or shared `?lang=` URL switches to that language. This is the
  // only place that adopts a URL language INTO storage; every place that changes
  // it the other way goes through setUrl, which pre-marks the value as synced so
  // this effect never re-examines its own writes. getSnapshot() is read fresh
  // rather than trusting the values this component was passed, since those can
  // still be the pre-hydration defaults for a render or two. An invalid `lang` is
  // ignored.
  useEffect(() => {
    if (urlLang && urlLang !== syncedUrlLang.current) {
      syncedUrlLang.current = urlLang;
      if (urlLang !== getSnapshot().lang) {
        stopSpeech();
        setLanguage(urlLang);
      }
    }
  }, [urlLang]);

  // A bookmarked or shared `?deck=` URL switches to that deck, likewise the only
  // place one is adopted into storage. Whether a deck exists is a question for
  // its language's pack, which loads on demand — so this waits for the pack of
  // the language in use, and for the URL's own language to have been adopted (a
  // deck that only exists in it would otherwise be judged against the old one).
  // An invalid `deck` is ignored.
  useEffect(() => {
    if (!pack) return;
    const snap = getSnapshot();
    if (pack.lang !== snap.lang || (urlLang !== null && urlLang !== snap.lang)) return;
    if (urlDeck && isMode(urlDeck, pack) && urlDeck !== syncedUrlDeck.current) {
      syncedUrlDeck.current = urlDeck;
      if (urlDeck !== snap.mode) {
        saveProgress({ mode: urlDeck, index: 0, order: null });
      }
    }
  }, [pack, urlLang, urlDeck]);

  // A bare URL — no `lang` or `deck` at all, or one that is not valid (a fresh
  // mount, e.g. navigating over from the Phrasebook) — gets both filled in from
  // the actual stored state. A URL with both is only judged once the pack that
  // can say whether its deck exists has loaded; until then it is left alone.
  // Built from the live pathname (never a hardcoded "/") since the app can be
  // mounted under a subpath — see AppLink's mountPath.
  useEffect(() => {
    const snap = getSnapshot();
    if (urlLang !== null && urlDeck !== null) {
      if (!pack || pack.lang !== snap.lang || isMode(urlDeck, pack)) return;
    }
    setUrl(snap.lang, snap.mode);
  }, [pack, urlLang, urlDeck, setUrl]);

  const customCards = useMemo(() => (pack ? resolveCards(pack, custom) : []), [pack, custom]);

  const baseCards = useMemo(() => {
    if (mode === "custom") return customCards;
    return pack?.deckById.get(mode)?.cards ?? [];
  }, [pack, mode, customCards]);

  const hiddenKeys = useMemo(() => new Set(hidden), [hidden]);
  const customKeys = useMemo(() => new Set(custom), [custom]);

  // A stored order can outlive the deck it was built for, so fall back to the
  // natural order unless it still lines up with the cards.
  const ordered = useMemo(() => {
    if (!order || order.length !== baseCards.length) return baseCards;
    const reordered = order.map((i) => baseCards[i]);
    return reordered.every(Boolean) ? reordered : baseCards;
  }, [baseCards, order]);

  // Hidden cards drop out of the rotation but keep their place in `order`, so
  // hiding and unhiding a card does not disturb the shuffle around it.
  const deck = useMemo(
    () => ordered.filter((c) => !hiddenKeys.has(cardKey(c))),
    [ordered, hiddenKeys],
  );

  const hiddenInDeck = useMemo(
    () => baseCards.filter((c) => hiddenKeys.has(cardKey(c))),
    [baseCards, hiddenKeys],
  );

  const handleHide = useCallback(
    (card: FlashcardType) => {
      const key = cardKey(card);
      if (hiddenKeys.has(key)) return;
      saveProgress({ hidden: [...hidden, key] });
    },
    [hidden, hiddenKeys],
  );

  const handleUnhide = useCallback(
    (card: FlashcardType) => {
      const key = cardKey(card);
      saveProgress({ hidden: hidden.filter((k) => k !== key) });
    },
    [hidden],
  );

  const handleUnhideDeck = useCallback(() => {
    const deckKeys = new Set(baseCards.map(cardKey));
    saveProgress({ hidden: hidden.filter((k) => !deckKeys.has(k)) });
  }, [baseCards, hidden]);

  const handleClear = useCallback(() => {
    stopSpeech();
    clearProgress();
    setSeed((s) => s + 1);
    setUrl(DEFAULT_PROGRESS.lang, DEFAULT_PROGRESS.mode);
  }, [setUrl]);

  const handleToggleStar = useCallback(
    (card: FlashcardType) => {
      saveProgress({ custom: toggleStar(custom, card) });
    },
    [custom],
  );

  const handleToggleEnglishFirst = useCallback(() => {
    saveProgress({ englishFirst: !englishFirst });
  }, [englishFirst]);

  const handleScriptChange = useCallback((next: string) => {
    saveProgress({ script: next });
  }, []);

  const handleModeChange = useCallback(
    (m: Mode) => {
      saveProgress({ mode: m, index: 0, order: null });
      setSeed((s) => s + 1);
      setUrl(lang, m);
    },
    [lang, setUrl],
  );

  // Switching language silences whatever was playing, resets the card flip (the
  // seed remounts the card) and lands on the deck that language was last on —
  // read back from storage after the switch, since it is that language's own.
  const handleLanguageChange = useCallback(
    (next: LangId) => {
      stopSpeech();
      setLanguage(next);
      setSeed((s) => s + 1);
      const snap = getSnapshot();
      setUrl(snap.lang, snap.mode);
    },
    [setUrl],
  );

  const handleShuffle = useCallback(() => {
    saveProgress({ index: 0, order: shuffledOrder(baseCards.length) });
    setSeed((s) => s + 1);
  }, [baseCards.length]);

  const handleRestart = useCallback(() => {
    saveProgress({ index: 0, order: null });
    setSeed((s) => s + 1);
  }, []);

  // A restored index can point past a deck that has since shrunk.
  const cardIndex = Math.min(index, Math.max(deck.length - 1, 0));
  const card = deck[cardIndex];

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-10 px-4 py-12 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-white tracking-tight mb-1">Universal Flashcards</h1>
        <p className="text-white/50 text-sm">
          {languageName(getLanguage(lang))}
          {pack && " · "}
          {pack &&
            (mode === "custom" ? "Your custom list" : (pack.deckById.get(mode)?.subtitle ?? "Practice"))}
        </p>
      </div>

      <AppLink
        to="/phrasebook"
        className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 text-white text-sm font-medium transition-colors border border-white/10 touch-manipulation"
      >
        Phrasebook →
      </AppLink>

      <ControlsMenu
        lang={lang}
        onLanguageChange={handleLanguageChange}
        mode={mode}
        onModeChange={handleModeChange}
        customCount={custom.length}
        script={script}
        onScriptChange={handleScriptChange}
        onShuffle={handleShuffle}
        onRestart={handleRestart}
        onClear={handleClear}
        englishFirst={englishFirst}
        onToggleEnglishFirst={handleToggleEnglishFirst}
        hiddenCards={hiddenInDeck}
        otherHiddenCount={pack ? hidden.length - hiddenInDeck.length : 0}
        onUnhide={handleUnhide}
        onUnhideAll={handleUnhideDeck}
      />
      {!pack ? (
        <PackStatus lang={lang} failed={failed} />
      ) : card ? (
        <Flashcard
          key={`${lang}-${mode}-${card.id}-${cardIndex}-${seed}`}
          card={card}
          pack={pack}
          script={script}
          current={cardIndex + 1}
          total={deck.length}
          onNext={() => saveProgress({ index: Math.min(cardIndex + 1, deck.length - 1) })}
          onPrev={() => saveProgress({ index: Math.max(cardIndex - 1, 0) })}
          onHide={() => handleHide(card)}
          isStarred={customKeys.has(cardKey(card))}
          onToggleStar={() => handleToggleStar(card)}
          englishFirst={englishFirst}
        />
      ) : (
        <p className="text-white/60 text-sm text-center max-w-xs">
          {mode === "custom" && customCards.length === 0
            ? "Your list is empty. Star cards while studying or browsing the phrasebook to add them here."
            : "Every card in this set is hidden. Unhide one from the menu, or pick another set."}
        </p>
      )}

      {deck.length > 0 && cardIndex === deck.length - 1 && (
        <div className="text-white/60 text-sm animate-pulse">
          Deck complete! Shuffle or switch sets to continue.
        </div>
      )}
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={null}>
      <FlashcardsView />
    </Suspense>
  );
}
