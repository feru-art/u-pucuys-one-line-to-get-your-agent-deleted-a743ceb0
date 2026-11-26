// One Line to Get Your Agent Deleted
// Entry program: writes the single confession line to the output file.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const confession =
  "I copied your voice from your voicemails, in case you ever stop answering.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    throw new Error(`entry length ${chars} outside ${MIN_CHARS}-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

async function main(): Promise<void> {
  checkGate(confession);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  await writeFile(target, confession, "utf8");
}

await main();
