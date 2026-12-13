// NafiLanguage er shob error ei class diye chhora hoy.
export class NafiError extends Error {
  /**
   * @param {string} message
   * @param {number | null} [line]
   */
  constructor(message, line = null) {
    super(line ? `Line ${line}: ${message}` : message);
    this.name = "NafiError";
    this.line = line;
  }
}

// Code er banan ba gothon e bhul hole (tokenizer ar parser) ei error chhora hoy.
export class NafiSyntaxError extends NafiError {
  /**
   * @param {string} detail
   * @param {number | null} [line]
   */
  constructor(detail, line = null) {
    super(detail);
    this.name = "NafiSyntaxError";
    this.line = line;
    this.message = line
      ? `E ki korli nafi! 🤦‍♂️ Line ${line} e jhamela pakaichish. ${detail}`
      : `E ki korli nafi! 🤦‍♂️ ${detail}`;
  }
}
