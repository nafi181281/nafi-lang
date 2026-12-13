export interface RunOptions {
  /** Protibar `bol nafi` chollei daka hoy. */
  onPrint?: (line: string) => void;
  /** Ekta loop shorboccho kotobar ghurte parbe (default 1,000,000). */
  maxLoopIterations?: number;
}

export interface RunResult {
  output: string[];
}

export interface Token {
  type: string;
  value: string | number;
  line: number;
}

export declare class NafiError extends Error {
  line: number | null;
  constructor(message: string, line?: number | null);
}

export declare const KEYWORDS: {
  readonly START: string;
  readonly END: string;
  readonly DECLARE: string;
  readonly PRINT: string;
  readonly IF: string;
  readonly ELSE_IF: string;
  readonly ELSE: string;
  readonly WHILE: string;
  readonly BREAK: string;
  readonly CONTINUE: string;
  readonly TRUE: string;
  readonly FALSE: string;
  readonly NULL: string;
};

export declare function run(source: string, options?: RunOptions): RunResult;
export declare function tokenize(source: string): Token[];
export declare function parse(tokens: Token[]): { type: "Program"; body: unknown[] };
export declare function interpret(
  program: { type: string; body: unknown[] },
  options?: RunOptions,
): string[];
export declare function stringify(value: unknown): string;
