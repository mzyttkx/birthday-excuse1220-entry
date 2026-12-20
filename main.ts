import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Joke construction: flip the accusation — forgetting becomes obedience.
// She once said stop counting birthdays, so the forgetter claims to be
// the only person who actually listened to her.
const line =
  "I didn't forget your birthday, I was respecting the fact that at our age you said you wanted to stop counting — so technically I was the only one who listened.";
if (line.length > 200) throw new Error(`line too long: ${line.length}`);

const outputDir =
  process.env.OUTPUT_DIR || process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n");
console.log(line);
