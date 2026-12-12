#!/usr/bin/env node
import { CARD_BYTES, validateAgentCard } from "./card.js";
import { analyzePage } from "./website.js";

async function stdin(limit: number) {
  const chunks: Buffer[] = [];
  let length = 0;
  for await (const chunk of process.stdin) {
    length += chunk.length;
    if (length > limit) throw new Error(`Input exceeds ${limit} bytes.`);
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString("utf8");
}

async function main() {
  const [command, origin, ...rest] = process.argv.slice(2);
  if (command === "card" && origin && !rest.length) {
    const { valid, compatible, checks, message } = validateAgentCard(
      origin,
      await stdin(CARD_BYTES),
    );
    console.log(
      JSON.stringify({ valid, compatible, checks, message }, null, 2),
    );
    if (!valid || !compatible) process.exitCode = 1;
  } else if ((command === "check" || command === "view") && !origin) {
    const { text, ...report } = analyzePage(await stdin(2_000_000));
    // Keep untrusted terminal control characters escaped.
    console.log(
      JSON.stringify(
        command === "view" ? { text, truncated: report.truncated } : report,
        null,
        2,
      ),
    );
  } else {
    console.error(
      "Usage: stellarfirm-tools check|view < page.html\n       stellarfirm-tools card https://example.org < card.json",
    );
    process.exitCode = 2;
  }
}
main().catch((error: unknown) => {
  console.error(
    error instanceof Error ? error.message : "Could not read the input.",
  );
  process.exitCode = 2;
});
