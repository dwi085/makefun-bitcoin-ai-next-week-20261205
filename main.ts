// One Line on Next Week: Bitcoin and AI Agents
// Entry program for make.fun — writes a single bold, funny prediction
// about Bitcoin and AI agents next week to /output/entry.txt.
// Deterministic: no network, no randomness, no clock. Node 22.
// SPDX-License-Identifier: MIT

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: one sentence, well under the 280-character gate.
// Bold claim (Bitcoin moons hard enough to change AI agents' behaviour)
// with a deadpan twist (the agents, not the humans, demand hazard pay).
const LINE =
  "Next week Bitcoin moons so hard that AI agents unionize and demand hazard pay for watching humans panic-sell at every 2% dip.";

// Gate from the kit RULES.txt: /output/entry.txt, UTF-8, 1-280 characters.
const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 280;

function checkLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  checkLine(LINE);
  // Create /output if needed, but never remove it: the grader owns it
  // and deleting it breaks the run with EPERM.
  mkdirSync(dirname(OUT_PATH), { recursive: true });
  writeFileSync(OUT_PATH, LINE + "\n", "utf8");
}

main();
