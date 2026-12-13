import { NafiSyntaxError } from "./errors.js";
import { KEYWORDS, keywordRegex } from "./keywords.js";

// Lomba keyword age, jate "nafi dhor" ke shudhu "nafi" na bhabe.
const KEYWORD_MATCHERS = Object.entries(KEYWORDS)
  .sort((a, b) => b[1].length - a[1].length)
  .map(([type, phrase]) => ({ type, phrase, regex: keywordRegex(phrase) }));

const OPERATORS = [
  "==",
  "!=",
  "<=",
  ">=",
  "&&",
  "||",
  "+=",
  "-=",
  "*=",
  "/=",
  "+",
  "-",
  "*",
  "/",
  "%",
  "<",
  ">",
  "=",
  "!",
  "(",
  ")",
  "{",
  "}",
  ",",
  ";",
];

const NUMBER = /\d+(\.\d+)?/y;
const IDENTIFIER = /[A-Za-z_][A-Za-z0-9_]*/y;
const ESCAPES = { n: "\n", t: "\t", r: "\r", "\\": "\\", '"': '"', "'": "'" };

/**
 * Source code ke token e bhag kore.
 * `ki obostha nafi` er ager ar `jai nafi` er porer shob kichu badh.
 * @param {string} source
 */
export function tokenize(source) {
  const start = keywordRegex(KEYWORDS.START, "g").exec(source);
  if (!start) {
    throw new NafiSyntaxError(`Program '${KEYWORDS.START}' diye shuru korte hobe.`);
  }

  const tokens = [];
  let pos = start.index;
  let line = 1;
  for (let i = 0; i < pos; i++) if (source[i] === "\n") line++;

  const fail = (message) => {
    throw new NafiSyntaxError(message, line);
  };

  while (pos < source.length) {
    const ch = source[pos];

    if (ch === "\n") {
      line++;
      pos++;
      continue;
    }
    if (ch === " " || ch === "\t" || ch === "\r") {
      pos++;
      continue;
    }

    // Comment: // ... ebong /* ... */
    if (ch === "/" && source[pos + 1] === "/") {
      while (pos < source.length && source[pos] !== "\n") pos++;
      continue;
    }
    if (ch === "/" && source[pos + 1] === "*") {
      const close = source.indexOf("*/", pos + 2);
      if (close === -1) fail("Comment ta '*/' diye bondho kora hoyni.");
      for (let i = pos; i < close; i++) if (source[i] === "\n") line++;
      pos = close + 2;
      continue;
    }

    // String
    if (ch === '"' || ch === "'") {
      let value = "";
      let i = pos + 1;
      for (;;) {
        const c = source[i];
        if (c === undefined || c === "\n") {
          fail(`String ta ${ch} diye bondho kora hoyni.`);
        }
        if (c === ch) break;
        if (c === "\\") {
          const next = source[i + 1];
          value += ESCAPES[next] ?? next ?? "";
          i += 2;
          continue;
        }
        value += c;
        i++;
      }
      tokens.push({ type: "STRING", value, line });
      pos = i + 1;
      continue;
    }

    // Number
    NUMBER.lastIndex = pos;
    const num = NUMBER.exec(source);
    if (num) {
      tokens.push({ type: "NUMBER", value: Number(num[0]), line });
      pos = NUMBER.lastIndex;
      continue;
    }

    // Keyword
    let keyword = null;
    for (const matcher of KEYWORD_MATCHERS) {
      matcher.regex.lastIndex = pos;
      if (matcher.regex.test(source)) {
        keyword = matcher;
        break;
      }
    }
    if (keyword) {
      tokens.push({ type: keyword.type, value: keyword.phrase, line });
      pos = keyword.regex.lastIndex;
      if (keyword.type === "END") return tokens;
      continue;
    }

    // Variable er naam
    IDENTIFIER.lastIndex = pos;
    const ident = IDENTIFIER.exec(source);
    if (ident) {
      tokens.push({ type: "IDENTIFIER", value: ident[0], line });
      pos = IDENTIFIER.lastIndex;
      continue;
    }

    // Operator ebong chinho
    const op = OPERATORS.find((o) => source.startsWith(o, pos));
    if (op) {
      tokens.push({ type: op, value: op, line });
      pos += op.length;
      continue;
    }

    fail(`'${ch}' eta abar ki nafi? Bujhte parlam na.`);
  }

  throw new NafiSyntaxError(`Program '${KEYWORDS.END}' diye shesh korte hobe.`);
}
