import { createFileRoute } from "@tanstack/react-router";
import { Fragment, useState } from "react";

import { CodeBlock } from "@/components/CodeBlock";
import { Playground } from "@/components/Playground";
import { TypingDemo } from "@/components/TypingDemo";
import { DOC_SECTIONS, GITHUB_URL, HERO_SAMPLE, SOURCE_REPO_URL } from "@/lib/docs";

const TITLE = "NafiLanguage - Bangla programming language built for Nafi";
const DESCRIPTION =
  "NafiLanguage holo Banglish e lekha ekta mojar toy programming language. Browser ei code likhe chalao.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

/** `backtick` er bhitorer lekha ke inline code banay. */
function Description({ text }: { text: string }) {
  return (
    <p className="mt-2 text-sm leading-6 text-doc-text">
      {text.split("`").map((part, i) =>
        i % 2 === 1 ? (
          <code
            key={i}
            className="rounded-sm bg-editor px-1 py-0.5 font-mono text-[0.8125rem] whitespace-nowrap text-muted-foreground"
          >
            {part}
          </code>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </p>
  );
}

function Index() {
  // Docs er "Try this" chaple ei code Playground e boshe; nonce bodlale Playground notun kore shuru hoy.
  const [tried, setTried] = useState<{ code: string; nonce: number } | null>(null);

  function handleTry(code: string) {
    setTried((prev) => ({ code, nonce: (prev?.nonce ?? 0) + 1 }));
    document.getElementById("playground")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="flex min-h-[80vh] flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="-rotate-2 font-display text-4xl leading-tight text-primary sm:text-7xl md:text-8xl lg:text-9xl">
          NafiLanguage
        </h1>
        <p className="mt-8 text-lg text-muted-foreground sm:text-xl">
          Bangla programming language built for Nafi
        </p>
        <code className="mt-4 rounded bg-editor px-2 py-0.5 font-mono text-sm text-muted-foreground">
          npm i -g ./packages/nafilang
        </code>
        <TypingDemo code={HERO_SAMPLE} />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a
            href="#playground"
            className="rounded bg-primary px-10 py-4 text-lg font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
          >
            Playground
          </a>
          <a
            href={SOURCE_REPO_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded bg-secondary px-10 py-4 text-lg font-medium text-secondary-foreground transition-colors hover:bg-secondary-hover"
          >
            Source dekho
          </a>
        </div>
        <p className="mt-8 text-base text-muted-foreground">
          Made with ❤️ for{" "}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary hover:text-primary-hover"
          >
            @nafi
          </a>
        </p>
      </section>

      <Playground key={tried?.nonce ?? 0} initialCode={tried?.code} />

      <section id="docs" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-8">
        <h2 className="text-3xl font-bold sm:text-4xl">Documentation</h2>
        <p className="mt-4 max-w-3xl text-base leading-7 text-muted-foreground">
          NafiLanguage ekta dynamically typed toy programming language. Ekta moja theke er shuru, ar
          eta Node.js (JavaScript) diye lekha.
        </p>

        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
          {DOC_SECTIONS.map((section) => (
            <article
              key={section.id}
              id={section.id}
              className="min-w-0 scroll-mt-8 border-t border-doc-rule pt-4"
            >
              <h3 className="text-base font-medium text-muted-foreground">{section.title}</h3>
              <Description text={section.description} />
              <CodeBlock
                code={section.code}
                copy
                onTry={() => handleTry(section.code)}
                className="mt-6 rounded-none bg-editor px-3 py-3 text-foreground"
              />
            </article>
          ))}
        </div>
      </section>

      <footer className="border-t border-border px-4 py-8 text-center text-sm text-subtle-foreground">
        <p>
          Made with ❤️ for{" "}
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-primary hover:text-primary-hover"
          >
            @nafi
          </a>
        </p>
        <a
          href={GITHUB_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Nafi er GitHub"
          className="mt-3 inline-flex text-muted-foreground transition-colors hover:text-primary"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" aria-hidden="true">
            <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.15-1.18 3.15-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
          </svg>
        </a>
        <p className="mt-3">NafiLanguage — Nijer bhasha, nijer niyom, nijer code. Shob kichu nijer moto baniye neya.</p>
      </footer>
    </main>
  );
}
