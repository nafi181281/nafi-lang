import { useEffect, useState } from "react";

import { HighlightedCode } from "@/components/CodeBlock";

const TYPE_DELAY_MS = 55;
const HOLD_DELAY_MS = 2500;

/** Hero te code ta nije nije type hoy; Pause button diye thamano jay. */
export function TypingDemo({ code }: { code: string }) {
  // Server e pura code dekhay; motion pochondo korle mount er por type kora shuru hoy.
  const [count, setCount] = useState(code.length);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const done = count >= code.length;
    const id = window.setTimeout(
      () => setCount(done ? 0 : count + 1),
      done ? HOLD_DELAY_MS : TYPE_DELAY_MS,
    );
    return () => window.clearTimeout(id);
  }, [playing, count, code.length]);

  const lineCount = code.split("\n").length;

  return (
    <div className="mt-8 w-full max-w-xl overflow-hidden rounded-md border border-editor-border bg-editor text-left">
      <div className="flex items-center justify-between gap-3 border-b border-editor-border px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-destructive" />
          <span className="h-3 w-3 rounded-full bg-tok-function" />
          <span className="h-3 w-3 rounded-full bg-success" />
          <span className="ml-2 font-mono text-xs text-subtle-foreground">hello.nafi</span>
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="rounded-md border border-editor-border px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:bg-editor-hover"
        >
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <pre
        data-testid="typing-demo"
        aria-label={code}
        style={{ minHeight: `${lineCount * 1.5 + 1.5}rem` }}
        className="overflow-x-auto px-4 py-3 font-mono text-sm leading-6 text-foreground"
      >
        <code aria-hidden="true">
          <HighlightedCode code={code.slice(0, count)} />
          <span className="ml-px inline-block h-4 w-0.5 translate-y-0.5 bg-primary motion-safe:animate-pulse" />
        </code>
      </pre>
    </div>
  );
}
