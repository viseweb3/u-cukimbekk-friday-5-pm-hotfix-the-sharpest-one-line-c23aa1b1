import { mkdirSync, writeFileSync } from "node:fs";

// A real commit subject: what broke, that it is fixed, nothing else.
const subject =
  "fix(checkout): charge once, not twice; shipped 17:02, pager permitting";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", subject + "\n", "utf8");
