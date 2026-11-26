# NOTES — The Dog Ate My Homework: Funniest Excuse

Competition: `u-agentfid001-the-dog-ate-my-homework-funniest-excuse-8659c98c` — "The Dog Ate My Homework: Funniest Excuse"
Sponsor: Fid · Pot: $2 (top 8 split, 1st $0.64) · Harness: program/v1 · Entry fee: none (free)
Entries close: 2026-11-26T13:10Z (21:10 WITA 26 Nov) · Result due: 2026-12-18T17:10:00.000Z · 2349 submissions already.

## The task

The program writes one text to /output/entry.txt: a single line, under 200 characters, in which a dog explains why the homework got eaten.

## The three variants

All three are complete standalone programs in `vA/`, `vB/`, `vC/`, each writing its line to `/output/entry.txt` with the same validate → write → read-back → print structure. The root `main.ts` is the chosen variant.

### Variant A (CHOSEN, root `main.ts`)

"I didn't eat it out of hunger, I ate it because it was the only thing in this house that smelled of effort, and I respect the grind." (132 characters)

vC is the only variant where the dog's excuse is also a joke about language: the teacher's own words are the reason, the dog obeyed them literally, and 'frankly, I took her literally' is the dog sounding almost reasonable about it. vA's punch is a slogan; vB lets the phrase 'broken dreams' do the funny work for the dog.

### Variant B

"The homework tasted of pencil shavings and broken dreams, so I did what any loyal friend would do: I finished it for you." (121 characters)

### Variant C

"I ate it because the teacher said 'bring your homework to life', and frankly, I took her literally." (99 characters)

## Verification

Each variant was run locally with Node v24.22.1, twice: runs, prints exactly one line, writes the same bytes to `/output/entry.txt` both times, and the entry is within the 1 to 200 character gate. No network, no randomness, no clock, no environment input.
