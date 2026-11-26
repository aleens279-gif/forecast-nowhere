// Funniest Forecast for a City That Isn't — writes one line to /output/entry.txt
// Gate: 101 chars (max 120), one line, no trailing newline.
// The forecast for Nowhere: guaranteed weather, guaranteed regret.
// (Verified: 101 chars, gate max 120.)
import { mkdirSync, writeFileSync } from "node:fs";

const PARTS = [
  "Tomorrow in Nowhere: sunny",
  "with a 100% chance of regret,",
  "and a high of 'you",
  "should have stayed",
  "home.'",
];

// Join the parts with single spaces into the final line.
const LINE = PARTS.join(" ");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
