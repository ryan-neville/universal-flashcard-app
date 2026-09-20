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
  "es-es": () =>
    Promise.all([import("./es-es.ts"), import("../audio/es-es.ts")]).then(([p, a]) => ({
      data: p.esEs,
      clips: a.audioClips,
    })),
  de: () =>
    Promise.all([import("./de.ts"), import("../audio/de.ts")]).then(([p, a]) => ({
      data: p.de,
      clips: a.audioClips,
    })),
  nl: () =>
    Promise.all([import("./nl.ts"), import("../audio/nl.ts")]).then(([p, a]) => ({
      data: p.nl,
      clips: a.audioClips,
    })),
  el: () =>
    Promise.all([import("./el.ts"), import("../audio/el.ts")]).then(([p, a]) => ({
      data: p.el,
      clips: a.audioClips,
    })),
  pl: () =>
    Promise.all([import("./pl.ts"), import("../audio/pl.ts")]).then(([p, a]) => ({
      data: p.pl,
      clips: a.audioClips,
    })),
  ru: () =>
    Promise.all([import("./ru.ts"), import("../audio/ru.ts")]).then(([p, a]) => ({
      data: p.ru,
      clips: a.audioClips,
    })),
  sv: () =>
    Promise.all([import("./sv.ts"), import("../audio/sv.ts")]).then(([p, a]) => ({
      data: p.sv,
      clips: a.audioClips,
    })),
  no: () =>
    Promise.all([import("./no.ts"), import("../audio/no.ts")]).then(([p, a]) => ({
      data: p.no,
      clips: a.audioClips,
    })),
  da: () =>
    Promise.all([import("./da.ts"), import("../audio/da.ts")]).then(([p, a]) => ({
      data: p.da,
      clips: a.audioClips,
    })),
  fi: () =>
    Promise.all([import("./fi.ts"), import("../audio/fi.ts")]).then(([p, a]) => ({
      data: p.fi,
      clips: a.audioClips,
    })),
  tr: () =>
    Promise.all([import("./tr.ts"), import("../audio/tr.ts")]).then(([p, a]) => ({
      data: p.tr,
      clips: a.audioClips,
    })),
  uk: () =>
    Promise.all([import("./uk.ts"), import("../audio/uk.ts")]).then(([p, a]) => ({
      data: p.uk,
      clips: a.audioClips,
    })),
  cs: () =>
    Promise.all([import("./cs.ts"), import("../audio/cs.ts")]).then(([p, a]) => ({
      data: p.cs,
      clips: a.audioClips,
    })),
  hu: () =>
    Promise.all([import("./hu.ts"), import("../audio/hu.ts")]).then(([p, a]) => ({
      data: p.hu,
      clips: a.audioClips,
    })),
  ro: () =>
    Promise.all([import("./ro.ts"), import("../audio/ro.ts")]).then(([p, a]) => ({
      data: p.ro,
      clips: a.audioClips,
    })),
  hr: () =>
    Promise.all([import("./hr.ts"), import("../audio/hr.ts")]).then(([p, a]) => ({
      data: p.hr,
      clips: a.audioClips,
    })),
  "pt-pt": () =>
    Promise.all([import("./pt-pt.ts"), import("../audio/pt-pt.ts")]).then(([p, a]) => ({
      data: p.ptPt,
      clips: a.audioClips,
    })),
  ca: () =>
    Promise.all([import("./ca.ts"), import("../audio/ca.ts")]).then(([p, a]) => ({
      data: p.ca,
      clips: a.audioClips,
    })),
  bg: () =>
    Promise.all([import("./bg.ts"), import("../audio/bg.ts")]).then(([p, a]) => ({
      data: p.bg,
      clips: a.audioClips,
    })),
  sr: () =>
    Promise.all([import("./sr.ts"), import("../audio/sr.ts")]).then(([p, a]) => ({
      data: p.sr,
      clips: a.audioClips,
    })),
  sk: () =>
    Promise.all([import("./sk.ts"), import("../audio/sk.ts")]).then(([p, a]) => ({
      data: p.sk,
      clips: a.audioClips,
    })),
  sl: () =>
    Promise.all([import("./sl.ts"), import("../audio/sl.ts")]).then(([p, a]) => ({
      data: p.sl,
      clips: a.audioClips,
    })),
  lt: () =>
    Promise.all([import("./lt.ts"), import("../audio/lt.ts")]).then(([p, a]) => ({
      data: p.lt,
      clips: a.audioClips,
    })),
  lv: () =>
    Promise.all([import("./lv.ts"), import("../audio/lv.ts")]).then(([p, a]) => ({
      data: p.lv,
      clips: a.audioClips,
    })),
  et: () =>
    Promise.all([import("./et.ts"), import("../audio/et.ts")]).then(([p, a]) => ({
      data: p.et,
      clips: a.audioClips,
    })),
  is: () =>
    Promise.all([import("./is.ts"), import("../audio/is.ts")]).then(([p, a]) => ({
      data: p.is,
      clips: a.audioClips,
    })),
  ga: () =>
    Promise.all([import("./ga.ts"), import("../audio/ga.ts")]).then(([p, a]) => ({
      data: p.ga,
      clips: a.audioClips,
    })),
};
