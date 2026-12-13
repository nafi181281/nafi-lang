// Shob keyword ek jaygay. Ekta keyword e ekadhik shobdo thakte pare.
export const KEYWORDS = {
  START: "ki obostha nafi",
  END: "jai nafi",
  DECLARE: "nafi dhor",
  PRINT: "bol nafi",
  IF: "jodi nafi",
  ELSE_IF: "nahole nafi",
  ELSE: "noyto nafi",
  WHILE: "joto khon nafi",
  BREAK: "thama nafi",
  CONTINUE: "porer ta dekh nafi",
  TRUE: "thik",
  FALSE: "bhul",
  NULL: "faka",
};

/**
 * Keyword er shobdo gulor majhe jekono shonkhok space/tab thakte pare,
 * ar sheshe onno kono okkhor thakle sheta keyword na (jemon "thikana").
 * @param {string} phrase
 * @param {string} flags
 */
export function keywordRegex(phrase, flags = "y") {
  return new RegExp(`${phrase.split(" ").join("[ \\t]+")}(?![A-Za-z0-9_])`, flags);
}
