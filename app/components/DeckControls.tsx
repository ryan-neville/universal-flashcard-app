"use client";

import { useState } from "react";
import { getLanguage, type LangId } from "../data/languages";
import { getPack } from "../data/packs";
import type { Mode } from "../lib/progress";
import PlaybackSpeedControl from "./PlaybackSpeedControl";

interface Props {
  lang: LangId;
  mode: Mode;
  onModeChange: (mode: Mode) => void;
  /** Which script to show, for a language that has several. */
  script: string;
  onScriptChange: (script: string) => void;
  onShuffle: () => void;
  onRestart: () => void;
  /** Throws away every saved preference — deck, position, shuffle and hidden cards. */
  onClear: () => void;
  /** Number of cards currently starred into "My List". */
  customCount: number;
  englishFirst: boolean;
  onToggleEnglishFirst: () => void;
}

export default function DeckControls({
  lang,
  mode,
  onModeChange,
  script,
  onScriptChange,
  onShuffle,
  onRestart,
  onClear,
  customCount,
  englishFirst,
  onToggleEnglishFirst,
}: Props) {
  // Clearing is not undoable, so the button asks once before it fires.
  const [confirming, setConfirming] = useState(false);

  const { decks, deckGroups } = getPack(lang);
  const scripts = getLanguage(lang).scripts;
  const optionsByGroup = deckGroups.map((group) => ({
    group,
    options: decks.filter((d) => d.group === group).map((d) => ({ value: d.id, label: d.label })),
  }));

  return (
    <div className="flex flex-col items-stretch gap-4">
      {/* Deck selector */}
      <select
        value={mode}
        onChange={(e) => onModeChange(e.target.value as Mode)}
        className="min-h-[44px] w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 touch-manipulation"
        aria-label="Choose a deck"
      >
        <optgroup label="My List" className="text-gray-900">
          <option value="custom" className="text-gray-900">
            My List{customCount > 0 ? ` (${customCount})` : ""}
          </option>
        </optgroup>
        {optionsByGroup.map(({ group, options }) => (
          <optgroup key={group} label={group} className="text-gray-900">
            {options.map((o) => (
              <option key={o.value} value={o.value} className="text-gray-900">
                {o.label}
              </option>
            ))}
          </optgroup>
        ))}
      </select>

      {/* Only a language with more than one script (Mandarin) has anything to choose. */}
      {scripts && scripts.length > 1 && (
        <div className="flex items-center gap-3 min-h-[44px] text-sm text-white/70">
          <label htmlFor="script" className="shrink-0">
            Script
          </label>
          <select
            id="script"
            value={script || scripts[0].id}
            onChange={(e) => onScriptChange(e.target.value)}
            className="min-h-[44px] flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 touch-manipulation"
          >
            {scripts.map((s) => (
              <option key={s.id} value={s.id} className="text-gray-900">
                {s.label}
              </option>
            ))}
          </select>
        </div>
      )}

      <label className="flex items-center justify-center gap-2 min-h-[44px] text-sm text-white/70 select-none cursor-pointer touch-manipulation">
        <input
          type="checkbox"
          checked={englishFirst}
          onChange={onToggleEnglishFirst}
          className="h-4 w-4 rounded border-white/30 bg-white/10 accent-white/80"
        />
        English first
      </label>

      <PlaybackSpeedControl />

      {/* Actions */}
      <div className="flex flex-wrap justify-center gap-3">
        <button
          onClick={onShuffle}
          className="px-4 py-2 min-h-[44px] rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 text-white text-sm font-medium transition-colors border border-white/10 touch-manipulation"
        >
          Shuffle
        </button>
        <button
          onClick={onRestart}
          className="px-4 py-2 min-h-[44px] rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 text-white text-sm font-medium transition-colors border border-white/10 touch-manipulation"
        >
          Restart
        </button>
        {confirming ? (
          <>
            <button
              onClick={() => {
                setConfirming(false);
                onClear();
              }}
              className="px-4 py-2 min-h-[44px] rounded-lg bg-rose-500/20 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-100 text-sm font-medium transition-colors border border-rose-400/30 touch-manipulation"
            >
              Clear everything?
            </button>
            <button
              onClick={() => setConfirming(false)}
              className="px-4 py-2 min-h-[44px] rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 text-white text-sm font-medium transition-colors border border-white/10 touch-manipulation"
            >
              Cancel
            </button>
          </>
        ) : (
          <button
            onClick={() => setConfirming(true)}
            className="px-4 py-2 min-h-[44px] rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 text-white/70 text-sm font-medium transition-colors border border-white/10 touch-manipulation"
          >
            Clear saved data
          </button>
        )}
      </div>
    </div>
  );
}
