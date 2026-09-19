// The Phrasebook section a user last browsed, remembered per language: a section
// that exists in one language's pack (Mandarin's Characters) need not exist in
// another's, and each language should reopen where it was left.

const keyFor = (lang: string): string => `flashcards:phrasebook-section:${lang}`;

export function saveSection(lang: string, section: string): void {
  try {
    localStorage.setItem(keyFor(lang), section);
  } catch {
    // Storage full or blocked: the section just won't survive the refresh.
  }
}

/** Last section the user browsed in `lang`, used to fill in a bare `/phrasebook` URL. */
export function getSection(lang: string): string | null {
  try {
    return localStorage.getItem(keyFor(lang));
  } catch {
    return null;
  }
}

/** The server has no storage to read, so a bare URL resolves to "all" until hydration. */
export function getServerSection(): string | null {
  return null;
}

/** Nothing outside this module's own `saveSection` calls ever changes the
 * value, and those calls happen in the same component that reads it, so no
 * live-update notification is needed — this only exists to satisfy
 * `useSyncExternalStore`'s contract. */
export function subscribeSection(): () => void {
  return () => {};
}
