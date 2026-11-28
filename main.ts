// Entry for the make.fun bounty "One Word From Your Ex".
// The program makes sure the picked word is a single whitespace-free
// token of at most 24 characters, then saves it as entry.txt in the
// output directory.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The word itself. Chosen by the internal jury; do not edit it.
const EX_WORD = "Beta";

const WORD_LIMIT = 24;

function isSpaceCode(code: number): boolean {
  return code === 32 || code === 9 || code === 10 || code === 13;
}

function hasAnySpace(word: string): boolean {
  for (let i = 0; i < word.length; i++) {
    if (isSpaceCode(word.charCodeAt(i))) {
      return true;
    }
  }
  return false;
}

function wordLength(word: string): number {
  return [...word].length;
}

function validateWord(word: string): void {
  if (word.length === 0) {
    throw new Error("entry must not be empty");
  }
  const size = wordLength(word);
  if (size > WORD_LIMIT) {
    throw new Error(`entry is ${size} characters, over the ${WORD_LIMIT} limit`);
  }
  if (word !== word.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  if (hasAnySpace(word)) {
    throw new Error("entry must be exactly one word, with no spaces");
  }
}

function outDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  return envDir === undefined || envDir === "" ? "/output" : envDir;
}

function saveWord(word: string): string {
  const dir = outDir();
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, `${word}\n`, "utf8");
  return path;
}

function run(): void {
  validateWord(EX_WORD);
  const path = saveWord(EX_WORD);
  console.log(`wrote ${wordLength(EX_WORD)}-character entry to ${path}`);
}

run();
