#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { evaluateScorecard, renderReport } from "../lib/scorecard.mjs";

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/scorecard.mjs <scorecard.json>");
  process.exitCode = 2;
} else {
  try {
    const input = JSON.parse(await readFile(file, "utf8"));
    process.stdout.write(renderReport(evaluateScorecard(input)));
  } catch (error) {
    console.error("Scorecard error: " + error.message);
    process.exitCode = 1;
  }
}
