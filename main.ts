// The 2027 Chaos Forecast Open — one-line forecast of the 2027 economic crisis.
// Writes exactly one line (125 chars, no trailing newline) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By June 2027, the queue at the food bank stretches past the shuttered bank, and the teller who worked there is third in line.";

// The gate allows 1–140 characters; refuse to write anything invalid.
if (LINE.length < 1 || LINE.length > 140 || !LINE.trim()) {
  throw new Error(`Forecast line is ${LINE.length} chars, outside the 1–140 gate.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
