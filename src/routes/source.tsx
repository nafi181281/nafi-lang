import { createFileRoute, Link } from "@tanstack/react-router";

import { CodeBlock } from "@/components/CodeBlock";
import cliSource from "../../packages/nafilang/bin/nafilang.js?raw";
import indexSource from "../../packages/nafilang/src/index.js?raw";
import interpreterSource from "../../packages/nafilang/src/interpreter.js?raw";
import keywordsSource from "../../packages/nafilang/src/keywords.js?raw";
import parserSource from "../../packages/nafilang/src/parser.js?raw";
import tokenizerSource from "../../packages/nafilang/src/tokenizer.js?raw";

const TITLE = "NafiLanguage er source code";
const DESCRIPTION =
  "NafiLanguage interpreter er pura source code: tokenizer, parser, interpreter ar CLI.";

const FILES = [
  { path: "packages/nafilang/src/keywords.js", source: keywordsSource },
  { path: "packages/nafilang/src/tokenizer.js", source: tokenizerSource },
  { path: "packages/nafilang/src/parser.js", source: parserSource },
  { path: "packages/nafilang/src/interpreter.js", source: interpreterSource },
  { path: "packages/nafilang/src/index.js", source: indexSource },
  { path: "packages/nafilang/bin/nafilang.js", source: cliSource },
];

export const Route = createFileRoute("/source")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SourcePage,
});

function SourcePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="mx-auto w-full max-w-5xl px-4 py-12 sm:px-8">
        <Link to="/" className="text-base font-medium text-primary hover:text-primary-hover">
          ← NafiLanguage e fire jao
        </Link>
        <h1 className="mt-6 text-3xl font-bold sm:text-4xl">Source code</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
          Playground ar terminal er CLI, dui jaygatei ei ekoi interpreter chole. Eta ekta alada
          Node.js package, <code className="font-mono text-foreground">packages/nafilang</code>{" "}
          folder e thake.
        </p>

        <div className="mt-10 space-y-10">
          {FILES.map((file) => (
            <section key={file.path} className="min-w-0">
              <h2 className="font-mono text-lg font-bold text-primary-hover">{file.path}</h2>
              <CodeBlock code={file.source} plain className="mt-3 max-h-[32rem] overflow-y-auto" />
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
