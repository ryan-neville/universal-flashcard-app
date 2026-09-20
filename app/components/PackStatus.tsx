"use client";

import { getLanguage, languageName, type LangId } from "../data/languages";

interface Props {
  lang: LangId;
  /** The language's pack failed to load. */
  failed: boolean;
}

/**
 * Stands in for a language's cards while its pack is fetched — a language loads
 * the first time it is opened — or says why it did not arrive.
 *
 * A failed load can only be redone by reloading the page: the bundler keeps a
 * failed chunk's rejection for the life of the page, so asking again in place
 * never reaches the network. The reload lands back here, on the same language and
 * deck, since both are in the URL and in storage.
 */
export default function PackStatus({ lang, failed }: Props) {
  const name = languageName(getLanguage(lang));

  if (failed) {
    return (
      <div role="alert" className="flex flex-col items-center gap-3 text-center max-w-xs">
        <p className="text-white/60 text-sm">
          Couldn&apos;t load {name}. Check your connection, then reload the page. Any language you
          have already opened still works.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="px-4 py-2 min-h-[44px] rounded-lg bg-white/10 hover:bg-white/20 active:bg-white/30 text-white text-sm font-medium transition-colors border border-white/10 touch-manipulation"
        >
          Reload page
        </button>
      </div>
    );
  }

  return (
    <p role="status" className="text-white/60 text-sm">
      Loading {name}…
    </p>
  );
}
