// One pack of instant noodles reviews its owner, Yelp-style, in one line.
import { mkdirSync, writeFileSync } from "node:fs";

const review =
  "★☆☆☆☆ Would not be boiled again: 2:07 a.m., third packet this week, mug still ringed from Tuesday, thesis due at nine. I'm not comfort food; I'm evidence, lightly seasoned.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");
