import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE =
  "fix: revert Monday, the Friday deploy waited all weekend and broke prod at 9 AM";

if (MESSAGE.length > 200) {
  throw new Error(`commit message is ${MESSAGE.length} characters, over the 200 limit`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, MESSAGE, "utf8");

const written = readFileSync(outputPath, "utf8");
if (written !== MESSAGE) {
  throw new Error("read-back mismatch: entry.txt does not match the commit message");
}
