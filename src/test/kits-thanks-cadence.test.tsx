import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it, vi } from "vitest";
import Kits from "@/pages/Kits";
import { kits } from "@/content/kits";
import { PUBLICATION_CADENCE } from "@/lib/offer";
import { resetReadLine } from "@/lib/publicationGate";

/**
 * The brain module thank-you page offers the publication. Its cadence is a
 * promise of a weekly email, so it shows only while Brain Food is really
 * sending (M7, src/lib/publicationGate.ts). Synthetic clock only.
 */

const slug = kits[0].slug;
const thanks = (state = "sent", token = "local") => {
  sessionStorage.setItem(`kit-return:${slug}`, JSON.stringify({ requestId: "local", sessionId: "cs_test_synthetic", created: Date.now() }));
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ state })));
  return render(
    <MemoryRouter initialEntries={[`/brain-modules/${slug}?checkout=success#return=${token}`]}>
      <Routes>
        <Route path="/brain-modules/:slug" element={<Kits />} />
      </Routes>
    </MemoryRouter>,
  );
};

afterEach(() => {
  cleanup();
  sessionStorage.clear();
  vi.unstubAllGlobals();
  resetReadLine();
});

describe("the brain module thank-you page", () => {
  it("states no cadence while Brain Food is not sending", async () => {
    resetReadLine(null);
    thanks();
    await screen.findByText("ORDER CONFIRMED");
    expect(document.querySelector(".kit-thanks-media .kit-label")?.textContent).toBe("FREE");
    expect(screen.queryByText(new RegExp(PUBLICATION_CADENCE, "i"))).toBeNull();
  });

  it("states the cadence while Brain Food is sending", async () => {
    resetReadLine({ sending: true, last_brain_food_sent: new Date(Date.now() - 864e5).toISOString() });
    thanks();
    await screen.findByText("ORDER CONFIRMED");
    expect(document.querySelector(".kit-thanks-media .kit-label")?.textContent).toBe(`FREE · ${PUBLICATION_CADENCE}`);
  });
});

it("never confirms from a redirect alone or a different checkout", async () => {
  thanks("sent", "wrong");
  await screen.findByText(/can’t confirm delivery/);
  expect(screen.queryByText("ORDER CONFIRMED")).toBeNull();
  expect(fetch).not.toHaveBeenCalled();
});

it("checks a pending receipt again without opening another checkout", async () => {
  thanks("pending");
  const retry = await screen.findByText("Check again");
  expect(screen.queryByText("ORDER CONFIRMED")).toBeNull();
  vi.mocked(fetch).mockResolvedValueOnce(Response.json({ state: "sent" }));
  fireEvent.click(retry);
  await screen.findByText("ORDER CONFIRMED");
  expect(fetch).toHaveBeenCalledTimes(2);
  for (const [, init] of vi.mocked(fetch).mock.calls) expect(JSON.parse(String(init?.body)).action).toBe("receipt");
});

it("does not promise a delivery after a refund", async () => {
  thanks("refunded");
  await screen.findByText("Order refunded");
  expect(screen.queryByText("ORDER CONFIRMED")).toBeNull();
});

it("separates a recorded order from an email handoff, even after a failed recheck", async () => {
  thanks("recorded");
  await screen.findByText("We have your order.");
  expect(screen.queryByText("ORDER CONFIRMED")).toBeNull();
  const retry = screen.getByRole("button", { name: "Check again" });
  retry.focus();
  vi.mocked(fetch).mockRejectedValueOnce(new Error("offline"));
  fireEvent.click(retry);
  await screen.findByText(/couldn’t refresh/);
  expect(retry).toHaveFocus();
  expect(screen.getByText("We have your order.")).toBeVisible();
  vi.mocked(fetch).mockResolvedValueOnce(Response.json({ state: "refunded" }));
  fireEvent.click(retry);
  await screen.findByText("Order refunded");
  expect(screen.queryByText("ORDER CONFIRMED")).toBeNull();
});

it("offers help instead of a dead retry when the tab cannot identify the order", async () => {
  thanks("sent", "unrelated");
  await screen.findByText(/can’t confirm delivery/);
  expect(screen.queryByRole("button", { name: "Check again" })).toBeNull();
  expect(document.querySelector(".kit-thanks a[href^='mailto:']")).not.toBeNull();
  expect(fetch).not.toHaveBeenCalled();
});

it("never promises a module when the email only explains a repeat claim", async () => {
  thanks("repeat");
  await screen.findByText("About your free brain module");
  expect(screen.getByText(/already used it/)).toBeVisible();
  expect(screen.queryByText("ORDER CONFIRMED")).toBeNull();
  expect(screen.queryByText("Check again")).toBeNull();
});
