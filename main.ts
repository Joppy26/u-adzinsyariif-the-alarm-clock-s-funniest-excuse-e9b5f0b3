import * as fs from "node:fs";

// The Alarm Clock's Funniest Excuse — make.fun bounty
// u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
//
// Writes exactly one line, the excuse the alarm clock itself gives for
// failing to wake its owner, to /output/entry.txt.
//
// Deterministic: the entry is a fixed string constant. No randomness, no
// time, no network, no reads outside this repository. Two runs produce
// byte-identical output.

const ENTRY: string = "I rang at seven. You snoozed me nine times, so I snoozed you back.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", ENTRY, "utf8");
