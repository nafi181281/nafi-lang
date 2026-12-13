#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { run, NafiError } from "../src/index.js";

const args = process.argv.slice(2);
const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

const HELP = `NafiLanguage v${pkg.version}

Bebohar:
  nafilang <file.nafi>     ekta NafiLanguage file chalao
  nafilang --version         version dekhao
  nafilang --help            ei shahajjo dekhao
`;

if (args.length === 0 || args.includes("--help") || args.includes("-h")) {
  console.log(HELP);
  process.exit(args.length === 0 ? 1 : 0);
}

if (args.includes("--version") || args.includes("-v")) {
  console.log(pkg.version);
  process.exit(0);
}

const file = resolve(process.cwd(), args[0]);
let source;
try {
  source = readFileSync(file, "utf8");
} catch {
  console.error(`File ta khuje pelam na nafi: ${file}`);
  process.exit(1);
}

try {
  run(source, { onPrint: (line) => console.log(line) });
} catch (error) {
  if (error instanceof NafiError) {
    console.error(`\nDhur nafi 😵  ${error.message}`);
    process.exit(1);
  }
  throw error;
}
