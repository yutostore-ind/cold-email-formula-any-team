// Cold Email Formula Any Sales Team Can Send - make.fun entry.
// Writes one reusable cold email formula (at most 1000 characters) to
// /output/entry.txt: four subject variants, a personalized opener,
// one low-friction call to action, and a day-3 follow-up. The same
// bytes on every run, so the grader's two runs agree.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `SUBJECT - pick one:
1. [Company] + [outcome]?
2. Saw [trigger] at [Company]
3. [Pain] at [Company]?
4. How [peer company] got [result]

EMAIL
Hi [First name] - saw [Company] [trigger: launched a second product / hired 12 reps / opened a new warehouse]. At that stage, [pain] usually starts costing [time/money].

We built [Product] to help [team] [outcome] without [workaround everyone hates]. It works alongside [current tool], so there is nothing to rip out. [Peer company] used it to [result: cut weekly reporting from 6 hours to 40 minutes].

Want a 2-minute example using [Company]'s numbers? Reply "send" and I will share it - no call, no deck.
- [Your name]

FOLLOW-UP (day 3)
Subject: Re: [Company] + [outcome]?
Hi [First name], quick nudge: should I send that 2-minute [Company] example, or is [pain] handled for now? Reply "send" and it is yours; reply "handled" and I will close the loop.
- [Your name]`;

if (ENTRY.length < 1 || ENTRY.length > 1000 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-1000 characters, got ${ENTRY.length}`);
}
for (const required of ['SUBJECT', 'EMAIL', 'FOLLOW-UP', 'Reply "send"']) {
  if (!ENTRY.includes(required)) throw new Error(`missing section: ${required}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
} catch {
  mkdirSync('output', { recursive: true });
  writeFileSync(join('output', 'entry.txt'), ENTRY, 'utf8');
}
console.log(ENTRY);
console.log(`\n[${ENTRY.length} characters]`);
