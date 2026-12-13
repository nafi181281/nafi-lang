import { NafiSyntaxError } from "./errors.js";
import { KEYWORDS } from "./keywords.js";

const ASSIGNMENT_OPERATORS = ["=", "+=", "-=", "*=", "/="];

/**
 * Token theke program er gach (AST) banay.
 * @param {Array<{type: string, value: unknown, line: number}>} tokens
 */
export function parse(tokens) {
  let index = 0;
  let loopDepth = 0;

  const peek = () => tokens[index];
  const next = () => tokens[index++];
  const check = (type) => peek().type === type;
  const describe = (token) => (token.type === "STRING" ? `"${token.value}"` : String(token.value));

  const match = (...types) => {
    if (types.includes(peek().type)) return next();
    return null;
  };

  const expect = (type, label = type) => {
    const token = peek();
    if (token.type !== type) {
      throw new NafiSyntaxError(
        `Ekhane '${label}' thakar kotha, kintu pelam '${describe(token)}'.`,
        token.line,
      );
    }
    return next();
  };

  function program() {
    expect("START", KEYWORDS.START);
    const body = [];
    while (!check("END")) body.push(statement());
    return { type: "Program", body };
  }

  function statement() {
    const token = peek();
    switch (token.type) {
      case "DECLARE":
        return declaration();
      case "PRINT":
        return print();
      case "IF":
        return conditional();
      case "WHILE":
        return loop();
      case "{":
        return block();
      case "BREAK":
      case "CONTINUE": {
        next();
        if (loopDepth === 0) {
          throw new NafiSyntaxError(
            `'${token.value}' shudhu '${KEYWORDS.WHILE}' loop er bhitore lekha jay.`,
            token.line,
          );
        }
        expect(";");
        return { type: token.type === "BREAK" ? "Break" : "Continue" };
      }
      case ";":
        next();
        return { type: "Empty" };
      case "ELSE_IF":
      case "ELSE":
        throw new NafiSyntaxError(
          `'${token.value}' er age ekta '${KEYWORDS.IF}' thakte hobe.`,
          token.line,
        );
      case "START":
        throw new NafiSyntaxError(
          `'${KEYWORDS.START}' to ekbar bola hoyei geche, abar keno?`,
          token.line,
        );
      default: {
        const expr = expression();
        expect(";");
        return { type: "Expression", expression: expr };
      }
    }
  }

  function declaration() {
    next();
    const declarations = [];
    do {
      const name = expect("IDENTIFIER", "variable er naam");
      const init = match("=") ? expression() : null;
      declarations.push({ name: name.value, init, line: name.line });
    } while (match(","));
    expect(";");
    return { type: "Declare", declarations };
  }

  function print() {
    next();
    const values = [expression()];
    while (match(",")) values.push(expression());
    expect(";");
    return { type: "Print", values };
  }

  function block() {
    expect("{");
    const body = [];
    while (!check("}")) {
      if (check("END")) {
        throw new NafiSyntaxError("Block ta '}' diye bondho kora hoyni.", peek().line);
      }
      body.push(statement());
    }
    next();
    return { type: "Block", body };
  }

  function condition() {
    expect("(");
    const test = expression();
    expect(")");
    return test;
  }

  function conditional() {
    next();
    const branches = [{ test: condition(), body: block() }];
    let otherwise = null;
    while (check("ELSE_IF")) {
      next();
      branches.push({ test: condition(), body: block() });
    }
    if (match("ELSE")) otherwise = block();
    return { type: "If", branches, otherwise };
  }

  function loop() {
    next();
    const test = condition();
    loopDepth++;
    const body = block();
    loopDepth--;
    return { type: "While", test, body };
  }

  function expression() {
    return assignment();
  }

  function assignment() {
    const left = logicalOr();
    const op = match(...ASSIGNMENT_OPERATORS);
    if (!op) return left;
    if (left.type !== "Identifier") {
      throw new NafiSyntaxError(
        `'${op.value}' er bam pashe shudhu variable er naam boshte pare.`,
        op.line,
      );
    }
    return {
      type: "Assign",
      name: left.name,
      operator: op.value,
      value: assignment(),
      line: op.line,
    };
  }

  const binaryLevel =
    (operand, operators, type = "Binary") =>
    () => {
      let left = operand();
      for (let op = match(...operators); op; op = match(...operators)) {
        left = { type, operator: op.value, left, right: operand(), line: op.line };
      }
      return left;
    };

  function unary() {
    const op = match("-", "!");
    if (op) return { type: "Unary", operator: op.value, argument: unary(), line: op.line };
    return primary();
  }

  const multiplicative = binaryLevel(unary, ["*", "/", "%"]);
  const additive = binaryLevel(multiplicative, ["+", "-"]);
  const relational = binaryLevel(additive, ["<", ">", "<=", ">="]);
  const equality = binaryLevel(relational, ["==", "!="]);
  const logicalAnd = binaryLevel(equality, ["&&"], "Logical");
  const logicalOr = binaryLevel(logicalAnd, ["||"], "Logical");

  function primary() {
    const token = next();
    switch (token.type) {
      case "NUMBER":
      case "STRING":
        return { type: "Literal", value: token.value };
      case "TRUE":
        return { type: "Literal", value: true };
      case "FALSE":
        return { type: "Literal", value: false };
      case "NULL":
        return { type: "Literal", value: null };
      case "IDENTIFIER":
        return { type: "Identifier", name: token.value, line: token.line };
      case "(": {
        const expr = expression();
        expect(")");
        return expr;
      }
      default:
        throw new NafiSyntaxError(`'${describe(token)}' ekhane boshe na.`, token.line);
    }
  }

  return program();
}
