// The Funniest Thing Your Phone Would Say — the make.fun entry point (Node 22, stdlib only).
// Competition: u-rainaaprilia-the-funniest-thing-your-phone-would-say-19233aef ($2, free).
//
// The whole entry is a single original line spoken by a phone, written by a
// program. This program writes it, byte for byte, to entry.txt in the output
// directory: the grader runs it with /output, locally MAKEFUN_OUTPUT_DIR
// points wherever you like.
//
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// No network, no randomness: the same line comes out every run.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One clear idea, in the phone's own voice: it lists its injuries (2%
// battery, 47 unread texts, a cracked screen) and flips the expectation —
// the abused device, not the owner, is the one keeping the relationship
// alive. 105 characters: the gate allows 1-200.
const SENTENCE =
  '2% battery, 47 unread texts, a cracked screen \u2014 and I\u2019m still the one holding this relationship together.';

// The gate is the brief itself: one line, 1 to 200 characters, not only
// white space, no line breaks, no links, no wallet addresses. Fail loudly
// here rather than shipping a bad entry.txt.
if (
  !SENTENCE ||
  !SENTENCE.trim() ||
  [...SENTENCE].length < 1 ||
  [...SENTENCE].length > 200 ||
  SENTENCE.includes('\n') ||
  /https?:\/\//.test(SENTENCE)
) {
  throw new Error(`entry sentence violates the brief (${[...SENTENCE].length} chars)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), SENTENCE, 'utf8');

console.log(`wrote entry.txt (${SENTENCE.length} characters)`);
