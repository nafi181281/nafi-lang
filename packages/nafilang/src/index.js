import { tokenize } from "./tokenizer.js";
import { parse } from "./parser.js";
import { interpret, stringify } from "./interpreter.js";
import { NafiError } from "./errors.js";
import { KEYWORDS } from "./keywords.js";

/**
 * NafiLanguage code chalay ebong ja ja print hoyeche ta ferot dey.
 * Bhul hole NafiError chhore.
 * @param {string} source
 * @param {{ onPrint?: (line: string) => void, maxLoopIterations?: number }} [options]
 * @returns {{ output: string[] }}
 */
export function run(source, options = {}) {
  const output = interpret(parse(tokenize(source)), options);
  return { output };
}

export { tokenize, parse, interpret, stringify, NafiError, KEYWORDS };
