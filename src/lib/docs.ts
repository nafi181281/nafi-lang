export interface DocSection {
  id: string;
  title: string;
  /** `backtick` er bhitorer lekha code hishebe dekhano hoy. */
  description: string;
  code: string;
}

export const GITHUB_URL = "https://github.com/nafi181281";

/**
 * "Source dekho" button ei link e jay. Repo toiri hole shudhu ei line ta bodlao,
 * jemon: "https://github.com/nafi181281/nafilang". Tar age porjonto profile e jay.
 */
export const SOURCE_REPO_URL = GITHUB_URL;

/** Hero te nije nije type hoy. */
export const HERO_SAMPLE = `ki obostha nafi
  bol nafi "Hello World, Nafi is here!";
jai nafi`;

export const PLAYGROUND_SAMPLE = `
ki obostha nafi
  bol nafi "Hello World";

  nafi dhor a = 3;
  nafi dhor b = 0;

  joto khon nafi (b < 5) {
    bol nafi b;

    jodi nafi (b == a) {
      bol nafi "b ar a shoman";
    } nahole nafi (b == 0) {
      bol nafi "b holo shunno";
    }

    b += 1;
  }
jai nafi
`;

export const DOC_SECTIONS: DocSection[] = [
  {
    id: "general",
    title: "General",
    description:
      "`ki obostha nafi` diye program shuru hoy ar shob program `jai nafi` diye shesh korte hobe. Er baire ja kichu lekha thakbe, shob badh jabe.",
    code: `Eta badh jabe

ki obostha nafi
  // Ekhane code lekho
  bol nafi "Ki obostha nafi!";
jai nafi

Etao badh jabe`,
  },
  {
    id: "variables",
    title: "Variables",
    description: "`nafi dhor` diye variable dhora (declare kora) jay.",
    code: `ki obostha nafi
  nafi dhor a = 10;
  nafi dhor b = "dui";
  nafi dhor c = 15;
  a = a + 1;
  b = 21;
  c *= 2;
  bol nafi a, b, c;
jai nafi`,
  },
  {
    id: "types",
    title: "Types",
    description:
      "Number ar string onno bhashar motoi. Khali (null) man bujhate `faka` lekho. `thik` ar `bhul` holo boolean man.",
    code: `ki obostha nafi
  nafi dhor a = 10;
  nafi dhor b = 10 + (15 * 20);
  nafi dhor c = "dui";
  nafi dhor d = 'ok';
  nafi dhor e = faka;
  nafi dhor f = thik;
  nafi dhor g = bhul;
  bol nafi a, b, c, d, e, f, g;
jai nafi`,
  },
  {
    id: "built-ins",
    title: "Built-ins",
    description: "Console e kichu print korte `bol nafi` bebohar koro.",
    code: `ki obostha nafi
  bol nafi "Hello World";
  nafi dhor a = 10;
  {
    nafi dhor b = 20;
    bol nafi a + b;
  }
  bol nafi 5, 'ok', faka, thik, bhul;
jai nafi`,
  },
  {
    id: "conditionals",
    title: "Conditionals",
    description:
      "NafiLanguage e if-else-if er shiri ache. Shorto `thik` hole `jodi nafi` block cholbe. Na hole porer `nahole nafi` block gulor moddhe jar shorto `thik`, sheta cholbe. Ar uporer shob shorto `bhul` hole shesh porjonto `noyto nafi` block cholbe.",
    code: `ki obostha nafi
  nafi dhor a = 10;
  jodi nafi (a < 20) {
    bol nafi "a 20 er cheye chhoto";
  } nahole nafi (a < 25) {
    bol nafi "a 25 er cheye chhoto";
  } noyto nafi {
    bol nafi "a 25 er shoman ba boro";
  }
jai nafi`,
  },
  {
    id: "loops",
    title: "Loops",
    description:
      "Shorto jotokkhon `thik` thake, `joto khon nafi` block er bhitorer kaj totokkhon cholte thake. Shorto `bhul` hoye gele loop theme jay ar loop er porer line theke abar cholte shuru kore. Loop bhangte `thama nafi` ar porer ghurnite chole jete `porer ta dekh nafi` bebohar koro.",
    code: `ki obostha nafi
  nafi dhor a = 0;
  joto khon nafi (a < 10) {
    a += 1;
    jodi nafi (a == 5) {
      bol nafi "bhitor theke bol nafi ", a;
      porer ta dekh nafi;
    }
    jodi nafi (a == 6) {
      thama nafi;
    }
    bol nafi a;
  }
  bol nafi "shesh";
jai nafi`,
  },
];
