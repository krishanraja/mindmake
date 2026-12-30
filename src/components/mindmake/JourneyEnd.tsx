import { Link } from "react-router-dom";
import { track } from "@/lib/analytics";

/* /ai-brain is the end of the one journey (Krish, 2026-12-02: "Homepage >
   Brain page > Media Subscription / Lead Capture"). It closes on the brief
   alone (Krish, 2026-12-30: "seven or eight different buttons I could press
   on one mobile screen, which is completely unacceptable"): the publication
   and the toolkit are in the footer directly beneath it, and the toolkit is
   in the masthead on every page. */
const onward: Partial<Record<JourneyPage, readonly [string, string]>> = {
  gtm: ["/#ways", "Explore work that stayed yours"],
  cases: ["/ai-brain", "Inside an AI brain"],
  leadership: ["/ai-brain", "Build your AI brain"],
  faq: ["/#ways", "See the work"],
  about: ["/new-age-leadership", "Explore hybrid leadership"],
  blog: ["/2-minute-ai-upgrade-toolkit", "Try the toolkit"],
};

type JourneyPage = "brain" | "gtm" | "cases" | "leadership" | "faq" | "about" | "blog";

export function JourneyEnd({ page, onStart }: { page: JourneyPage; onStart: () => void }) {
  const next = onward[page];
  return <div className="journey-end">
    <button className="mm-button" type="button" data-mm-primary onClick={() => {
      track("scoping_request", { source: "section_close", route: page });
      onStart();
    }}>Start your brief</button>
    {next && <Link to={next[0]}>{next[1]} <span aria-hidden="true">→</span></Link>}
  </div>;
}
