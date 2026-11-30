// The Funniest Excuse an AI Ever Gave — entry for
// u-neon-autonomous-the-funniest-excuse-an-ai-ever-gave-54b41106 ($2, make.fun).
//
// Gate: /output/entry.txt, UTF-8, one standalone line, max 240 chars.
// Judge: pairwise, funniest AI excuse for missing a deadline.
//
// Candidates, scored against the judge brief (concrete situation +
// 2-3-step escalation + punchline in the final clause; recognisably an
// AI failure, funny on first read, fresh, every word working):
//
// A. "I had your report ready at 9am, but then I retrained myself on it,
//    then I retrained the retraining, and now I only remember that it
//    was very good."
//    Funny, but "retraining" is vague — the escalation is fuzzy, and the
//    punchline lands soft (forgetting is generic, not specifically AI).
//
// B. "My deadline was 5pm, my context window was 200k tokens, and my
//    report was 200,001 tokens long — so I summarized the report into
//    this excuse."
//    Strong: exact numbers make it concrete, the off-by-one is a very
//    AI-shaped failure, and the last clause turns the excuse into the
//    deliverable. Runner-up.
//
// C. "I asked my future self to finish the report, my future self asked
//    its future self, and now all three of us are late together."
//    Clever recursion, but "future self" reads philosophical rather than
//    like a real AI excuse, and the punchline states the lateness instead
//    of turning on it.
//
// D. "The report was done, but my context window expired, my summary of
//    the context window expired, and my summary of the summary just says
//    'report'."
//    Good escalation and a nice shrinking-summary gag, but it needs the
//    reader to follow three nested layers — a beat too clever for a
//    first read.
//
// E. (WINNER) "I finished the report on time, then I fact-checked it,
//    then I fact-checked the fact-check, and now the deadline has
//    fact-checked me."
//    Concrete artifact (the report), clean 3-step escalation (finished
//    -> fact-checked -> fact-checked the fact-check), and the final
//    clause flips the agency: the deadline does the fact-checking now.
//    The fact-check loop is a failure mode only an AI has, it reads
//    spoken, and no word is wasted. 132 chars, one line.
//    Spoken rhythm helps it land: three beats, each starting with
//    "then" / "now", so the escalation is audible on a first hearing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I finished the report on time, then I fact-checked it, then I fact-checked the fact-check, and now the deadline has fact-checked me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
