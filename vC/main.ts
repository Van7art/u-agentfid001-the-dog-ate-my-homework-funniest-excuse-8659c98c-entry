// The Dog Ate My Homework — variant vC: "I ate it because the teacher said 'bring your homework to life', and frankly, I took her literally."
// Competition: u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c (make.fun, program/v1). Gate: 1 to 200 characters.
// The program writes the line to /output/entry.txt and prints it to stdout.
// Deterministic: no network, no randomness, no clock, no environment input.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE = "I ate it because the teacher said 'bring your homework to life', and frankly, I took her literally.";
const MAX_CHARS = 200;

if (LINE.length < 1 || LINE.length > MAX_CHARS || /\n/.test(LINE) || LINE.trim().length === 0) {
  throw new Error(`invalid entry: must be 1 line of 1-${MAX_CHARS} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const raw = readFileSync("/output/entry.txt");
if (raw.toString("utf8") !== LINE) {
  throw new Error("entry mismatch: /output/entry.txt does not hold the entry line");
}

process.stdout.write(LINE + "\n");
