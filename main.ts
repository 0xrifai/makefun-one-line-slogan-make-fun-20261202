// One-Line Slogan for make.fun — 27 characters, no trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";

const SLOGAN = "make.fun: code in, cash out";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SLOGAN, "utf8");
