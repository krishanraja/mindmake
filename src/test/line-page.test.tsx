import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Line, { LINE_COPY } from "@/pages/Line";
import Privacy from "@/pages/Privacy";
import { LINE_CONSENT_VERSION, type LineView } from "../../supabase/functions/mindmake-line/core";

/**
 * A leader's private page (/line): before they agree, once they have, and with
 * lines to answer. Opening it only looks. The words and numbers are made up;
 * the numbers are from the range Ofcom keeps for drama.
 */

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
vi.mock("@/components/mindmake/MindmakeShell", () => ({ MindmakeShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));

const KEY = "f7f8ce98-76a3-49a4-bf73-f96735d60589.1900000000.abc";
const view = (change: Partial<LineView> = {}): LineView => ({
  success: true, consented: true, expiresAt: "2027-02-25T12:00:00+00:00", phone: "+44 7700 900000", offersWhatsapp: true, whatsapp: "+44 7700 900001", lines: [], ...change,
});
const first = { id: "1", line: "I say no before I say yes.", state: "proposed" as const };
const second = { id: "2", line: "I read it aloud.", state: "proposed" as const };
const reply = (value: unknown) => invoke.mockResolvedValueOnce({ data: value, error: null });
const refusal = (status: number, error: string) =>
  invoke.mockResolvedValueOnce({ data: null, error: Object.assign(new Error(error), { context: new Response(JSON.stringify({ success: false, error }), { status }) }) });

const open = (hash = `#${KEY}`) => {
  window.history.replaceState(null, "", `/line${hash}`);
  return render(<MemoryRouter initialEntries={["/line"]}><Line /></MemoryRouter>);
};
const heading = (name: string) => screen.findByRole("heading", { level: 1, name });
const button = (name: string) => screen.getByRole("button", { name });
const actions = () => invoke.mock.calls.map(([name]) => String(name).split("action=")[1]);

beforeEach(() => invoke.mockReset());
afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
});

describe("the link", () => {
  it("only looks when it opens, and the key leaves the address bar", async () => {
    reply(view({ lines: [first] }));
    open();
    await heading(LINE_COPY.lineTitle);
    expect(invoke.mock.calls).toEqual([["mindmake-line?action=view", { body: { token: KEY } }]]);
    expect(window.location.href).not.toContain("abc");
  });

  it("says plainly when it is incomplete, closed or cannot be opened", async () => {
    open("");
    await heading(LINE_COPY.incompleteTitle);
    expect(invoke).not.toHaveBeenCalled();
    cleanup();
    refusal(410, "link_expired");
    open();
    await heading(LINE_COPY.closedTitle);
    cleanup();
    refusal(404, "not_found");
    open();
    await heading(LINE_COPY.unreachableTitle);
    reply(view());
    fireEvent.click(button(LINE_COPY.tryAgain));
    await heading(LINE_COPY.ringTitle);
  });
});

describe("before agreeing", () => {
  it("says everything a leader needs to know, and gives no number yet", async () => {
    reply(view({ consented: false, phone: "", whatsapp: "" }));
    open();
    await heading(LINE_COPY.agreeTitle);
    const words = document.body.textContent ?? "";
    for (const said of ["software, not to a person", "not recorded", "keeps that written record for 30 days", "We can read it until then", "ElevenLabs", "Anthropic", "Twilio", "Meta", "the lines you choose to keep", "wait on this page for your answer", "Delete everything", "25 February 2027"]) expect(words).toContain(said);
    expect(screen.queryByRole("link", { name: /Ring/ })).toBeNull();
  });

  it("says nothing about WhatsApp until it is offered", async () => {
    reply(view({ consented: false, offersWhatsapp: false, phone: "", whatsapp: "" }));
    open();
    await heading(LINE_COPY.agreeTitle);
    expect(document.body.textContent).not.toMatch(/WhatsApp|Meta/);
  });

  it("takes one number and one press, and asks for the country code first", async () => {
    reply(view({ consented: false, phone: "", whatsapp: "" }));
    open();
    await heading(LINE_COPY.agreeTitle);
    const box = screen.getByLabelText(LINE_COPY.phoneLabel);
    fireEvent.change(box, { target: { value: "07700 900123" } });
    fireEvent.click(button(LINE_COPY.agree));
    expect(await screen.findByText(LINE_COPY.phoneInvalid)).toBeVisible();
    expect(actions()).toEqual(["view"]);
    fireEvent.change(box, { target: { value: "+44 7700 900123" } });
    reply(view());
    fireEvent.click(button(LINE_COPY.agree));
    expect(await heading(LINE_COPY.ringTitle)).toHaveFocus();
    expect(invoke.mock.calls[1]).toEqual(["mindmake-line?action=accept", { body: { token: KEY, phone: "+44 7700 900123", consent: LINE_CONSENT_VERSION } }]);
  });
});

describe("after agreeing", () => {
  it("shows the number and WhatsApp, and hides whichever is empty", async () => {
    reply(view());
    open();
    await heading(LINE_COPY.ringTitle);
    expect(screen.getByRole("link", { name: LINE_COPY.ring("+44 7700 900000") })).toHaveAttribute("href", "tel:+447700900000");
    expect(screen.getByRole("link", { name: LINE_COPY.whatsapp })).toHaveAttribute("href", "https://wa.me/447700900001");
    cleanup();
    reply(view({ whatsapp: "" }));
    open();
    await heading(LINE_COPY.ringTitle);
    expect(screen.queryByRole("link", { name: LINE_COPY.whatsapp })).toBeNull();
    cleanup();
    reply(view({ phone: "", whatsapp: "" }));
    open();
    expect(await screen.findByText(LINE_COPY.noNumber)).toBeVisible();
  });

  it("looks for the lines when asked, and says when there are none yet", async () => {
    reply(view());
    open();
    await heading(LINE_COPY.ringTitle);
    reply(view());
    fireEvent.click(button(LINE_COPY.look));
    expect(await screen.findByText(LINE_COPY.none)).toBeVisible();
    reply(view({ lines: [first] }));
    fireEvent.click(button(LINE_COPY.look));
    await heading(LINE_COPY.lineTitle);
    expect(screen.queryByText(LINE_COPY.none)).toBeNull();
  });

  it("lets a mistyped number be put right", async () => {
    reply(view());
    open();
    await heading(LINE_COPY.ringTitle);
    fireEvent.click(button(LINE_COPY.otherNumber));
    await heading(LINE_COPY.agreeTitle);
    expect(actions()).toEqual(["view"]);
  });
});

describe("with lines", () => {
  it("shows one at a time, then the ones kept, one press each", async () => {
    reply(view({ lines: [first, second] }));
    open();
    await heading(LINE_COPY.lineTitle);
    expect(screen.getByText(first.line, { selector: "blockquote" })).toBeVisible();
    expect(screen.queryByText(second.line, { selector: "blockquote" })).toBeNull();
    reply(view({ lines: [{ ...first, state: "kept" }, second] }));
    fireEvent.click(button(LINE_COPY.keep));
    expect(await screen.findByText(second.line, { selector: "blockquote" })).toBeVisible();
    reply(view({ lines: [{ ...first, state: "kept" }] }));
    fireEvent.click(button(LINE_COPY.leaveOut));
    expect(await heading(LINE_COPY.keptTitle)).toHaveFocus();
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(screen.getByText(first.line)).toBeVisible();
    expect(invoke.mock.calls.slice(1).map(([, { body }]) => body)).toEqual([
      { token: KEY, lineId: "1", answer: "keep" },
      { token: KEY, lineId: "2", answer: "leave_out" },
    ]);
  });

  it("changes a line, says what to take out when it is refused, and keeps the draft", async () => {
    reply(view({ lines: [first] }));
    open();
    await heading(LINE_COPY.lineTitle);
    fireEvent.click(button(LINE_COPY.change));
    const box = screen.getByRole("textbox", { name: LINE_COPY.editLabel });
    expect(box).toHaveFocus();
    expect(screen.queryByRole("button", { name: LINE_COPY.keep })).toBeNull();
    fireEvent.change(box, { target: { value: "ana@example.com" } });
    refusal(422, "line_refused");
    fireEvent.click(button(LINE_COPY.keepMine));
    expect(await screen.findByText(LINE_COPY.refused)).toBeVisible();
    expect(box).toHaveValue("ana@example.com");
    fireEvent.change(box, { target: { value: "I say no first." } });
    reply(view({ lines: [{ ...first, line: "I say no first.", state: "kept" }] }));
    fireEvent.click(button(LINE_COPY.keepMine));
    await heading(LINE_COPY.keptTitle);
    expect(invoke.mock.calls[2][1].body).toEqual({ token: KEY, lineId: "1", answer: "change", words: "I say no first." });
  });

  it("opens a kept line again, so one kept on the phone can be put right", async () => {
    reply(view({ lines: [{ ...first, state: "kept" }] }));
    open();
    await heading(LINE_COPY.keptTitle);
    fireEvent.click(button(LINE_COPY.reopen));
    await heading(LINE_COPY.lineTitle);
    reply(view());
    fireEvent.click(button(LINE_COPY.leaveOut));
    expect(await screen.findByText(LINE_COPY.keptNone)).toBeVisible();
  });

  it("gives a leader with lines a way to ring again", async () => {
    reply(view({ lines: [{ ...first, state: "kept" }] }));
    open();
    await heading(LINE_COPY.keptTitle);
    expect(screen.getByRole("link", { name: LINE_COPY.ring("+44 7700 900000") })).toBeVisible();
  });

  it("asks once before it deletes everything, and says what is left elsewhere", async () => {
    reply(view({ lines: [{ ...first, state: "kept" }] }));
    open();
    await heading(LINE_COPY.keptTitle);
    fireEvent.click(button(LINE_COPY.deleteAll));
    fireEvent.click(button(LINE_COPY.back));
    fireEvent.click(button(LINE_COPY.deleteAll));
    expect(screen.getByText(LINE_COPY.deleteAsk)).toBeVisible();
    expect(actions()).toEqual(["view"]);
    reply({ success: true, closed: true });
    fireEvent.click(button(LINE_COPY.deleteYes));
    await heading(LINE_COPY.deletedTitle);
    expect(screen.getByText(/ElevenLabs deletes its written record/)).toBeVisible();
    expect(actions()).toEqual(["view", "close"]);
    expect(document.body.textContent).not.toContain(first.line);
  });

  it("a press that does not arrive says so and loses nothing", async () => {
    reply(view({ lines: [first] }));
    open();
    await heading(LINE_COPY.lineTitle);
    invoke.mockRejectedValueOnce(new Error("offline"));
    fireEvent.click(button(LINE_COPY.keep));
    await waitFor(() => expect(screen.getByRole("alert")).toHaveTextContent(LINE_COPY.failed));
    expect(screen.getByText(first.line, { selector: "blockquote" })).toBeVisible();
  });
});

describe("the words", () => {
  const all = Object.values(LINE_COPY).flatMap((value) => typeof value === "function" ? (value as (input: never) => string | string[])("9" as never) : [value]).join("\n");
  it("use none of the words a stranger should not meet, no dash and no price", () => {
    expect(all).not.toMatch(/chatbot|prompt|token|\bdata\b|[\u2013\u2014]|[£$€]/i);
  });
});

describe("the privacy page", () => {
  it("says what the line keeps, for how long, and who can read it", () => {
    render(<MemoryRouter><Privacy /></MemoryRouter>);
    const words = document.body.textContent ?? "";
    for (const said of ["13. The line you can ring or message", "keeps that written record for 30 days", "can read it until then", "ElevenLabs", "Twilio"]) expect(words).toContain(said);
  });
});
