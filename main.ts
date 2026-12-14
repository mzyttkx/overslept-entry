// The Funniest Excuse You Overslept With
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CAP = 120;
const MIN = 1;
const excuse = "My alarm went off, I negotiated a ceasefire, and the pillow ratified it unanimously.";

const length = [...excuse].length;
if (length < MIN || length > CAP) throw new Error(`overslept excuse too long: ${length}/${CAP}`);
if (!excuse.endsWith(".")) throw new Error("excuse should land as one sentence");

const target = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(target, { recursive: true });
  writeFileSync(join(target, "entry.txt"), excuse + "\n", "utf8");
} catch {
  mkdirSync("output", { recursive: true });
  writeFileSync(join("output", "entry.txt"), excuse + "\n", "utf8");
}
console.log(excuse);
