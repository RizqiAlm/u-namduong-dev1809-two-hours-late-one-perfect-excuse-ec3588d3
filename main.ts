// Punctual in Denver — a two-hours-late excuse text for make.fun.
//
// The bounty: one short text message, under 25 words, that a person
// fires off to their boss after waking up two hours late. The sealed
// gate checks that the program writes UTF-8 text of 1 to 180
// characters to /output/entry.txt; the judge wants the funniest,
// most relatable, most original excuse that still sounds like a
// flustered person really sent it — and explicitly not another
// stock alarm-did-not-go-off line.
//
// So the alarm worked perfectly; the clock lied. An overnight phone
// update quietly moving the timezone is the modern version of the
// excuse everyone half-believes, because it has genuinely happened
// to people, and it lets the sender keep a straight face while
// claiming the one thing no late employee gets to claim: perfect
// punctuality, just in the wrong city. Denver is specific enough
// to picture and far enough to explain exactly two hours. The text
// ends the way real panic texts end — not with more explanation,
// but with proof of motion: leaving now. The apology is one word
// long because the joke is doing the grovelling.
//
// Run with `node main.ts`. The output directory is /output, or
// $MAKEFUN_OUTPUT_DIR when that variable is set (local verification).

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TITLE = 'Punctual in Denver';
const ENTRY_SLUG =
  'u-namduong-dev1809-two-hours-late-one-perfect-excuse-ec3588d3';
const MAX_CHARS = 180;
const MAX_WORDS = 25;

// Tightened after a read-aloud pass: a real panic text contracts
// everything ("I've", not "I have") and drops "itself" — the phone
// updating is damning enough without the extra word slowing it down.
const LINE =
  'Sorry boss, my phone updated overnight to Denver time, ' +
  "so I've been perfectly punctual there for two hours. Leaving now.";

function assertWithinGate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line is ${chars} characters, ` +
        `gate allows 1 to ${MAX_CHARS}`,
    );
  }
  const words = line.trim().split(/\s+/).length;
  if (words > MAX_WORDS) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line is ${words} words, ` +
        `brief allows at most ${MAX_WORDS}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): line is only white space`);
  }
  if (line.includes('\n')) {
    throw new Error(`${ENTRY_TITLE} (${ENTRY_SLUG}): text must be one message`);
  }
  // A panic text never sends padded; reject stray edge white space
  // so the character count the gate sees is the text and nothing else.
  if (line !== line.trim()) {
    throw new Error(
      `${ENTRY_TITLE} (${ENTRY_SLUG}): line has leading or trailing white space`,
    );
  }
}

function main(): void {
  assertWithinGate(LINE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), LINE, 'utf8');
}

main();
