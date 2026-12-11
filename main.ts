import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STANDUP_STATUS =
  "Yesterday: answered 8,442 tickets, closed 3, hallucinated 1 refund policy. Today: temperature 0.2, still 99% sure. Blocker: PM edits my prompt mid-sentence.";

function assertValidStatus(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 160) {
    throw new Error(`Standup status must be 1-160 characters, got ${length}`);
  }
}

function main(): void {
  assertValidStatus(STANDUP_STATUS);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), STANDUP_STATUS, "utf8");
}

main();
