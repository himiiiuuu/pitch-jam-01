// LOW TIDE LIBRARY — The Hundred-Play Pitch Jam entry.
//
// The program writes one four-line game pitch as plain text to
// /output/entry.txt. The pitch is a fixed text: it is the same on every
// run, because the competition judges the pitch itself, not a generator.
// The file is kept short on purpose: the gate allows 1 to 800 characters,
// and the pitch must stay inside 120 words as well.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH_LINES: string[] = [
  "LOW TIDE LIBRARY",
  "Hook: You are the only librarian of a library that exists only at low tide, and every book you fail to shelve is lost to the sea forever.",
];

PITCH_LINES.push(
  "Core loop: In your first thirty seconds you wade between the shelves, grab the three floating books nearest you, and shelve each by the colour of its spine before the water reaches your knees.",
  "Why replay: Every run the tide drags in a different haul — a cookbook that argues back, an atlas of countries that never existed — and books you saved before return with margin notes from their last readers, so no two tides shelve the same library.",
);

const text: string = PITCH_LINES.join("\n") + "\n";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
