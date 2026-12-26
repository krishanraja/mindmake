import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { addressOf, checkDraft, isInside, startDraft, type AnswerKit } from "../../scripts/answer-from-kit.mjs";
import { ANSWER_LIST_PATH, answerJsonLd, answerList, parseAnswerFile } from "@/lib/answerFormat";
import { answers } from "@/lib/answers";

/**
 * The step from an approved kit to an answer page, and the list the growth
 * engine reads. Every kit here is invented: a real one is private and never
 * enters this repository.
 */

const ROOT = resolve(__dirname, "../..");
const read = (path: string) => readFileSync(resolve(ROOT, path), "utf8").replaceAll("\r\n", "\n");
const QUESTION = "how does an invented lighthouse choose its lamp";
const kit: AnswerKit = {
  v: 1,
  product_slug: "mindmake",
  question: QUESTION,
  title: "How does an invented lighthouse choose its lamp",
  h2s: ["Which lamp suits a small lighthouse", "Who decides"],
  target: { kind: "new_page", url: null, host: "mindmake.co", suggested_path: "/answers/how-does-an-invented-lighthouse-choose-its-lamp" },
};
const slug = "how-does-an-invented-lighthouse-choose-its-lamp";
const withTarget = (target: Partial<AnswerKit["target"]>): AnswerKit => ({ ...kit, target: { ...kit.target, ...target } });
const say = (count: number) => Array.from({ length: count }, () => "lamp").join(" ");
const finished = (length = 50) => startDraft(kit, "2026-12-26")
  .replace(/TO WRITE: 40 to 60 words[^"]*/, `${say(length - 20)}. ${say(20)}.`)
  .replace('category: "TO WRITE"', "category: strategy")
  .replaceAll("TO WRITE", "Invented words.");
const later = finished().replace('published_at: "2026-12-26"', 'published_at: "2026-12-26"\nupdated_at: "2027-01-04"');

describe("the address a kit names", () => {
  it("is the answer page the kit suggests, or the one it targets", () => {
    expect(addressOf(kit)).toEqual({ slug, isNew: true });
    expect(addressOf(withTarget({ kind: "update_page", url: `https://mindmake.co/answers/${slug}`, suggested_path: null }))).toEqual({ slug, isNew: false });
  });

  it("is refused when it is not a plain answer page on this site", () => {
    const refused = [
      withTarget({ kind: "off_site_only", suggested_path: null }),
      withTarget({ kind: "something_new" }),
      withTarget({ host: "example.com" }),
      withTarget({ suggested_path: null }),
      withTarget({ suggested_path: "/ai-brain" }),
      withTarget({ suggested_path: "/answers/../../secrets" }),
      withTarget({ url: `http://mindmake.co/answers/${slug}` }),
      withTarget({ url: `https://example.com/answers/${slug}` }),
      withTarget({ url: `https://mindmake.co/answers/${slug}?draft=1` }),
      { ...kit, product_slug: "ctrl" },
      { ...kit, v: 2 },
      { ...kit, question: "two\nlines: here" },
    ];
    for (const one of refused) expect(() => addressOf(one), JSON.stringify(one.target)).toThrow();
  });
});

describe("the draft", () => {
  it("starts with the kit's question, address, title and headings, and nothing invented", () => {
    const draft = startDraft(kit, "2026-12-26");
    expect(draft).toContain(`target_query: "${QUESTION}"`);
    expect(draft).toContain(`slug: "${slug}"`);
    for (const h2 of kit.h2s) expect(draft).toContain(`## ${h2}`);
    expect(() => checkDraft(kit, draft, null)).toThrow("TO WRITE");
  });

  it("is filed at the kit's address once it is finished", () => {
    expect(checkDraft(kit, finished(), null)).toBe(slug);
  });

  it("is refused with other words for the question, another address, or an answer outside 40 to 60 words", () => {
    expect(() => checkDraft(kit, finished().replace(`target_query: "${QUESTION}"`, 'target_query: "which lamp"'), null)).toThrow("word for word");
    expect(() => checkDraft(kit, finished().replace(`slug: "${slug}"`, 'slug: "elsewhere"'), null)).toThrow();
    for (const length of [40, 60]) expect(checkDraft(kit, finished(length), null)).toBe(slug);
    for (const length of [39, 61]) expect(() => checkDraft(kit, finished(length), null)).toThrow("40 to 60");
  });

  it("is refused when the answer is not two or three sentences", () => {
    const sentences = (count: number) => finished().replace(`${say(30)}. ${say(20)}.`, Array.from({ length: count }, () => `${say(48 / count)}.`).join(" "));
    expect(checkDraft(kit, sentences(3), null)).toBe(slug);
    for (const count of [1, 4]) expect(() => checkDraft(kit, sentences(count), null)).toThrow("two or three");
  });

  it("never lands on a page already there, and changes one only with a later date", () => {
    expect(() => checkDraft(kit, finished(), finished())).toThrow("already");
    const update = withTarget({ kind: "update_page", url: `https://mindmake.co/answers/${slug}`, suggested_path: null });
    expect(() => checkDraft(update, later, null)).toThrow("not there");
    expect(() => checkDraft(update, finished(), finished())).toThrow("updated_at");
    expect(() => checkDraft(update, later, later)).toThrow("updated_at");
    expect(checkDraft(update, later, finished())).toBe(slug);
  });
});

describe("a kit's words stay out of this public repository and its logs", () => {
  const outside = mkdtempSync(join(tmpdir(), "kit-"));
  const file = (name: string, text: string) => { const path = join(outside, name); writeFileSync(path, text); return path; };
  const run = (...args: string[]) => {
    const { status, stdout, stderr } = spawnSync(process.execPath, ["scripts/answer-from-kit.mjs", ...args], { cwd: ROOT, encoding: "utf8" });
    return { status, said: stdout + stderr };
  };
  afterAll(() => rmSync(outside, { recursive: true, force: true }));

  it("refuses a kit or a draft kept inside it, a link to one included", () => {
    expect(isInside(ROOT, join(ROOT, "kit.json"))).toBe(true);
    expect(isInside(ROOT, join(outside, "kit.json"))).toBe(false);
    symlinkSync(ROOT, join(outside, "link"));
    expect(isInside(ROOT, join(outside, "link", "kit.json"))).toBe(true);
    const { status, said } = run("start", "--kit", file("kit.json", JSON.stringify(kit)), "--draft", "draft.md");
    expect(status).toBe(1);
    expect(said).toContain("the draft is private");
  });

  it("prints no word of the kit or the draft, whether it works or refuses", () => {
    const kitFile = file("kit.json", JSON.stringify(kit));
    const said = [
      run("start", "--kit", kitFile, "--draft", join(outside, "draft.md")),
      run("place", "--kit", kitFile, "--draft", join(outside, "draft.md")),
      run("place", "--kit", kitFile, "--draft", file("broken.md", finished().replace("claim:", "a secret lighthouse line"))),
      run("start", "--kit", file("torn.json", `{"question": "${QUESTION}"`), "--draft", join(outside, "other.md")),
      run("start", "--kit", file("away.json", JSON.stringify(withTarget({ host: "example.com" }))), "--draft", join(outside, "other.md")),
    ];
    expect(said.map(({ status }) => status)).toEqual([0, 1, 1, 1, 1]);
    for (const one of said) expect(one.said).not.toMatch(/lighthouse|lamp|example\.com/i);
  });
});

describe("the list of published pages", () => {
  const list = JSON.parse(read(`public${ANSWER_LIST_PATH}`)) as ReturnType<typeof answerList>;

  it("is what the generator writes now, and holds every answer page with its question word for word", () => {
    expect(list).toEqual(answerList(answers));
    expect(list.pages.map(({ url, question }) => `${url} ${question}`).sort())
      .toEqual(answers.map((answer) => `https://mindmake.co/answers/${answer.slug} ${answer.targetQuery}`).sort());
  });

  it("gives a go-live time only when one was read, and never makes one from the page's date", () => {
    for (const [at, page] of list.pages.entries()) expect(page.shipped_at, page.url).toBe(answers[at].liveAt ?? null);
    const one = (text: string) => answerList([parseAnswerFile(text, `${slug}.md`)]).pages[0].shipped_at;
    const live = (value: string) => finished().replace("category:", `live_at: "${value}"\ncategory:`);
    expect(one(finished())).toBeNull();
    expect(one(live("2026-12-27T09:12:00Z"))).toBe("2026-12-27T09:12:00Z");
    for (const guess of ["2026-12-27", "2026-12-27T09:12:00", "2026-13-40T09:12:00Z"]) expect(() => one(live(guess)), guess).toThrow("live_at");
  });
});

describe("a page's dates", () => {
  const page = parseAnswerFile(finished(), `${slug}.md`);
  const changed = parseAnswerFile(later, `${slug}.md`);
  const article = (one: typeof page) => (answerJsonLd(one)["@graph"] as Array<Record<string, unknown>>)[0];

  it("say when it was written and when its words last changed", () => {
    expect(article(page)).toMatchObject({ datePublished: "2026-12-26", dateModified: "2026-12-26" });
    expect(article(changed)).toMatchObject({ datePublished: "2026-12-26", dateModified: "2027-01-04" });
    expect(() => parseAnswerFile(later.replace("2027-01-04", "2026-12-26"), `${slug}.md`)).toThrow("updated_at");
  });
});
