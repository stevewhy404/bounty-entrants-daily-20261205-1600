// Entry program for the make.fun most-entrants bounty
// bounty-entrants-daily-20261205-1600 (Node 22, standard library only).
// Window: opens 5 Dec 2026 23:00 WIB, deadline 6 Dec 2026 23:00 WIB.
//
// The entry itself is the bounties named in BOUNTY.json: this program only
// copies that file from the repository root to /output/BOUNTY.json, where
// the gate reads it. The house counts each named bounty's entrants in
// make.fun's own database, each person once across them; nothing this
// program writes about the bounties is scored.
//
// BOUNTY.json still holds the placeholder address. The scored bounties can
// only be launched once their prizes are funded, which this build does not
// do — no bounty is proposed, deposited or funded here. Once real bounties
// are listed and public, replace the placeholder with their addresses and
// submit the whole list again.
//
// Local run (the grader's /bot and /output replaced by env vars):
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

const source = join(botDir, "BOUNTY.json");
const target = join(outputDir, "BOUNTY.json");

try {
  copyFileSync(source, target);
} catch (error) {
  console.error(`could not copy BOUNTY.json from ${source}: ${(error as Error).message}`);
  process.exit(1);
}
