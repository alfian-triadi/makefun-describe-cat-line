import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Miso, a lopsided orange tabby with one white sock, screams at the closed bathroom door at 4:12 a.m., then sleeps in the sink she just demanded I vacate.";

if (line.includes("\n") || line.length < 1 || line.length > 200) {
  throw new Error(`entry must be one line of 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
