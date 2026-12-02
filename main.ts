// Placard from 3026 — museum wall card for a 2026 household object.
// Writes exactly one sentence to /output/entry.txt. Deterministic, no
// network, no reads outside this repository.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Television remote control, 2026: a plastic wand bearing forty buttons, of which a household used four, recovered weekly from between the sofa cushions and blamed, invariably, on whoever had left the room last.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
