import { describe, expect, it } from "vitest";
import { routeForLens, type BriefRoute } from "@/components/mindmake/leadDelivery";
import { TAILORED_LENSES } from "../../supabase/functions/_shared/lead/choiceSignature";
import { PRESSURE_DEFINITIONS, parseMindmakeBriefRequest } from "../../supabase/functions/submit-mindmake-brief/core";

/* Found on the live site on 30 December 2026: a choice the deep read anchored
   to another route's lens was refused ("choices.pressureId is not available
   for this entry route") and the reader saw "That didn't send". */
describe("the route sent with a choice the deep read wrote", () => {
  const doors: BriefRoute[] = ["home", "brain", "gtm"];
  const request = (pressureId: string, entryRoute: BriefRoute) => ({
    version: 2, action: "request", requestId: "f7f8ce98-76a3-49a4-bf73-f96735d60589",
    contact: { email: "leader@example.com" }, company: { domain: "example.com" },
    choices: { pressureId, returnedTimeId: "make-room-for-important-decisions", entryRoute },
    consent: { publicationRequested: false, wordingVersion: "mindmake-publication-consent-v1" }, website: "",
  });

  it("is one the server takes, for every lens from every door", () => {
    for (const lens of Object.keys(TAILORED_LENSES)) for (const door of doors) {
      const route = routeForLens(lens, door);
      expect((PRESSURE_DEFINITIONS as Record<string, { routes: readonly string[] }>)[lens].routes, `${lens} from ${door}`).toContain(route);
      expect(() => parseMindmakeBriefRequest(request(lens, route)), `${lens} from ${door}`).not.toThrow();
    }
  });

  it("keeps the door whenever the lens allows it, and refuses nothing the old pairing allowed", () => {
    expect(routeForLens("need-room-for-important-decisions", "brain")).toBe("brain");
    expect(routeForLens("customers-can-do-more-without-us", "home")).toBe("home");
    expect(routeForLens("team-has-too-many-possible-moves", "brain")).toBe("gtm");
    expect(routeForLens("customers-can-do-more-without-us", "brain")).toBe("home");
    expect(routeForLens("not-a-lens", "brain")).toBe("brain");
    /* The control: the pairing every door sent before is the one the server refuses. */
    expect(() => parseMindmakeBriefRequest(request("team-has-too-many-possible-moves", "brain"))).toThrow();
  });
});
