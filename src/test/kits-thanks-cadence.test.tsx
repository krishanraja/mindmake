import { cleanup, render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, describe, expect, it } from "vitest";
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
const thanks = () =>
  render(
    <MemoryRouter initialEntries={[`/brain-modules/${slug}?checkout=success`]}>
      <Routes>
        <Route path="/brain-modules/:slug" element={<Kits />} />
      </Routes>
    </MemoryRouter>,
  );

afterEach(() => {
  cleanup();
  resetReadLine();
});

describe("the brain module thank-you page", () => {
  it("states no cadence while Brain Food is not sending", () => {
    resetReadLine(null);
    thanks();
    expect(document.querySelector(".kit-thanks-media .kit-label")?.textContent).toBe("FREE");
    expect(screen.queryByText(new RegExp(PUBLICATION_CADENCE, "i"))).toBeNull();
  });

  it("states the cadence while Brain Food is sending", () => {
    resetReadLine({ sending: true, last_brain_food_sent: new Date(Date.now() - 864e5).toISOString() });
    thanks();
    expect(document.querySelector(".kit-thanks-media .kit-label")?.textContent).toBe(`FREE · ${PUBLICATION_CADENCE}`);
  });
});
