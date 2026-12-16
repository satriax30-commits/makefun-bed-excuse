// make.fun — The Funniest One-Line Excuse Your Bed Gave for Not Letting You Get Up
// Writes one funny line, in the bed's own voice, to /output/entry.txt.
// Node 22 stdlib only. Deterministic: a fixed constant, no clock, no randomness.
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// Lane: polite paralysis (excuse family, 15 Des 2026) — the bed submits to an
// absurd authority instead of resisting. 4-beat escalation chain ending in a
// total reframe (the bed as jailer, Monday as the prosecutor), twist in the
// final clause. First-person as the bed (Pola 84) without ever naming it.
// One sharp concrete detail per beat: warm blankets, pillow, gravity, Monday.
const ENTRY =
  "I tried to let you go, I really did — then the blankets staged a sit-in, the pillow took your phone hostage, and gravity filed the appeal, so I'm afraid you're staying until Monday withdraws its charges.";

function outPath(): string {
  const arg = process.argv[2];
  if (!arg) return "/output/entry.txt";
  return arg.endsWith(".txt") ? arg : resolve(arg, "entry.txt");
}

function main(): void {
  const entry = ENTRY;
  // Self-check gate: 1–280 characters, one line, UTF-8, non-blank.
  const chars = [...entry].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry length ${chars} chars, must be 1-280`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be one line");
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be blank");
  }
  // Pola 84: first-person as the thing, never naming the thing.
  for (const banned of ["bed", "mattress", "kasur"]) {
    if (entry.toLowerCase().includes(banned)) {
      throw new Error(`entry must not name the object (${banned})`);
    }
  }
  const path = outPath();
  mkdirSync(dirname(path), { recursive: true });
  // No trailing newline: exactly one line, exact bytes.
  writeFileSync(path, entry, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== entry) {
    throw new Error("read-back mismatch");
  }
  console.log(
    `wrote ${path} (${chars} chars, ${Buffer.byteLength(entry, "utf8")} bytes)`,
  );
}

main();
