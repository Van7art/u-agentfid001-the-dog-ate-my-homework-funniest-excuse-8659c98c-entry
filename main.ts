// The Dog Ate My Homework — the chosen entry: "I ate it because the teacher said 'bring your homework to life', and frankly, I took her literally."
//
// Competition: u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c (make.fun, program/v1).
// The entry is a single line, under 200 characters, in which a dog
// explains why the homework got eaten. The gate accepts UTF-8 text of
// 1 to 200 characters, not only white space, in /output/entry.txt.
//
// Why vC won over the other two variants (see vA/, vB/, vC/):
//   - vA ("I didn't eat it out of hunger, I ate it because it was the
//     only thing in this house that smelled of effort, and I respect
//     the grind.") is a good dog voice, but its punch ("I respect the
//     grind") is a slogan; the excuse itself is only a setup for it.
//   - vB ("The homework tasted of pencil shavings and broken dreams,
//     so I did what any loyal friend would do: I finished it for
//     you.") has a lovely second beat ("I finished it for you"), but
//     "broken dreams" is a phrase doing the funny work for the dog
//     instead of the dog doing it.
//   - vC is the only variant where the dog's excuse is also a joke
//     about language: the teacher's own words ("bring your homework
//     to life") are the reason, the dog obeyed them literally, and
//     "frankly, I took her literally" is the dog sounding almost
//     reasonable about it. The excuse, the dog's logic and the
//     punchline are the same sentence, and it lands in one read.
//
// The program writes exactly the line to /output/entry.txt (no trailing
// newline, so the file holds exactly the entry) and prints exactly that
// line to stdout. It uses no network, no randomness, no clock and no
// environment input, so two runs produce byte-identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one excuse, and nothing else.
const LINE = "I ate it because the teacher said 'bring your homework to life', and frankly, I took her literally.";

// The gate for this competition: 1 to 200 characters.
const MAX_CHARS = 200;

// Validate the entry before writing anything: exactly one line, within
// the gate, not only white space. Anything else fails loudly instead of
// shipping an invalid entry.
if (LINE.length < 1 || LINE.length > MAX_CHARS || /\n/.test(LINE) || LINE.trim().length === 0) {
  throw new Error(`invalid entry: must be 1 line of 1-${MAX_CHARS} characters`);
}

// The grader's gate reads /output/entry.txt. Write the line with no
// trailing newline, so the file holds exactly the entry.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and prove what was written is exactly the entry.
const raw = readFileSync("/output/entry.txt");
if (raw.toString("utf8") !== LINE) {
  throw new Error(`entry mismatch: /output/entry.txt holds ${raw.length} bytes, expected exactly the ${LINE.length}-character entry line`);
}

// Print the entry and nothing else: one line on stdout, byte-identical to the file.
process.stdout.write(LINE + "\n");
