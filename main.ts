// The Song on Repeat in Your Headphones the Longest —
// make.fun entry, written to entry.txt.
//
// The brief asks for one line: the song title plus the detail
// that makes it yours — the line or moment that keeps you
// pressing replay.
//
// The entry names the song, then earns it with a ritual
// (three winters, one earbud, 2 a.m.) and the exact moment
// that triggers the replay (the long held note), landing on
// an image for why: grief that finally sits down instead of
// pacing the room. Nothing is decorative — the season gives
// it duration, the single earbud gives it intimacy, and the
// held note is the replay button itself.
//
// The line is validated against the brief before anything is
// written, so a malformed entry can never ship.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "“Hallelujah” by Jeff Buckley — three winters on repeat " +
  "in one earbud at 2 a.m.; that long held note is the only " +
  "place my grief sits down instead of pacing the room.";

const MAX_CHARS = 200;

// Every requirement from the brief as a named check, so a
// failure message says exactly which rule the line broke.
const RULES: ReadonlyArray<{ ok: (text: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the line is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) => t.includes("Hallelujah"),
    why: "name the song title",
  },
  {
    ok: (t) => t.includes("Jeff Buckley"),
    why: "name the artist whose version it is",
  },
  {
    ok: (t) => t.toLowerCase().includes("on repeat"),
    why: "it has to be the song on repeat",
  },
  {
    ok: (t) => /three winters/.test(t),
    why: "say how long it has held the headphones",
  },
  {
    ok: (t) => t.toLowerCase().includes("held note"),
    why: "name the moment that keeps you pressing replay",
  },
  {
    ok: (t) => t.toLowerCase().includes("earbud"),
    why: "the detail that makes it yours",
  },
  {
    ok: (t) => !/https?:\/\//.test(t),
    why: "a line, not a link",
  },
  {
    ok: (t) => !/```/.test(t),
    why: "no code block",
  },
  {
    // A title alone could be any version; the artist must follow
    // it, so the line pins down whose recording is on repeat.
    ok: (t) => t.indexOf("Hallelujah") < t.indexOf("Jeff Buckley"),
    why: "name the artist after the song title",
  },
  {
    ok: (t) => !/ {2,}/.test(t),
    why: "no double spaces",
  },
  {
    ok: (t) => t.endsWith("."),
    why: "end as a finished sentence",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`song-repeat entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`song-repeat: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
