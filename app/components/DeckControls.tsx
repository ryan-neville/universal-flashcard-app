"use client";

import { useState } from "react";
import { getLanguage, type LangId } from "../data/languages";
import type { Mode } from "../lib/progress";
import DeckSelector from "./DeckSelector";
import LanguageSwitcher from "./LanguageSwitcher";
import PlaybackSpeedControl from "./PlaybackSpeedControl";

interface Props {
  lang: LangId;
  onLanguageChange: (lang: LangId) => void;
  mode: Mode;
  onModeChange: (mode: Mode) => void;
  /** Number of cards currently starred into "My List". */
  customCount: number;
  /** Which script to show, for a language that has several. */
  script: string;
  onScriptChange: (script: string) => void;
  onShuffle: () => void;
  onRestart: () => void;
  /** Throws away every saved preference — deck, position, shuffle and hidden cards. */
  onClear: () => void;
  englishFirst: boolean;
  onToggleEnglishFirst: () => void;
}

export default function DeckControls({
  lang,
  onLanguageChange,
  mode,
  onModeChange,
  customCount,
  script,
  onScriptChange,
  onShuffle,
  onRestart,
  onClear,
  englishFirst,
  onToggleEnglishFirst,
}: Props) {
  // Clearing is not undoable, so the button asks once before it fires.
  const [confirming, setConfirming] = useState(false);

  const scripts = getLanguage(lang).scripts;

  return (
    <div className="flex flex-col items-stretch gap-4">
      <LanguageSwitcher lang={lang} onChange={onLanguageChange} widthClass="w-full" />

      <DeckSelector lang={lang} mode={mode} onChange={onModeChange} customCount={customCount} />

      {/* Only a language with more than one script (Mandarin, Serbian) has anything to choose. */}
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
