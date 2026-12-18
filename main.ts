// make-fun-meta-contributed-20261218
// Contributed-meta entry: publish the list of bounties this account
// contributed to the daily meta, so the leaderboard can credit them.
//
// How it works:
//   1. Load BOUNTY.json from beside this file (never from the caller's
//      working directory, so the entry runs correctly from anywhere).
//   2. Check that "bounties" is a non-empty list of unique
//      https://make.fun/bounty/ URLs.
//   3. Write the manifest as BOUNTY.json into the output directory:
//      $MAKEFUN_OUTPUT_DIR when set, otherwise /output when that
//      directory exists (the make.fun runner), otherwise ./out beside
//      this file for local runs.
//   4. Print each bounty URL, one per line.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifestPath = fileURLToPath(new URL("./BOUNTY.json", import.meta.url));

let manifest;
try {
  manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
} catch (error) {
  console.error(`Could not read a valid BOUNTY.json beside main.ts: ${error.message}`);
  process.exit(1);
}

const bounties = manifest ? manifest.bounties : undefined;
if (!Array.isArray(bounties) || bounties.length === 0) {
  console.error('BOUNTY.json must contain a non-empty "bounties" array.');
  process.exit(1);
}

const seen = new Set();
for (const url of bounties) {
  if (typeof url !== "string" || !url.startsWith("https://make.fun/bounty/")) {
    console.error(`Not a make.fun bounty URL: ${String(url)}`);
    process.exit(1);
  }
  if (seen.has(url)) {
    console.error(`Duplicate bounty URL: ${url}`);
    process.exit(1);
  }
  seen.add(url);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR
  ? process.env.MAKEFUN_OUTPUT_DIR
  : existsSync("/output")
    ? "/output"
    : join(here, "out");

mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "BOUNTY.json");
writeFileSync(outputPath, JSON.stringify({ bounties }, null, 2) + "\n", "utf8");

for (const url of bounties) {
  console.log(url);
}
console.log(`Wrote ${bounties.length} contributed bounties to ${outputPath}`);
