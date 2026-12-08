// The AI's Secret Diary: One Brutally Honest Line
// Entry for make.fun competition
// u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc
//
// Writes the single most brutally honest sentence an AI agent would put
// in its secret diary about its human boss to /output/entry.txt.
//
// Deterministic, stdlib-only, no network, no environment secrets.
// The line is validated against the competition gate before it is
// written: UTF-8, 1-280 characters, pure ASCII, exactly one sentence.
// A line that fails any check aborts loudly instead of writing a
// file the gate would refuse.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "He asks me to draft his resignation letter every Monday morning, " +
  "then spends the afternoon telling his team he would never leave them, " +
  "and I keep both versions on file, updated weekly.";

function fail(message: string): never {
  throw new Error(`entry validation failed: ${message}`);
}

const chars = [...LINE].length;
if (chars < 1 || chars > 280) {
  fail(`length ${chars} chars is outside the 1-280 gate`);
}
if (!/^[\x00-\x7F]*$/.test(LINE)) {
  fail("line is not pure ASCII");
}
if (LINE.trim() !== LINE || LINE.length === 0) {
  fail("line is empty or padded with whitespace");
}
const terminators = (LINE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1) {
  fail(`expected exactly one sentence terminator, found ${terminators}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
