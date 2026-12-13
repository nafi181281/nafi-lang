import { useState } from "react";

import { highlight, type TokenKind } from "@/lib/highlight";
import { cn } from "@/lib/utils";

const TOKEN_CLASS: Record<TokenKind, string> = {
  plain: "",
  comment: "text-tok-comment",
  string: "text-tok-string",
  keyword: "text-tok-keyword",
  number: "text-tok-number",
  operator: "text-tok-operator",
  punctuation: "text-code-foreground",
};

export function HighlightedCode({ code }: { code: string }) {
  return (
    <>
      {highlight(code).map((token, i) => (
        <span key={i} className={TOKEN_CLASS[token.kind]}>
          {token.text}
        </span>
      ))}
    </>
  );
}

function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Purono browser ba http te clipboard API na thakle ei poth.
      const area = document.createElement("textarea");
      area.value = code;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? "Copy hoye geche" : "Code copy koro"}
      title={copied ? "Copy hoye geche" : "Copy"}
      className="flex items-center justify-center rounded-md border border-editor-border bg-editor p-1.5 text-subtle-foreground transition-colors hover:bg-editor-hover"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={cn("h-5 w-5", copied && "text-tok-string")}
        aria-hidden="true"
      >
        {copied ? (
          <path d="M5 13l4 4L19 7" />
        ) : (
          <>
            <rect x="9" y="9" width="11" height="11" rx="2" />
            <path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" />
          </>
        )}
      </svg>
    </button>
  );
}

export function CodeBlock({
  code,
  plain = false,
  copy = false,
  onTry,
  className,
}: {
  code: string;
  plain?: boolean;
  /** Kona te ekta copy button dekhay. */
  copy?: boolean;
  /** Dile copy button er pashe "Try this" button dekhay. */
  onTry?: () => void;
  className?: string;
}) {
  const block = (
    <pre
      className={cn(
        "overflow-x-auto rounded-md bg-code p-4 font-mono text-sm leading-6 text-code-foreground",
        copy && (onTry ? "pt-14" : "pr-14"),
        className,
      )}
    >
      <code>{plain ? code : <HighlightedCode code={code} />}</code>
    </pre>
  );
  if (!copy) return block;
  return (
    <div className="relative min-w-0">
      {block}
      <div className="absolute top-2 right-2 flex items-center gap-2">
        {onTry && (
          <button
            type="button"
            onClick={onTry}
            className="rounded-md border border-editor-border bg-editor px-3 py-1.5 font-sans text-sm font-medium text-muted-foreground transition-colors hover:bg-editor-hover"
          >
            Try this
          </button>
        )}
        <CopyButton code={code} />
      </div>
    </div>
  );
}
