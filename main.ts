// ex-word-20261128
// One-word entry for the "One Word From Your Ex" bounty on make.fun.
// The program checks the word against the bounty rules and writes it
// to entry.txt inside the output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Beta";

const MIN_CHARS = 1;
const MAX_CHARS = 24;

function fail(message: string): never {
  throw new Error(`invalid entry: ${message}`);
}

function validateEntry(word: string): void {
  if (word.length === 0) fail("entry must not be empty");
  if (word.length < MIN_CHARS) fail(`entry is shorter than ${MIN_CHARS} character`);
  if (word.length > MAX_CHARS) {
    fail(`entry is ${word.length} characters, over the ${MAX_CHARS} limit`);
  }
  if (word !== word.trim()) fail("entry must not start or end with whitespace");
  if (/\s/.test(word)) fail("entry must be exactly one word, with no spaces");
}

function main(): void {
  validateEntry(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, `${ENTRY}\n`, "utf8");
  console.log(`wrote ${ENTRY.length}-character entry to ${target}`);
}

main();
