// Name the Final Boss — entrypoint.
// Writes the winning boss name, and nothing else, to /output/entry.txt.
// Gate: UTF-8 text, 1-60 chars, not whitespace-only, single line.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const BOSS_NAME = "Throne of Silence";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", BOSS_NAME, "utf8");

// Read-back verification: the file must hold exactly the name, one line,
// within the 1-60 char gate, before the run is considered complete.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== BOSS_NAME || written.length < 1 || written.length > 60 || written.includes("\n")) {
  throw new Error("entry.txt failed read-back verification");
}
