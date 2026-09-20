"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getLanguage, type LangId } from "../data/languages";
import type { PronunciationKeyItem } from "../data/packs/types";

interface Props {
  lang: LangId;
  /** The language pack's key: the symbols worth explaining, and what each means. */
  items: readonly PronunciationKeyItem[];
  /** "icon" is the small "?" beside a pronunciation line; "button" is a labelled one. */
  variant?: "icon" | "button";
}

/**
 * A pack's pronunciation key — the handful of non-obvious symbols in its
 * respelling ("kh = Scottish loch") — behind a "?" button. The panel is
 * portalled to <body>: the button sits on a 3D-transformed card face, and a
 * `position: fixed` element inside a transformed ancestor is positioned against
 * that ancestor, not the viewport.
 *
 * React synthetic events bubble through a portal to the component tree's
 * ancestors, so the overlay stops click and touch events itself — otherwise
 * tapping it would flip the card underneath.
 */
export default function PronunciationKey({ lang, items, variant = "icon" }: Props) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    panelRef.current?.focus();
    const trigger = triggerRef.current;
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      trigger?.focus();
    };
  }, [open]);

  const language = getLanguage(lang);
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`Pronunciation key for ${language.name}`}
        title="Pronunciation key"
        className={
          variant === "icon"
            ? "shrink-0 grid place-items-center h-11 w-11 min-h-[44px] min-w-[44px] -my-2 rounded-full text-sm font-semibold text-white/60 hover:text-white hover:bg-white/10 active:bg-white/20 transition-colors touch-manipulation focus:outline-none focus:ring-2 focus:ring-white/40"
            : "inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 text-white text-sm font-medium transition-colors border border-white/10 touch-manipulation"
        }
      >
        {variant === "icon" ? (
          <span aria-hidden="true">?</span>
        ) : (
          <>
            <span aria-hidden="true">?</span> Pronunciation key
          </>
        )}
      </button>

      {open &&
        createPortal(
          <div
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm"
            onClick={(e) => {
              stop(e);
              setOpen(false);
            }}
            onTouchStart={stop}
            onTouchEnd={stop}
          >
            <div
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={`${language.name} pronunciation key`}
              tabIndex={-1}
              onClick={stop}
              className="w-full sm:w-96 sm:mx-4 max-h-[85vh] sm:max-h-[80vh] overflow-y-auto overflow-x-hidden rounded-t-3xl sm:rounded-3xl border border-white/20 bg-slate-900 shadow-2xl flex flex-col gap-4 p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] focus:outline-none"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">{language.name} pronunciation</h2>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close pronunciation key"
                  className="flex items-center justify-center h-11 w-11 rounded-lg text-white/60 hover:text-white hover:bg-white/10 active:bg-white/20 transition-colors touch-manipulation"
                >
                  ✕
                </button>
              </div>
              <dl className="flex flex-col gap-3 text-sm">
                {items.map((item) => (
                  <div key={item.symbol} className="flex flex-col gap-0.5">
                    <dt className="font-semibold text-white">{item.symbol}</dt>
                    <dd className="text-white/70">{item.meaning}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
