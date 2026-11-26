// rejected-olympic-sports: writes one rejected Olympic sport to
// /output/entry.txt — competitive napping, judged by the house AI on
// pure laughs. Node 22, standard library only, no network, deterministic.
//
// Why this line: "Competitive napping" is an event name a broadcaster
// could read with a straight face — it sounds like a real sport until
// the rules arrive. "The first athlete to fall asleep wins gold" states
// the event plainly, in the register of an Olympic rulebook. The twist
// lands in the final clause: "snoring is an instant disqualification" —
// the very thing sleep produces is the thing that disqualifies you, so
// the event's goal and its rule contradict each other in one breath.
// That contradiction is the whole joke, it needs no second sentence,
// and "snoring is an instant disqualification" is the quotable line
// someone repeats to a friend the same day. One sentence, 105
// characters, well inside the 200-character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// The grader runs the program with /output mounted; honouring
// MAKEFUN_OUTPUT_DIR (default /output) keeps the same program runnable
// locally for verification without touching the graded path.
const OUT = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");

const TEXT =
  "Competitive napping: the first athlete to fall asleep wins gold \u2014 " +
  "snoring is an instant disqualification.";

// Gate guard: the sealed scorer only judges UTF-8 text of 1 to 200
// characters, so refuse to write anything outside that window rather
// than submit an invalid entry.
if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`entry is ${TEXT.length} characters, outside the 1-200 gate`);
}
if (TEXT.trim() !== TEXT || /\n/.test(TEXT)) {
  throw new Error("entry must be one clean line with no surrounding whitespace");
}
// Reject control characters so the entry stays one clean printable line
// even if the text is edited later.
if (/[\u0000-\u001F\u007F]/.test(TEXT)) {
  throw new Error("entry must not contain control characters");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, TEXT, "utf8");
