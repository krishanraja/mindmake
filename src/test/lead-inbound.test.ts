import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { buildMindmakeBriefRequestV2 } from "@/components/mindmake/leadDelivery";
import { ARRIVAL_REF_PATTERN, ARRIVAL_SOURCES, ARRIVAL_SRC_PATTERN, parseArrival } from "@/lib/arrival";
import { DIVISION_IDS } from "@/lib/workEmail";
import {
  ARRIVAL_REF_PATTERN as SERVER_REF_PATTERN,
  ARRIVAL_SOURCES as SERVER_SOURCES,
  ARRIVAL_SRC_PATTERN as SERVER_SRC_PATTERN,
  DIVISION_LABELS,
  parseMindmakeBriefRequest,
} from "../../supabase/functions/submit-mindmake-brief/core";

/**
 * M4: every confirmed brief reaches Control Center as a Pipeline row and one
 * item on Krish's list. This side's part: the brief sends who it is for and
 * the door it came through, the server holds the same allowlists the browser
 * does, and the one read Control Center makes is the service role's alone.
 */

const ROOT = resolve(__dirname, "../..");
const read = (path: string) => readFileSync(resolve(ROOT, path), "utf8");
const MIGRATION = "supabase/migrations/20261208120000_mindmake_lead_inbound.sql";

const base = {
  domain: "example.com",
  capacityChoice: "Grow this business" as const,
  email: "ana.rossi@example.com",
  pressure: "The real problem is still unclear" as const,
  publicationRequested: false,
  requestId: "f7f8ce98-76a3-49a4-bf73-f96735d60589",
  route: "home" as const,
};

describe("the brief request carries the leader and the door", () => {
  it("sends first name, last name, division, from and ref, and the server accepts them", () => {
    const request = buildMindmakeBriefRequestV2({
      ...base,
      leader: { firstName: " Ana ", lastName: "Rossi", division: "product" },
      arrival: { from: "ask", ref: "ask_x1y2" },
    });
    expect(request.leader).toEqual({ firstName: "Ana", lastName: "Rossi", division: "product" });
    expect(request.arrival).toEqual({ from: "ask", ref: "ask_x1y2" });
    const parsed = parseMindmakeBriefRequest(request);
    if (parsed.action !== "request") throw new Error("Expected request action");
    expect(parsed.leader?.division).toBe("product");
    expect(parsed.arrival?.ref).toBe("ask_x1y2");
  });

  it("sends nothing for a half-filled step or no door, so an older shape still parses", () => {
    const request = buildMindmakeBriefRequestV2({ ...base, leader: { firstName: "Ana", lastName: "" }, arrival: null });
    expect("leader" in request).toBe(false);
    expect("arrival" in request).toBe(false);
    expect(parseMindmakeBriefRequest(request).action).toBe("request");
  });

  it("keeps only a known door and an opaque ref", () => {
    expect(parseArrival("ctrl", "dec_abc123")).toEqual({ from: "ctrl", ref: "dec_abc123" });
    expect(parseArrival("mm")).toEqual({ from: "mm" });
    expect(parseArrival("ask", "ana@example.com")).toEqual({ from: "ask" });
    expect(parseArrival("linkedin", "abcd")).toBeNull();
    expect(parseArrival(undefined)).toBeNull();
    expect(parseArrival("mm", undefined, "audit")).toEqual({ from: "mm", src: "audit" });
    expect(parseArrival("mm", undefined, "My decision")).toEqual({ from: "mm" });
  });

  it("holds the same allowlists in the browser, the function and the table", () => {
    expect([...ARRIVAL_SOURCES]).toEqual([...SERVER_SOURCES]);
    expect(ARRIVAL_REF_PATTERN.source).toBe(SERVER_REF_PATTERN.source);
    expect(ARRIVAL_SRC_PATTERN.source).toBe(SERVER_SRC_PATTERN.source);
    expect(Object.keys(DIVISION_LABELS)).toEqual([...DIVISION_IDS]);
    const sql = read(MIGRATION);
    expect(sql).toContain("from_source in ('ask', 'ctrl', 'mm')");
    expect(sql).toContain("from_ref ~ '^[A-Za-z0-9_-]{4,64}$'");
    for (const division of DIVISION_IDS) expect(sql).toContain(`'${division}'`);
  });
});

describe("the lead inbound read", () => {
  const sql = read(MIGRATION);

  it("is the service role's alone and reads confirmed briefs only", () => {
    expect(sql).toMatch(/revoke all on function public\.mindmake_lead_inbound\(timestamptz\)\s+from public, anon, authenticated;/);
    expect(sql).toMatch(/grant execute on function public\.mindmake_lead_inbound\(timestamptz\) to service_role;/);
    expect(sql).toMatch(/revoke all on function private\.mindmake_lead_inbound\(timestamptz\)\s+from public, anon, authenticated;/);
    expect(sql).toContain("where r.verified_at is not null");
    expect(sql).not.toMatch(/\bdelete\b/i);
  });

  it("redefines the RPC only to insert the new values", () => {
    const placement = read("supabase/migrations/20261028120000_mindmake_brief_placement.sql");
    const fn = (text: string) => text.slice(
      text.indexOf("create or replace function private.mindmake_brief_rpc("),
      text.indexOf("grant execute on function private.mindmake_brief_rpc(text, jsonb) to service_role;"),
    );
    const strip = (text: string) => fn(text)
      .split("\n")
      .filter((line) => !/first_name|last_name|division|from_source|from_ref|from_surface|talk_ref|coalesce\($|private\.mindmake_talk_ref\(p_payload|^\s+\),$/.test(line))
      .join("\n");
    expect(strip(sql)).toBe(strip(placement));
  });

  it("is replayed against a real database by supabase/tests/lead_inbound.sql", () => {
    const replay = read("supabase/tests/lead_inbound.sql");
    expect(replay).toContain("public.mindmake_lead_inbound(");
    expect(replay).toContain("tr_a8e9970d921bcd19a1be");
  });
});
