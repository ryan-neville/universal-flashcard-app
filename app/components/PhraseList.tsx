"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Flashcard } from "../data/flashcards";
import { getLanguage, isLangId, type LangId } from "../data/languages";
import { resolveCards, type Pack } from "../data/packs";
import {
  cardKey,
  saveProgress,
  setLanguage,
  toggleStar,
  useActiveProgress,
  getSnapshot,
} from "../lib/progress";
import { getSection, getServerSection, saveSection, subscribeSection } from "../lib/section";
import { matchesQuery, parseQuery } from "../lib/search";
import { displayText } from "../lib/script";
import { stop as stopSpeech } from "../lib/speech";
import { usePack, useReconcileProgress } from "../lib/usePack";
import LanguageSwitcher from "./LanguageSwitcher";
import NativeText from "./NativeText";
import PackStatus from "./PackStatus";
import PlaybackSpeedControl from "./PlaybackSpeedControl";
import PronunciationKey from "./PronunciationKey";
import SpeakButton from "./SpeakButton";

/** A section id, the virtual section that lists every deck, or the user's custom list. */
type Section = string;

/** Whether `value` names a section of `pack`; nothing does until the pack has loaded. */
function isValidSection(pack: Pack | null, value: string | null): value is Section {
  if (pack === null) return false;
  return value === "all" || value === "custom" || (value !== null && pack.deckById.has(value));
}

/** The native text / pronunciation / English block shared by every row style. */
function PhraseText({ card, script }: { card: Flashcard; script: string }) {
  const rtl = getLanguage(card.lang).dir === "rtl";
  return (
    <div className="min-w-0 flex-1 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      {/* A right-to-left language gets the full width, so its text sits against
          the right edge; the pronunciation under it stays left-aligned. */}
      <div className={`min-w-0 ${rtl ? "flex-1" : ""}`}>
        <NativeText
          as="p"
          card={card}
          script={script}
          className="text-xl text-white font-light leading-snug break-words text-start"
        />
        <p dir="ltr" className="text-sm text-white/60 break-words text-left">
          {card.pronunciation}
        </p>
        {card.romanization && (
          <p dir="ltr" className="text-xs text-white/40 break-words text-left">
            {card.romanization}
          </p>
        )}
      </div>
      <div className="sm:shrink-0 sm:max-w-[45%] sm:text-right">
        <p className="text-sm sm:text-base text-white/80 break-words">{card.english}</p>
        {card.detail && <p className="text-xs text-white/50 break-words mt-0.5">{card.detail}</p>}
      </div>
    </div>
  );
}

function CardSpeakButton({ card, script }: { card: Flashcard; script: string }) {
  return (
    <SpeakButton
      lang={card.lang}
      text={displayText(card, getLanguage(card.lang), script)}
      spoken={card.speak}
      pronunciation={card.pronunciation}
      phraseKey={cardKey(card)}
    />
  );
}

function StarButton({
  starred,
  onClick,
  label,
}: {
  starred: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={starred}
      aria-label={label}
      className={`shrink-0 px-3 py-2 min-h-[44px] rounded-lg text-lg transition-colors border border-white/10 touch-manipulation ${
        starred
          ? "bg-amber-500/20 hover:bg-amber-500/30 text-amber-300"
          : "bg-white/10 hover:bg-white/20 text-white/70"
      }`}
    >
      {starred ? "★" : "☆"}
    </button>
  );
}

/** A "My List" row, draggable by its handle to set the manual study order. */
function CustomRow({
  card,
  script,
  onRemove,
}: {
  card: Flashcard;
  script: string;
  onRemove: () => void;
}) {
  const key = cardKey(card);
  const shown = displayText(card, getLanguage(card.lang), script);
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: key,
  });
  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.6 : 1,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-3 border-b border-white/10 px-4 py-3 last:border-b-0 bg-white/5"
    >
      <button
        {...attributes}
        {...listeners}
        className="shrink-0 flex items-center justify-center min-h-[44px] min-w-[44px] rounded-lg text-white/50 hover:text-white hover:bg-white/10 cursor-grab active:cursor-grabbing touch-none"
        aria-label={`Reorder ${shown}`}
      >
        ⠿
      </button>
      <PhraseText card={card} script={script} />
      <CardSpeakButton card={card} script={script} />
      <StarButton starred onClick={onRemove} label={`Remove ${shown} from My List`} />
    </li>
  );
}

export default function PhraseList() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { lang, custom, script } = useActiveProgress();
  // The language's sections arrive with its pack, fetched the first time the
  // language is shown. `pack` is null until then.
  const { pack, failed } = usePack(lang);
  useReconcileProgress(pack);
  const sectionsByGroup = useMemo(() => {
    if (!pack) return [];
    return pack.deckGroups.map((group) => ({
      group,
      decks: pack.decks.filter((d) => d.group === group),
    }));
  }, [pack]);

  // The language named in the URL, once valid. An invalid one is ignored.
  const urlLangParam = searchParams.get("lang");
  const urlLang: LangId | null = isLangId(urlLangParam) ? urlLangParam : null;

  // The `lang` value from the URL that's already been dealt with — either we
  // wrote it ourselves (handleLangChange) or we already adopted it into storage.
  // Keyed on the URL value alone, never compared against the stored language, for
  // the same async-race reason `page.tsx` gives for `syncedUrlDeck`.
  const syncedUrlLang = useRef<string | null>(null);

  // A bookmarked or shared `?lang=` URL switches to that language. This is the
  // only place a URL language is adopted INTO storage. getSnapshot() is read
  // fresh, since `lang` above can still be the pre-hydration default.
  useEffect(() => {
    if (!urlLang || urlLang === syncedUrlLang.current) return;
    syncedUrlLang.current = urlLang;
    if (urlLang !== getSnapshot().lang) {
      stopSpeech();
      setLanguage(urlLang);
    }
  }, [urlLang]);

  // Until the URL's language has been adopted into storage, `lang` (and so the
  // pack sections are validated against) is still the old one — and a section
  // that only exists in the new language would look invalid, and get rewritten
  // out of the URL. Hold the section sync until they agree, and until the pack
  // that can say which sections exist has loaded.
  const langPending = urlLang !== null && urlLang !== lang;

  // The URL wins when present (bookmarkable/shareable); otherwise fall back to
  // the last section stored locally for this language, then to "all".
  // `storedSection` needs no live-update subscription — see subscribeSection — it
  // only seeds this derivation on a bare URL, since every user-driven change
  // below updates the URL directly rather than mirroring into local state.
  const storedSection = useSyncExternalStore(
    subscribeSection,
    useCallback(() => getSection(lang), [lang]),
    getServerSection,
  );
  const urlSection = searchParams.get("section");
  const section: Section = isValidSection(pack, urlSection)
    ? urlSection
    : isValidSection(pack, storedSection)
      ? storedSection
      : "all";

  const [query, setQuery] = useState("");

  const setSection = useCallback(
    (next: Section) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("lang", lang);
      params.set("section", next);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, pathname, router, lang],
  );

  // Keeps localStorage and the URL in sync with whatever section and language
  // are showing, so it's both remembered on a bare reload and
  // bookmarkable/shareable. Built from the live pathname (never a hardcoded
  // "/phrasebook") since the app can be mounted under a subpath — see AppLink's
  // mountPath.
  useEffect(() => {
    if (langPending || !pack) return;
    saveSection(lang, section);
    if (urlSection === section && urlLang === lang) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set("lang", lang);
    params.set("section", section);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, [langPending, pack, lang, section, urlSection, urlLang, searchParams, pathname, router]);

  const handleLangChange = useCallback(
    (next: LangId) => {
      // Audio from the old language must not run on into the new one.
      stopSpeech();
      syncedUrlLang.current = next;
      setLanguage(next);
      setQuery("");
      // Land on the section this language was last showing, not whatever the
      // URL still names from the language just left. Its pack has not loaded, so
      // the section cannot be checked yet; one that no longer exists falls back
      // to "all" once it has.
      const nextSection = getSection(next) ?? "all";
      const params = new URLSearchParams(searchParams.toString());
      params.set("lang", next);
      params.set("section", nextSection);
      router.replace(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [searchParams, pathname, router, setQuery],
  );

  const customKeys = useMemo(() => new Set(custom), [custom]);
  const customCards = useMemo(() => (pack ? resolveCards(pack, custom) : []), [pack, custom]);

  const handleToggleStar = useCallback(
    (card: Flashcard) => {
      saveProgress({ custom: toggleStar(custom, card) });
    },
    [custom],
  );

  // null while the box is empty — every list below then skips filtering.
  const q = useMemo(() => parseQuery(query), [query]);

  const shownSections = useMemo(() => {
    if (!pack) return [];
    if (section === "all") return pack.decks;
    if (section === "custom") return [];
    return pack.decks.filter((d) => d.id === section);
  }, [pack, section]);

  const visibleSections = useMemo(() => {
    if (!q) return shownSections.map((deck) => ({ deck, cards: deck.cards }));
    return shownSections
      .map((deck) => ({
        deck,
        cards: deck.cards.filter((c) => matchesQuery(c, q)),
      }))
      .filter((entry) => entry.cards.length > 0);
  }, [shownSections, q]);

  const customFilteredCards = useMemo(
    () => (q ? customCards.filter((c) => matchesQuery(c, q)) : customCards),
    [customCards, q],
  );

  const total = useMemo(
    () =>
      section === "custom"
        ? customFilteredCards.length
        : visibleSections.reduce((sum, entry) => sum + entry.cards.length, 0),
    [section, visibleSections, customFilteredCards],
  );

  // Reordering a filtered subset against the full stored order is ambiguous,
  // so dragging is only offered with no search narrowing the list.
  const canReorder = section === "custom" && q === null;

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || active.id === over.id) return;
      const oldIndex = custom.indexOf(String(active.id));
      const newIndex = custom.indexOf(String(over.id));
      if (oldIndex === -1 || newIndex === -1) return;
      saveProgress({ custom: arrayMove(custom, oldIndex, newIndex) });
    },
    [custom],
  );

  // The language can still be switched while its cards load, or if they could not.
  if (!pack) {
    return (
      <div className="w-full max-w-2xl flex flex-col items-center gap-6">
        <LanguageSwitcher lang={lang} onChange={handleLangChange} />
        <PackStatus lang={lang} failed={failed} />
      </div>
    );
  }

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-6">
      {/* Language selector */}
      <LanguageSwitcher lang={lang} onChange={handleLangChange} />

      {/* Section selector */}
      <select
        value={section}
        onChange={(e) => setSection(e.target.value as Section)}
        className="min-h-[44px] w-72 sm:w-96 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 active:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 touch-manipulation"
        aria-label="Choose a phrasebook section"
      >
        <option value="custom" className="text-gray-900">
          My List{custom.length > 0 ? ` (${custom.length})` : ""}
        </option>
        <option value="all" className="text-gray-900">
          All sections
        </option>
        {sectionsByGroup.map(({ group, decks: groupDecks }) => (
          <optgroup key={group} label={group} className="text-gray-900">
            {groupDecks.map((deck) => (
              <option key={deck.id} value={deck.id} className="text-gray-900">
                {deck.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      {/* Search — English, pronunciation or the language itself. The visible
          placeholder is kept short: the full wording is the aria-label, and a
          longer placeholder is cut off at 375px. */}
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="English, pronunciation or language"
        aria-label="Search phrases by English, pronunciation or the language itself"
        className="min-h-[44px] w-72 sm:w-96 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/40 transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 touch-manipulation"
      />

      <PlaybackSpeedControl />

      <PronunciationKey lang={lang} items={pack.pronunciationKey} variant="button" />

      <p className="text-white/50 text-sm" aria-live="polite">
        {total} {total === 1 ? "phrase" : "phrases"}
      </p>

      {section === "custom" ? (
        customFilteredCards.length === 0 ? (
          <p className="text-white/50 text-sm text-center max-w-xs">
            {custom.length === 0
              ? "Star cards while studying or browsing to build your list."
              : "No starred phrases match your search."}
          </p>
        ) : (
          <section className="w-full">
            <h2 className="text-xs font-semibold tracking-widest uppercase mb-2 px-1 text-white/60">
              My List
            </h2>
            {!canReorder && q !== null && (
              <p className="text-white/40 text-xs mb-2 px-1">Clear search to reorder.</p>
            )}
            <ul className="rounded-2xl border border-white/20 bg-white/10 shadow-2xl overflow-hidden">
              {canReorder ? (
                <DndContext
                  sensors={sensors}
                  collisionDetection={closestCenter}
                  onDragEnd={handleDragEnd}
                >
                  <SortableContext
                    items={customFilteredCards.map(cardKey)}
                    strategy={verticalListSortingStrategy}
                  >
                    {customFilteredCards.map((card) => (
                      <CustomRow
                        key={cardKey(card)}
                        card={card}
                        script={script}
                        onRemove={() => handleToggleStar(card)}
                      />
                    ))}
                  </SortableContext>
                </DndContext>
              ) : (
                customFilteredCards.map((card) => (
                  <li
                    key={cardKey(card)}
                    className="flex items-center gap-3 border-b border-white/10 px-4 py-3 last:border-b-0"
                  >
                    <PhraseText card={card} script={script} />
                    <CardSpeakButton card={card} script={script} />
                    <StarButton
                      starred
                      onClick={() => handleToggleStar(card)}
                      label={`Remove ${displayText(card, getLanguage(card.lang), script)} from My List`}
                    />
                  </li>
                ))
              )}
            </ul>
          </section>
        )
      ) : (
        visibleSections.map(({ deck, cards }) => (
          <section key={deck.id} className="w-full">
            <h2
              className={`text-xs font-semibold tracking-widest uppercase mb-2 px-1 ${deck.color}`}
            >
              {deck.label}
            </h2>
            <ul className="rounded-2xl border border-white/20 bg-white/10 shadow-2xl overflow-hidden">
              {cards.map((card) => {
                const key = cardKey(card);
                const starred = customKeys.has(key);
                const shown = displayText(card, getLanguage(card.lang), script);
                return (
                  <li
                    key={key}
                    className="flex items-center gap-3 border-b border-white/10 px-4 py-3 last:border-b-0"
                  >
                    <PhraseText card={card} script={script} />
                    <StarButton
                      starred={starred}
                      onClick={() => handleToggleStar(card)}
                      label={
                        starred ? `Remove ${shown} from My List` : `Add ${shown} to My List`
                      }
                    />
                    <CardSpeakButton card={card} script={script} />
                  </li>
                );
              })}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
