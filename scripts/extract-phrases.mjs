// Lists every distinct string in each language's pack, so the audio generator and
// the app agree on exactly what needs a clip. Imports the real registry and packs
// rather than re-parsing them, so adding a card can never silently miss audio.
//
// Writes one file per language, scripts/phrases/<lang>.json:
//
//   { lang, voice, rate, phrases: [{ text, pronunciation, speak?, alts? }] }
//
// `voice` and `rate` come from the language registry, the single source of truth
// for who speaks each language. `speak` is set only where the voice should say
// something other than `text` (a Zhuyin symbol is spoken as an example
// syllable); `alts` lists the same card's text in other scripts (Traditional),
// which share the one clip.
//
//   node scripts/extract-phrases.mjs              # every language
//   node scripts/extract-phrases.mjs --lang fr    # one, repeatable
//
// Requires Node 22.6+ (TypeScript type stripping).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { languages } from "../app/data/languages.ts";
import { loadPack } from "../app/data/packs/index.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "scripts", "phrases");

const wanted = [];
const args = process.argv.slice(2);
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--lang" && args[i + 1]) wanted.push(args[++i]);
}
for (const id of wanted) {
  if (!languages.some((l) => l.id === id)) {
    console.error(`unknown language "${id}" (registered: ${languages.map((l) => l.id).join(", ")})`);
    process.exit(1);
  }
}

mkdirSync(outDir, { recursive: true });

for (const language of languages) {
  if (wanted.length > 0 && !wanted.includes(language.id)) continue;

  // One entry per distinct text: two cards that read the same share a clip.
  const byText = new Map();
  for (const card of (await loadPack(language.id)).cards) {
    const existing = byText.get(card.text);
    if (existing) continue;
    const phrase = { text: card.text, pronunciation: card.pronunciation };
    if (card.speak && card.speak !== card.text) phrase.speak = card.speak;
    const alts = Object.values(card.textAlt ?? {}).filter((t) => t !== card.text);
    if (alts.length > 0) phrase.alts = [...new Set(alts)];
    byText.set(card.text, phrase);
  }

  const file = {
    lang: language.id,
    voice: language.tts.voice,
    rate: language.tts.rate,
    phrases: [...byText.values()],
  };
  writeFileSync(join(outDir, `${language.id}.json`), JSON.stringify(file, null, 2) + "\n");
  console.log(`${language.id}: ${file.phrases.length} phrases -> scripts/phrases/${language.id}.json`);
}
