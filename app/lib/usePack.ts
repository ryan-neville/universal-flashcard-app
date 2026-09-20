"use client";

import { useEffect, useSyncExternalStore } from "react";
import type { LangId } from "../data/languages";
import { hasPackFailed, loadPack, peekPack, subscribePacks, type Pack } from "../data/packs";
import { reconcileProgress, useActiveProgress } from "./progress";

export interface PackState {
  /** The language's pack, or null until it has loaded. */
  pack: Pack | null;
  /** Loading it failed (offline, say), and will keep failing until the page is reloaded. */
  failed: boolean;
}

/**
 * A language's pack, fetched the first time it is asked for and kept for the
 * rest of the visit. The pack is null while it loads, so whatever renders cards
 * shows a loading state instead. Several components may ask for the same
 * language; they share the one fetch.
 */
export function usePack(lang: LangId): PackState {
  const pack = useSyncExternalStore(
    subscribePacks,
    () => peekPack(lang) ?? null,
    () => null,
  );
  const failed = useSyncExternalStore(
    subscribePacks,
    () => hasPackFailed(lang),
    () => false,
  );

  useEffect(() => {
    // A failure is recorded by the loader and read back above, so the rejection
    // itself has nothing left to do here.
    loadPack(lang).catch(() => {});
  }, [lang]);

  return { pack, failed };
}

/**
 * Checks the active language's saved deck, hidden cards and My List against its
 * pack once the pack is here (and again if an import replaces them). Storage is
 * validated only for shape when it is read, because the pack it would be checked
 * against may not have loaded yet — see `reconcileProgress`.
 */
export function useReconcileProgress(pack: Pack | null): void {
  const progress = useActiveProgress();
  useEffect(() => {
    if (pack && pack.lang === progress.lang) reconcileProgress(pack);
  }, [pack, progress]);
}
