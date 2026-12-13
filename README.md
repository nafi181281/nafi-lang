# NafiLanguage

Banglish e lekha ekta mojar toy programming language, ar tar website (Playground + Documentation).

```
ki obostha nafi
  nafi dhor naam = "Nafi";
  bol nafi "Ki obostha", naam;
jai nafi
```

## Ki ki ache

| Folder               | Ki                                                                        |
| -------------------- | ------------------------------------------------------------------------- |
| `packages/nafilang/` | Interpreter — alada Node.js package (tokenizer, parser, interpreter, CLI) |
| `src/`               | Website — hero, Playground, Documentation, Source page                    |

Website er Playground ar terminal er CLI, dui jaygatei **ekoi interpreter** chole.

## Website localhost e chalano

Node.js 20.19 ba tar porer version lagbe.

```sh
npm install
npm run dev
```

Tarpor terminal e je link dekhabe (shadharonoto http://localhost:8080) sheta browser e kholo.

Test chalate: `npm test`

## CLI (terminal theke `.nafi` file chalano)

Project folder theke, kono install chhara:

```sh
node packages/nafilang/bin/nafilang.js packages/nafilang/examples/hello.nafi
```

Pura computer e `nafilang` command hishebe install korte:

```sh
npm i -g ./packages/nafilang
nafilang packages/nafilang/examples/hello.nafi
nafilang --version
```

(Package ta npm registry te publish kora nei, tai folder theke install korte hoy.)

## Nijer JavaScript code theke bebohar

```js
import { run, NafiError } from "nafilang";

try {
  const { output } = run(`ki obostha nafi bol nafi 1 + 2; jai nafi`);
  console.log(output); // ["3"]
} catch (error) {
  if (error instanceof NafiError) console.error(error.message);
}
```

## Keyword er talika

| Kaj                   | Keyword                                    |
| --------------------- | ------------------------------------------ |
| Program shuru / shesh | `ki obostha nafi` / `jai nafi`             |
| Variable dhora        | `nafi dhor`                                |
| Print                 | `bol nafi`                                 |
| true / false / null   | `thik` / `bhul` / `faka`                   |
| if / else if / else   | `jodi nafi` / `nahole nafi` / `noyto nafi` |
| while loop            | `joto khon nafi`                           |
| break / continue      | `thama nafi` / `porer ta dekh nafi`        |

Aro ache: number, string (`"..."` ar `'...'`), `+ - * / %`, bracket, `= += -= *= /=`,
`== != < > <= >=`, `&& || !`, `{ }` block scope, `//` ar `/* */` comment.
`ki obostha nafi` er age ar `jai nafi` er pore ja lekha thake, shob badh jay.

## Built with

- Node.js (interpreter, kono dependency nei)
- TanStack Start, React, TypeScript, Tailwind CSS (website)
