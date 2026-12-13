import { describe, expect, it } from "vitest";

import { NafiError, run } from "../../packages/nafilang/src/index.js";
import { DOC_SECTIONS, HERO_SAMPLE, PLAYGROUND_SAMPLE } from "@/lib/docs";

const out = (body: string) => run(`ki obostha nafi\n${body}\njai nafi`).output;

describe("NafiLanguage", () => {
  it("ignores everything outside ki obostha nafi ... jai nafi", () => {
    expect(run(`bol nafi 1;\nki obostha nafi\nbol nafi 2;\njai nafi\nbol nafi 3;`).output).toEqual([
      "2",
    ]);
  });

  it("requires the program start and end", () => {
    expect(() => run(`bol nafi 1; jai nafi`)).toThrow(/ki obostha nafi/);
    expect(() => run(`ki obostha nafi bol nafi 1;`)).toThrow(/jai nafi/);
  });

  it("declares variables with nafi dhor and supports compound assignment", () => {
    expect(
      out(`nafi dhor a = 10; nafi dhor b = "dui"; nafi dhor c = 15;
           a = a + 1; b = 21; c *= 2; a -= 1; c /= 3; c += 5;
           bol nafi a, b, c;`),
    ).toEqual(["10 21 15"]);
  });

  it("prints thik, bhul and faka, numbers and both string quote styles", () => {
    expect(out(`bol nafi 5, 'ok', "ji", faka, thik, bhul;`)).toEqual(["5 ok ji faka thik bhul"]);
    expect(out(`nafi dhor x; bol nafi x;`)).toEqual(["faka"]);
  });

  it("does arithmetic with precedence and parentheses", () => {
    expect(out(`bol nafi 10 + (15 * 20), 2 + 3 * 4, (2 + 3) * 4, 7 % 3, "a" + 1;`)).toEqual([
      "310 14 20 1 a1",
    ]);
  });

  it("evaluates comparisons and logical operators", () => {
    expect(out(`bol nafi 1 < 2, 2 <= 1, 3 == 3, 3 != 3, thik && bhul, bhul || thik;`)).toEqual([
      "thik bhul thik bhul bhul thik",
    ]);
  });

  it("runs the jodi / nahole / noyto ladder", () => {
    const ladder = (a: number) =>
      out(`nafi dhor a = ${a};
           jodi nafi (a < 20) { bol nafi "ek"; }
           nahole nafi (a < 25) { bol nafi "dui"; }
           noyto nafi { bol nafi "tin"; }`);
    expect(ladder(10)).toEqual(["ek"]);
    expect(ladder(22)).toEqual(["dui"]);
    expect(ladder(30)).toEqual(["tin"]);
  });

  it("loops with joto khon nafi, thama nafi and porer ta dekh nafi", () => {
    const loops = DOC_SECTIONS.find((s) => s.id === "loops");
    expect(run(loops?.code ?? "").output).toEqual([
      "1",
      "2",
      "3",
      "4",
      "bhitor theke bol nafi  5",
      "shesh",
    ]);
  });

  it("keeps block variables inside their block", () => {
    expect(out(`nafi dhor a = 10; { nafi dhor b = 20; bol nafi a + b; }`)).toEqual(["30"]);
    expect(() => out(`{ nafi dhor b = 20; } bol nafi b;`)).toThrow(NafiError);
  });

  it("reports clear errors with the line number", () => {
    expect(() => out(`bol nafi x;`)).toThrow(
      "Line 2: Ei variable koi paili nafi? 'x' ke chini-i to na!",
    );
    expect(() => out(`nafi dhor a = 1; nafi dhor a = 2;`)).toThrow(/agei dhora ache/);
    expect(() => out(`bol nafi 1 / 0;`)).toThrow(
      "Shunno diye bhag korte chas nafi? Matha thik ache to?",
    );
    expect(() => out(`bol nafi faka + 1;`)).toThrow(/hisab hoy na/);
    expect(() => out(`bol nafi 1`)).toThrow(/';'/);
    expect(() => out(`bol nafi 1 +;`)).toThrow("E ki korli nafi! 🤦‍♂️ Line 2 e jhamela pakaichish.");
    expect(() => out(`thama nafi;`)).toThrow(/loop er bhitore/);
    expect(() => out(`bol nafi "khola;`)).toThrow(/bondho kora hoyni/);
  });

  it("stops a loop that never ends", () => {
    expect(() =>
      run(`ki obostha nafi joto khon nafi (thik) { } jai nafi`, { maxLoopIterations: 50 }),
    ).toThrow(/thamchei na/);
  });

  it("runs every example shown on the site and each one prints something", () => {
    for (const code of [HERO_SAMPLE, PLAYGROUND_SAMPLE, ...DOC_SECTIONS.map((s) => s.code)]) {
      expect(run(code).output.length).toBeGreaterThan(0);
    }
    const section = (id: string) => DOC_SECTIONS.find((s) => s.id === id)?.code ?? "";
    expect(run(section("variables")).output).toEqual(["11 21 30"]);
    expect(run(section("types")).output).toEqual(["10 310 dui ok faka thik bhul"]);
  });
});
