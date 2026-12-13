import { useState, type KeyboardEvent } from "react";

import { NafiError, run } from "../../packages/nafilang/src/index.js";
import { HighlightedCode } from "@/components/CodeBlock";
import { PLAYGROUND_SAMPLE } from "@/lib/docs";

interface RunState {
  lines: string[];
  error: string | null;
}

// Browser jate atke na jay, tai playground e loop er shima kom.
const PLAYGROUND_LOOP_LIMIT = 100_000;

/** `initialCode` bodle notun code boshate chaile parent `key` bodle dey. */
export function Playground({
  initialCode = PLAYGROUND_SAMPLE,
}: {
  initialCode?: string | undefined;
}) {
  const [code, setCode] = useState(initialCode);
  const [result, setResult] = useState<RunState | null>(null);

  const lineCount = code.split("\n").length;

  function handleRun() {
    const lines: string[] = [];
    try {
      run(code, {
        onPrint: (line) => lines.push(line),
        maxLoopIterations: PLAYGROUND_LOOP_LIMIT,
      });
      setResult({ lines, error: null });
    } catch (error) {
      const message =
        error instanceof NafiError
          ? error.message
          : "Kichu ekta gondogol hoyeche nafi. Abar cheshta koro.";
      setResult({ lines, error: message });
    }
  }

  function handleClear() {
    setCode("");
    setResult(null);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Tab" && !event.shiftKey) {
      event.preventDefault();
      const el = event.currentTarget;
      el.setRangeText("  ", el.selectionStart, el.selectionEnd, "end");
      setCode(el.value);
    }
    if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
      event.preventDefault();
      handleRun();
    }
  }

  return (
    <section id="playground" className="mx-auto w-full max-w-7xl scroll-mt-8 px-4 py-12 sm:px-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 className="text-3xl font-bold sm:text-4xl">Playground</h2>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={handleRun}
            className="rounded bg-primary px-6 py-2.5 text-base font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Run
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="rounded bg-secondary px-6 py-2.5 text-base font-medium text-secondary-foreground transition-colors hover:bg-secondary-hover"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="mt-6 max-h-[36rem] overflow-auto border border-editor-border bg-editor">
        <div className="flex min-h-64 min-w-max font-mono text-sm leading-6">
          <div
            aria-hidden="true"
            className="sticky left-0 z-10 select-none bg-editor py-4 pr-4 pl-5 text-right text-subtle-foreground"
          >
            {Array.from({ length: lineCount }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <div className="relative min-w-0 flex-1">
            <pre
              aria-hidden="true"
              className="m-0 min-h-full py-4 pr-8 pl-2 whitespace-pre text-foreground"
            >
              <HighlightedCode code={code} />
              {"\n"}
            </pre>
            <textarea
              aria-label="NafiLanguage code editor"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              onKeyDown={handleKeyDown}
              spellCheck={false}
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              wrap="off"
              placeholder="Ekhane code lekho nafi..."
              className="absolute inset-0 h-full w-full resize-none overflow-hidden border-0 bg-transparent py-4 pr-8 pl-2 font-mono text-sm leading-6 whitespace-pre text-transparent caret-foreground outline-hidden placeholder:text-subtle-foreground"
            />
          </div>
        </div>
      </div>

      <div
        role="status"
        aria-live="polite"
        data-testid="playground-output"
        className="mt-4 min-h-14 font-mono text-sm leading-6"
      >
        {result && (
          <>
            {result.lines.map((line, i) => (
              <div key={i} className="whitespace-pre-wrap break-words text-muted-foreground">
                {line === "" ? "\u00a0" : line}
              </div>
            ))}
            {!result.error && result.lines.length === 0 && (
              <div className="text-subtle-foreground">
                (Kichu print hoyni — output dekhte <code>bol nafi</code> diye kichu bolo.)
              </div>
            )}
            {result.error ? (
              <p className="mt-2 font-sans text-base font-medium text-destructive">
                {result.error}
              </p>
            ) : (
              <p className="mt-2 font-sans text-base font-medium text-success">
                Darun nafi 🎉 Khela hobe!
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
