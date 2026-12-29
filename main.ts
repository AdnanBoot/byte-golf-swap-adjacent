import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDir)[0];
const text = readFileSync(inputDir + "/" + inputName, "utf8");
const outputName = inputName.slice(0, -3) + ".out";

const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1");
writeFileSync(outputDir + "/" + outputName, swapped);
