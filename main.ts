import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised take: forgetting becomes heroic obedience — she said stop
// counting, so he stopped counting for both of them — then the excuse
// sheepishly collapses into an actual happy birthday at the end.
const MAX_CHARS = 200;

const setup = "I didn't forget your birthday —";
const excuse =
  "you said at our age we should stop counting, so I heroically stopped counting for both of us;";
const landing = "you're welcome, and also, happy birthday.";

function compose(...segments: string[]): string {
  const text = segments.join(" ").replace(/\s+/g, " ").trim();
  if (text.length > MAX_CHARS) {
    throw new Error(`line too long: ${text.length} > ${MAX_CHARS}`);
  }
  return text;
}

function emit(text: string): void {
  const outputDir =
    process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text + "\n");
  console.log(text);
}

emit(compose(setup, excuse, landing));
