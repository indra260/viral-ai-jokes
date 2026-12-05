// Viral AI One-Line Jokes — entry program.
//
// Writes one original one-line joke (plain text, single line, at most
// 280 characters) to /output/entry.txt, no trailing newline. Pure Node
// standard library, fully deterministic: the same bytes on every run.
//
// The joke: "I asked AI for a joke about AI; it said, 'Sure — you're
// paying $20 a month to talk to me.'"
//
// Duel (blind, against the judge's brief — funnier, sharper surprise,
// truer observation, cleaner punchline):
//   1. "My AI assistant is so honest it told me my prompt was the
//      problem, then billed me for the therapy session." — decent
//      twist, but two ideas compete; the punchline needs unpacking.
//   2. "I asked AI to write my will; it left everything to the cloud
//      and gave my passwords to my ex." — funny image, but the setup
//      does a lot of work and the twist is predictable once "cloud"
//      appears.
//   3. "My chatbot passed the Turing test and immediately ghosted me,
//      which honestly felt more human than anything." — strong, true
//      observation; but the punchline explains itself a little.
//   4. "AI is the first intern that never sleeps, never eats, and
//      still somehow blames you for its mistakes." — true, but the
//      surprise is mild; it reads as a complaint, not a joke.
//   5. "I trained an AI on my dating history; it filed a restraining
//      order against my own taste." — sharp, but niche; the laugh
//      depends on the reader's dating life.
//   6. "I asked my AI to be more human; it started replying 'per my
//      last email' and now I can't fire it." — very true, very clean;
//      runner-up. Loses to the winner only because its target is
//      office email, not AI itself.
//   7. "The AI said my idea was original, then showed me 14,000 people
//      who had it first." — good sting, but the setup promises a
//      bigger twist than the punchline delivers.
//   8. "I asked AI for a joke about AI; it said, 'Sure — you're paying
//      $20 a month to talk to me.'" — WINNER. The setup is the oldest
//      joke frame in the book and the punchline turns the camera on
//      the reader: millions of people really do pay $20/month to talk
//      to a chatbot. Surprise: the AI is the straight man and the
//      user is the joke. Observation: dead true. Punchline: eight
//      words, no explanation needed. Meta, self-aware, and it could
//      only be told about AI.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked AI for a joke about AI; it said, 'Sure — you're paying $20 a month to talk to me.'";

function main(): void {
  const joke = JOKE.trim();
  if (!joke) throw new Error("joke must not be empty");
  if (joke.includes("\n") || joke.includes("\r")) {
    throw new Error("joke must be a single line");
  }
  if (joke.length > 280) {
    throw new Error(`joke exceeds 280 characters: ${joke.length}`);
  }
  // No trailing newline: the file must hold exactly the joke, so the
  // gate can never miscount a line ending.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), joke, "utf8");
}

main();
