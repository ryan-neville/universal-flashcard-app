// How each language is fetched. Every entry is a dynamic `import()`, so the
// bundler emits one chunk per language holding its pack and its clip manifest, and
// nothing is downloaded until `loadPack` (./index.ts) asks for that language.
//
// The specifiers must be literal strings — a bundler cannot split on a computed
// path — which is why this is a table rather than a template.
//
// Adding a language: one entry here, next to its registry entry and pack file.
// `Record<LangId, ...>` makes forgetting it a compile error.

import type { ClipManifest } from "../audio/index.ts";
import type { LangId } from "../languages.ts";
import type { PackData } from "./types.ts";

/** Everything a language ships: its translations and the clips that pronounce them. */
export interface LanguageSource {
  data: PackData;
  clips: ClipManifest;
}

export const packLoaders: Record<LangId, () => Promise<LanguageSource>> = {
  fr: () =>
    Promise.all([import("./fr.ts"), import("../audio/fr.ts")]).then(([p, a]) => ({
      data: p.fr,
      clips: a.audioClips,
    })),
  "fr-ca": () =>
    Promise.all([import("./fr-ca.ts"), import("../audio/fr-ca.ts")]).then(([p, a]) => ({
      data: p.frCa,
      clips: a.audioClips,
    })),
  es: () =>
    Promise.all([import("./es.ts"), import("../audio/es.ts")]).then(([p, a]) => ({
      data: p.es,
      clips: a.audioClips,
    })),
  it: () =>
    Promise.all([import("./it.ts"), import("../audio/it.ts")]).then(([p, a]) => ({
      data: p.it,
      clips: a.audioClips,
    })),
  ar: () =>
    Promise.all([import("./ar.ts"), import("../audio/ar.ts")]).then(([p, a]) => ({
      data: p.ar,
      clips: a.audioClips,
    })),
  pt: () =>
    Promise.all([import("./pt.ts"), import("../audio/pt.ts")]).then(([p, a]) => ({
      data: p.pt,
      clips: a.audioClips,
    })),
  zh: () =>
    Promise.all([import("./zh.ts"), import("../audio/zh.ts")]).then(([p, a]) => ({
      data: p.zh,
      clips: a.audioClips,
    })),
  ja: () =>
    Promise.all([import("./ja.ts"), import("../audio/ja.ts")]).then(([p, a]) => ({
      data: p.ja,
      clips: a.audioClips,
    })),
};
