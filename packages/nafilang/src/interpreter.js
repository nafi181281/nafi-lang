import { NafiError } from "./errors.js";
import { KEYWORDS } from "./keywords.js";

const DEFAULT_MAX_LOOP_ITERATIONS = 1_000_000;

class Scope {
  constructor(parent = null) {
    this.parent = parent;
    this.values = new Map();
  }

  declare(name, value, line) {
    if (this.values.has(name)) {
      throw new NafiError(`'${name}' to agei dhora ache nafi, abar dhorte hobe na.`, line);
    }
    this.values.set(name, value);
  }

  find(name, line) {
    for (let scope = this; scope; scope = scope.parent) {
      if (scope.values.has(name)) return scope;
    }
    throw new NafiError(
      `Ei variable koi paili nafi? '${name}' ke chini-i to na! Age '${KEYWORDS.DECLARE} ${name}' likhe dhor.`,
      line,
    );
  }
}

/** Ekta value ke print korar moto lekha banay. */
export function stringify(value) {
  if (value === null) return KEYWORDS.NULL;
  if (value === true) return KEYWORDS.TRUE;
  if (value === false) return KEYWORDS.FALSE;
  return String(value);
}

function typeName(value) {
  if (value === null) return KEYWORDS.NULL;
  if (typeof value === "boolean") return stringify(value);
  return typeof value === "number" ? "number" : "string";
}

// faka, bhul, 0 ar khali string holo "bhul"; baki shob "thik".
const isTruthy = (value) => value !== null && value !== false && value !== 0 && value !== "";

/**
 * AST chalay.
 * @param {{type: string, body: any[]}} program
 * @param {{ onPrint?: (line: string) => void, maxLoopIterations?: number }} [options]
 */
export function interpret(program, options = {}) {
  const output = [];
  const onPrint = options.onPrint;
  const maxLoopIterations = options.maxLoopIterations ?? DEFAULT_MAX_LOOP_ITERATIONS;

  function binary(operator, left, right, line) {
    const bothNumbers = typeof left === "number" && typeof right === "number";
    const mismatch = () =>
      new NafiError(
        `'${operator}' diye ${typeName(left)} ar ${typeName(right)} er hisab hoy na nafi.`,
        line,
      );

    switch (operator) {
      case "==":
        return left === right;
      case "!=":
        return left !== right;
      case "+":
        if (bothNumbers) return left + right;
        if (
          (typeof left === "string" || typeof right === "string") &&
          left !== null &&
          right !== null &&
          typeof left !== "boolean" &&
          typeof right !== "boolean"
        ) {
          return stringify(left) + stringify(right);
        }
        throw mismatch();
      case "<":
      case ">":
      case "<=":
      case ">=": {
        const comparable = bothNumbers || (typeof left === "string" && typeof right === "string");
        if (!comparable) throw mismatch();
        if (operator === "<") return left < right;
        if (operator === ">") return left > right;
        if (operator === "<=") return left <= right;
        return left >= right;
      }
      default:
        if (!bothNumbers) throw mismatch();
        if (operator === "-") return left - right;
        if (operator === "*") return left * right;
        if (right === 0) {
          throw new NafiError("Shunno diye bhag korte chas nafi? Matha thik ache to?", line);
        }
        return operator === "/" ? left / right : left % right;
    }
  }

  function evaluate(node, scope) {
    switch (node.type) {
      case "Literal":
        return node.value;
      case "Identifier":
        return scope.find(node.name, node.line).values.get(node.name);
      case "Assign": {
        const owner = scope.find(node.name, node.line);
        let value = evaluate(node.value, scope);
        if (node.operator !== "=") {
          value = binary(node.operator[0], owner.values.get(node.name), value, node.line);
        }
        owner.values.set(node.name, value);
        return value;
      }
      case "Unary": {
        const value = evaluate(node.argument, scope);
        if (node.operator === "!") return !isTruthy(value);
        if (typeof value !== "number") {
          throw new NafiError(
            `'-' shudhu number er age boshe, ${typeName(value)} er age na.`,
            node.line,
          );
        }
        return -value;
      }
      case "Logical": {
        const left = isTruthy(evaluate(node.left, scope));
        if (node.operator === "&&") return left && isTruthy(evaluate(node.right, scope));
        return left || isTruthy(evaluate(node.right, scope));
      }
      case "Binary":
        return binary(
          node.operator,
          evaluate(node.left, scope),
          evaluate(node.right, scope),
          node.line,
        );
      default:
        throw new NafiError(`Ojana expression: ${node.type}`);
    }
  }

  // "break" ba "continue" ferot dile loop sheta dhore fele.
  function runBlock(statements, scope) {
    for (const statement of statements) {
      const signal = execute(statement, scope);
      if (signal) return signal;
    }
    return undefined;
  }

  function execute(node, scope) {
    switch (node.type) {
      case "Declare":
        for (const { name, init, line } of node.declarations) {
          scope.declare(name, init ? evaluate(init, scope) : null, line);
        }
        return undefined;
      case "Print": {
        const text = node.values.map((v) => stringify(evaluate(v, scope))).join(" ");
        output.push(text);
        if (onPrint) onPrint(text);
        return undefined;
      }
      case "Expression":
        evaluate(node.expression, scope);
        return undefined;
      case "Block":
        return runBlock(node.body, new Scope(scope));
      case "If":
        for (const branch of node.branches) {
          if (isTruthy(evaluate(branch.test, scope))) return execute(branch.body, scope);
        }
        return node.otherwise ? execute(node.otherwise, scope) : undefined;
      case "While": {
        let count = 0;
        while (isTruthy(evaluate(node.test, scope))) {
          if (++count > maxLoopIterations) {
            throw new NafiError(
              `Loop to thamchei na nafi! ${maxLoopIterations} bar ghurar por thamiye dilam.`,
            );
          }
          if (execute(node.body, scope) === "break") break;
        }
        return undefined;
      }
      case "Break":
        return "break";
      case "Continue":
        return "continue";
      default:
        return undefined;
    }
  }

  runBlock(program.body, new Scope());
  return output;
}
