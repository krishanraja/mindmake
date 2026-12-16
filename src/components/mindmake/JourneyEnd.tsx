import { Link } from "react-router-dom";
import { track } from "@/lib/analytics";
import { PUBLICATION_URL } from "@/lib/publicLinks";
import { DOOR_NAME, TALK_LINK_ON, TALK_PATH } from "@/lib/offer";

/* /ai-brain is the end of the one journey (Krish, 2026-12-02: "Homepage >
   Brain page > Media Subscription / Lead Capture"): the brief, or the
   publication for a reader not ready yet. */
const onward = {
  brain: [PUBLICATION_URL, "Subscribe to Make Your Mind Up, free"],
  gtm: ["/#ways", "Explore work that stayed yours"],
  cases: ["/ai-brain", "Inside an AI brain"],
  leadership: ["/ai-brain", "Build your AI brain"],
  toolkit: ["/ai-brain", "Explore your AI brain"],
  faq: ["/#ways", "See the work"],
  about: ["/new-age-leadership", "Explore hybrid leadership"],
  blog: ["/2-minute-ai-upgrade-toolkit", "Try the toolkit"],
} as const;

export function JourneyEnd({ page, onStart }: { page: keyof typeof onward; onStart: () => void }) {
  const [href, label] = onward[page];
  return <div className="journey-end">
    <button className="mm-button" type="button" data-mm-primary onClick={() => {
      track("scoping_request", { source: "section_close", route: page });
      onStart();
    }}>Start your brief</button>
    {href.startsWith("/")
      ? <Link to={href}>{label} <span aria-hidden="true">→</span></Link>
      : <a href={href} target="_blank" rel="noreferrer" data-subscribe-source={`${page}_close`}>{label} <span aria-hidden="true">↗</span></a>}
    {/* /ai-brain then points to the toolkit (Krish, 2026-12-16: "add the
        toolkit to the end of /ai-brain"), the quick way in for a reader not
        ready for the brief. */}
    {page === "brain" && <Link to="/2-minute-ai-upgrade-toolkit" data-toolkit-link>Try the 2-minute AI toolkit <span aria-hidden="true">→</span></Link>}
    {/* A further way on from /ai-brain, to the Talk door, only once Krish rules
        the conversion path (M5). The brief stays the primary action. */}
    {page === "brain" && TALK_LINK_ON && <Link to={TALK_PATH} data-talk-link>{DOOR_NAME} <span aria-hidden="true">→</span></Link>}
  </div>;
}
