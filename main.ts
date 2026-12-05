// Gold or Bitcoin: One Line, One Year Out
// One line, 139 characters: a year from today, Bitcoin is the better store of
// value, because the halving cut new supply while ETF demand outbuys miners.
// Chosen from 8 variants: the ETF-flow-vs-miner-mint fact is the most concrete,
// checkable mechanism of the set — not a recycled "digital gold" slogan, and
// the line spends every word on Bitcoin's case plus gold's growing mine supply.
// Writes it to /output/entry.txt, byte-identical every run.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Bitcoin: only 21 million will ever exist, the halving just halved new supply, and ETFs buy more than miners mint — gold adds a mine a year.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
