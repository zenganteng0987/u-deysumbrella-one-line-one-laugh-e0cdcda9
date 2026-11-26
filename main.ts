import { mkdirSync, writeFileSync } from "node:fs";

// One Line, One Laugh — u-deysumbrella-one-line-one-laugh-e0cdcda9
// A single funny line: the laugh comes from one exact word ("mother"),
// a fridge cast as a judging parent. Short, fresh, lands on one read.
const LINE =
  "My smart fridge keeps judging my midnight snacks, so I taped a note to it: 'You're a fridge, not my mother.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
