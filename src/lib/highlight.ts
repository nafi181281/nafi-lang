import { KEYWORDS } from "../../packages/nafilang/src/index.js";

export type TokenKind =
  "plain" | "comment" | "string" | "keyword" | "number" | "operator" | "punctuation";

export interface HighlightToken {
  text: string;
  kind: TokenKind;
}

const keywordPattern = Object.values(KEYWORDS)
  .sort((a, b) => b.length - a.length)
  .map((phrase) => phrase.split(" ").join("[ \\t]+"))
  .join("|");

const PATTERN = new RegExp(
  [
    String.raw`(?<comment>\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))`,
    String.raw`(?<string>"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)`,
    `(?<keyword>(?<![A-Za-z0-9_])(?:${keywordPattern})(?![A-Za-z0-9_]))`,
    String.raw`(?<number>\b\d+(?:\.\d+)?\b)`,
    String.raw`(?<operator>&&|\|\||[-+*/%=!<>]=?)`,
    String.raw`(?<punctuation>[{}();,])`,
  ].join("|"),
  "g",
);

const KINDS = ["comment", "string", "keyword", "number", "operator", "punctuation"] as const;

/** NafiLanguage code ke rong korar jonno tukro tukro kore. */
export function highlight(code: string): HighlightToken[] {
  const tokens: HighlightToken[] = [];
  let last = 0;
  for (const match of code.matchAll(PATTERN)) {
    const index = match.index;
    if (index > last) tokens.push({ text: code.slice(last, index), kind: "plain" });
    const groups = match.groups ?? {};
    const kind = KINDS.find((k) => groups[k] !== undefined) ?? "plain";
    tokens.push({ text: match[0], kind });
    last = index + match[0].length;
  }
  if (last < code.length) tokens.push({ text: code.slice(last), kind: "plain" });
  return tokens;
}
