import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input).find((file) => file.endsWith(".in"));
const text = readFileSync(input + "/" + name, "utf8");
const answer = text.split("\n").map((line) => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
  return chars.join("");
}).join("\n");
writeFileSync(output + "/" + name.slice(0, -3) + ".out", answer);
