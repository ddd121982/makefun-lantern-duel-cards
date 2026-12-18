// Lantern Duel — card game entry (make.fun, Node 22, stdlib only).
// Candidates considered (lessons check: reverse-intuition mechanism in the
// title plus content numbers, interlocking systems, a PAR target):
// 1. Plain trick-taking with trump — no interlock, rejected.
// 2. Deckbuilder battler — content numbers without a one-line mechanism.
// 3. Lantern Duel: winning with an even card feeds lantern oil, oil adds
//    power to every card, losing spills oil; trump rotates every 3
//    tricks; the five 12s steal life. 60 cards, 5 suits, PAR S <= 9.
// Chosen: #3 — "every card you win lights the next one" is the mechanism,
// and oil / tide clock / wardens / PAR interlock around it.
// This program copies game/ and screenshots/ to /output and writes
// /output/dossier.json for the judge with the vendored make.fun library.
// Local check: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError, type DossierCaps } from "./vendor/makefun-game.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, "dossier.json"), buildDossier(out, caps));
  console.log(`Lantern Duel: game/, screenshots/ and dossier.json written to ${out}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error("main.ts: no dossier.json written: " + err.message);
  process.exitCode = 1;
}
