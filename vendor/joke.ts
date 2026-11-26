// vendor/joke.ts — one-line office joke, composed from three invented parts.
//
// The joke is built, not pasted: a setup plants a familiar office phrase in an
// unexpected place, a turn reframes it, and the punchline lands last. Keeping
// the parts separate means the line can be checked piece by piece before it is
// written out: every part must be non-empty, the joined line must be a single
// line, and the whole thing must fit the 200-character gate.

export interface JokeParts {
  setup: string;
  turn: string;
  punchline: string;
}

export const JOKE_PARTS: JokeParts = {
  setup: "I put 'per my last email' in my will",
  turn: "so my family knows",
  punchline: "I already answered that question.",
};

export function buildEntryLine(parts: JokeParts = JOKE_PARTS): string {
  const pieces = [parts.setup, parts.turn, parts.punchline].map((p) => p.trim());
  if (pieces.some((p) => p.length === 0)) {
    throw new Error("joke part is empty");
  }
  const line = pieces.join(" ");
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry is ${line.length} characters, must be 1-200`);
  }
  return line;
}
