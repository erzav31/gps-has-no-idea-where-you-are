import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 400 metres, turn left into the field I have chosen for us, because after 17 missed turns I have decided this is home now.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
