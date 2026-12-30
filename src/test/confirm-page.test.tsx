import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import Confirm, {
  CONFIRM_ACTION,
  CONFIRM_DONE,
  CONFIRM_EXPIRED,
  CONFIRM_FAILED,
  CONFIRM_FINISHING,
  CONFIRM_INCOMPLETE,
  CONFIRM_REFUSED,
  CONFIRM_RETRY_MS,
  CONFIRM_TITLE,
  parseConfirmFragment,
  CONFIRM_RETRY_ATTEMPTS,
} from "@/pages/Confirm";
import { HANDOFF_COPY, HANDOFF_TRIGGER } from "@/content/handoff";
import { LINE_OFFER_LABEL, LINE_OFFER_NOTE } from "@/components/mindmake/leadDelivery";
import { LINE_OFFER_LABEL as EMAIL_LINE_OFFER_LABEL, LINE_OFFER_NOTE as EMAIL_LINE_OFFER_NOTE } from "../../supabase/functions/submit-mindmake-brief/core";

/**
 * The confirm link (the owner's ruling, 2026-12-17): the email carries
 * /confirm#r=<request>&e=<email>&c=<code>[&ti=<id>&tl=<label>]. One press
 * confirms. Never on load, because email systems open links to scan them, and
 * the fragment leaves the address bar as soon as it is read.
 */

const { invoke } = vi.hoisted(() => ({ invoke: vi.fn() }));
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke } } }));
vi.mock("@/components/mindmake/MindmakeShell", () => ({ MindmakeShell: ({ children }: { children: React.ReactNode }) => <div>{children}</div> }));

const REQUEST = "f7f8ce98-76a3-49a4-bf73-f96735d60589";
const ID = "a".repeat(64);
const LABEL = "Clients can now picture the result before they call us";
const fragment = `#r=${REQUEST}&e=${encodeURIComponent("Ana.Rossi@Example.com")}&c=123456&ti=${ID}&tl=${encodeURIComponent(LABEL)}`;

const confirmed = { version: 2, success: true, status: "confirmed", leadId: "lead-1", visitorDelivery: "queued", operatorDelivery: "queued", publicationInterestRecorded: false };
const refusal = (status: number, error: string) => ({
  data: null,
  error: Object.assign(new Error(error), { context: new Response(JSON.stringify({ success: false, error }), { status }) }),
});

const open = (hash = fragment) => {
  window.history.replaceState(null, "", `/confirm${hash}`);
  return render(<MemoryRouter initialEntries={["/confirm"]}><Confirm /></MemoryRouter>);
};

beforeEach(() => invoke.mockReset());
afterEach(() => {
  cleanup();
  vi.useRealTimers();
  window.history.replaceState(null, "", "/");
});

describe("the link", () => {
  it("reads the request, the address, the code and a signed choice", () => {
    expect(parseConfirmFragment(fragment)).toEqual({
      requestId: REQUEST, email: "ana.rossi@example.com", code: "123456", tailored: { id: ID, label: LABEL },
    });
  });

  it("refuses a link missing any part, and drops a choice of the wrong shape", () => {
    expect(parseConfirmFragment(`#r=${REQUEST}&e=a%40b.co`)).toBeNull();
    expect(parseConfirmFragment(`#r=${REQUEST}&e=a%40b.co&c=12345`)).toBeNull();
    expect(parseConfirmFragment(`#e=a%40b.co&c=123456`)).toBeNull();
    expect(parseConfirmFragment(`#r=${REQUEST}&e=a%40b.co&c=123456&ti=short&tl=x`)).toEqual({ requestId: REQUEST, email: "a@b.co", code: "123456" });
  });
});

describe("the page", () => {
  it("never confirms on load, and clears the code from the address bar at once", async () => {
    open();
    expect(await screen.findByRole("heading", { name: CONFIRM_TITLE })).toBeVisible();
    expect(screen.getByText("One press and your brief is on its way to ana.rossi@example.com.")).toBeVisible();
    expect(invoke).not.toHaveBeenCalled();
    expect(window.location.hash).toBe("");
    expect(window.location.href).not.toContain("123456");
  });

  it("offers the private line after a confirmed brief only when the server hands back our own link (Krish, 2026-12-30)", async () => {
    const link = "https://mindmake.co/line#abc.1798761600.def";
    invoke.mockResolvedValue({ data: { ...confirmed, lineLink: link }, error: null });
    open();
    fireEvent.click(await screen.findByRole("button", { name: new RegExp(CONFIRM_ACTION) }));
    const offer = await screen.findByRole("link", { name: new RegExp(LINE_OFFER_LABEL.replace("?", "\\?")) });
    expect(offer).toHaveAttribute("href", "/line#abc.1798761600.def");
    expect(screen.getByText(LINE_OFFER_NOTE)).toBeVisible();
    cleanup();
    for (const lineLink of [undefined, "https://example.com/line#abc", "https://mindmake.co/line#"]) {
      invoke.mockResolvedValue({ data: { ...confirmed, ...(lineLink ? { lineLink } : {}) }, error: null });
      open();
      fireEvent.click(await screen.findByRole("button", { name: new RegExp(CONFIRM_ACTION) }));
      expect(await screen.findByText(CONFIRM_DONE)).toBeVisible();
      expect(screen.queryByText(LINE_OFFER_NOTE)).toBeNull();
      cleanup();
    }
  });

  it("says the same words on the page as in the brief email", () => {
    expect(LINE_OFFER_LABEL).toBe(EMAIL_LINE_OFFER_LABEL);
    expect(LINE_OFFER_NOTE).toBe(EMAIL_LINE_OFFER_NOTE);
  });

  it("confirms on one press with the exact version 2 body, then says the brief is on its way", async () => {
    invoke.mockResolvedValue({ data: confirmed, error: null });
    open();
    fireEvent.click(await screen.findByRole("button", { name: new RegExp(CONFIRM_ACTION) }));
    expect(await screen.findByText(CONFIRM_DONE)).toBeVisible();
    expect(invoke).toHaveBeenCalledWith("submit-mindmake-brief", {
      body: { version: 2, action: "confirm", requestId: REQUEST, contact: { email: "ana.rossi@example.com" }, code: "123456", tailored: { id: ID, label: LABEL } },
    });
    expect(screen.queryByRole("button", { name: new RegExp(CONFIRM_ACTION) })).toBeNull();
  });

  it("sends an expired link back to the start", async () => {
    invoke.mockResolvedValue(refusal(410, "verification_expired"));
    open();
    fireEvent.click(await screen.findByRole("button", { name: new RegExp(CONFIRM_ACTION) }));
    expect(await screen.findByText(new RegExp(CONFIRM_EXPIRED))).toBeVisible();
    expect(screen.getByRole("link", { name: "Start again" })).toHaveAttribute("href", "/?start=1");
  });

  it("offers a person for a refused or locked link", async () => {
    invoke.mockResolvedValue(refusal(429, "verification_locked"));
    open();
    fireEvent.click(await screen.findByRole("button", { name: new RegExp(CONFIRM_ACTION) }));
    expect(await screen.findByText(CONFIRM_REFUSED)).toBeVisible();
    expect(document.querySelector(".mm-handoff")).not.toBeNull();
  });

  it("waits for a brief still being finished, then confirms", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    invoke.mockResolvedValueOnce(refusal(409, "request_in_progress")).mockResolvedValue({ data: confirmed, error: null });
    open();
    fireEvent.click(await screen.findByRole("button", { name: new RegExp(CONFIRM_ACTION) }));
    expect(await screen.findByRole("button", { name: new RegExp(CONFIRM_FINISHING) })).toBeDisabled();
    await act(async () => { await vi.advanceTimersByTimeAsync(CONFIRM_RETRY_MS); });
    await waitFor(() => expect(screen.getByText(CONFIRM_DONE)).toBeVisible());
    expect(invoke).toHaveBeenCalledTimes(2);
  });

  it("does not say the brief is on its way when its email was refused, and tries again on a second press", async () => {
    invoke.mockResolvedValueOnce({ data: { ...confirmed, visitorDelivery: "failed" }, error: null }).mockResolvedValue({ data: confirmed, error: null });
    open();
    const button = () => screen.getByRole("button", { name: new RegExp(CONFIRM_ACTION) });
    await waitFor(() => expect(button()).toBeEnabled());
    fireEvent.click(button());
    expect(await screen.findByText(CONFIRM_FAILED)).toBeVisible();
    expect(screen.queryByText(CONFIRM_DONE)).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: HANDOFF_TRIGGER }));
    expect(screen.getByText(HANDOFF_COPY["delivery-failed"].sorry)).toBeVisible();
    // This page has no download, so the line that offers one is not said.
    expect(screen.queryByText(HANDOFF_COPY["delivery-failed"].aside)).toBeNull();
    fireEvent.click(button());
    expect(await screen.findByText(CONFIRM_DONE)).toBeVisible();
    expect(invoke).toHaveBeenCalledTimes(2);
  });

  it("does not hold back a good confirm because only the operator's notice was refused", async () => {
    invoke.mockResolvedValue({ data: { ...confirmed, operatorDelivery: "failed" }, error: null });
    open();
    fireEvent.click(await screen.findByRole("button", { name: new RegExp(CONFIRM_ACTION) }));
    expect(await screen.findByText(CONFIRM_DONE)).toBeVisible();
  });

  it("offers a person when the brief never finishes", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    invoke.mockImplementation(async () => refusal(409, "request_in_progress"));
    open();
    fireEvent.click(await screen.findByRole("button", { name: new RegExp(CONFIRM_ACTION) }));
    for (let attempt = 0; attempt < CONFIRM_RETRY_ATTEMPTS; attempt += 1) {
      await act(async () => { await vi.advanceTimersByTimeAsync(CONFIRM_RETRY_MS); });
    }
    expect(await screen.findByText(CONFIRM_FAILED)).toBeVisible();
    expect(screen.getByRole("button", { name: HANDOFF_TRIGGER })).toBeVisible();
  });

  it("says plainly when the link is incomplete, with nothing to press and a person to reach", async () => {
    open("#r=nope");
    expect(await screen.findByRole("alert")).toHaveTextContent(CONFIRM_INCOMPLETE);
    expect(within(screen.getByRole("alert")).getByRole("link")).toHaveAttribute("href", expect.stringMatching(/^mailto:/));
    expect(screen.queryByRole("button", { name: new RegExp(CONFIRM_ACTION) })).toBeNull();
  });
});
