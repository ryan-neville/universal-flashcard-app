"use client";

import type { LangId } from "../data/languages";
import { usePack } from "../lib/usePack";
import type { Mode } from "../lib/progress";

interface Props {
  lang: LangId;
  mode: Mode;
  onChange: (mode: Mode) => void;
  /** Number of cards currently starred into "My List". */
  customCount: number;
}

/**
 * The deck picker, in the flashcard menu. A native `<select>` so phones get the
 * platform's own picker.
 */
export default function DeckSelector({ lang, mode, onChange, customCount }: Props) {
  // The language's decks arrive with its pack. Until then only My List is known.
  const { pack } = usePack(lang);
  const optionsByGroup = pack
    ? pack.deckGroups.map((group) => ({
        group,
        options: pack.decks.filter((d) => d.group === group).map((d) => ({ value: d.id, label: d.label })),
      }))
    : [];

  return (
    <select
      value={pack ? mode : ""}
      onChange={(e) => onChange(e.target.value as Mode)}
      className="min-h-[44px] w-full rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/20 active:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/40 touch-manipulation"
      aria-label="Choose a deck"
    >
      {!pack && (
        <option value="" disabled className="text-gray-900">
          Loading…
        </option>
      )}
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
  );
}
