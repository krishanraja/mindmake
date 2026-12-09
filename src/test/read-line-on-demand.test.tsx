import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

/**
 * M7 review: the Read gate asks makeyourmindup.ai only when a surface that
 * carries the line is on screen. LeadBrief is mounted closed on most pages
 * (/ai-brain, the blog, answers, the library, privacy), so a closed or
 * unfinished brief must not touch the gate at all.
 */

const { useReadLine } = vi.hoisted(() => ({ useReadLine: vi.fn(() => false) }));

vi.mock("@/lib/publicationGate", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/publicationGate")>()),
  useReadLine,
}));

vi.mock("@/integrations/supabase/client", () => ({
  supabase: { functions: { invoke: vi.fn() } },
}));

import { LeadBrief } from "@/components/mindmake/LeadBrief";

afterEach(() => {
  cleanup();
  useReadLine.mockClear();
});

describe("the Read gate on the brief", () => {
  it("is not read while the brief is closed", () => {
    render(<LeadBrief open={false} onClose={() => undefined} route="brain" />);
    expect(useReadLine).not.toHaveBeenCalled();
  });

  it("is not read on the brief's first step", () => {
    render(<LeadBrief open onClose={() => undefined} route="brain" />);
    expect(useReadLine).not.toHaveBeenCalled();
  });
});
