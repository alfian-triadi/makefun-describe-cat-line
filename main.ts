import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Pudding, a cross-eyed calico missing her left fang, sits on my throat at 4:12 a.m., eats only the monstera's newest leaf, and pays rent in dead moths left on my pillow.";

if (line.includes("\n") || line.length < 1 || line.length > 200) {
  throw new Error(`entry must be one line of 1-200 characters, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
