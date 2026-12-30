import { useState } from "react";
import { SEO } from "@/components/SEO";
import { LeadBrief } from "@/components/mindmake/LeadBrief";
import { MindmakeShell } from "@/components/mindmake/MindmakeShell";
import { LeadCard } from "@/components/ui/lead-exit";
import { SUBSCRIBE_URL } from "@/lib/publicLinks";
import { track } from "@/lib/analytics";
import "@/styles/mindmake.css";
import "@/styles/toolkit.css";

/* Your 2-minute AI upgrade toolkit (Krish, 2026-11-19): the two ways in, and nothing else
   (Krish, 2026-12-30, on the closing rule, its fold and two more links: "so much guff").
   The masthead carries the AI brain and the footer carries the brief.
   The blog keeps its page for search engines and AI crawlers, with no link from the menus. */
const TITLE = "Your 2-minute AI upgrade toolkit";
const DESCRIPTION = "Measure your AI judgement for free, or add a brain module that checks your next decision before you make it.";

const Toolkit = () => {
  const [briefOpen, setBriefOpen] = useState(false);
  return (
    <MindmakeShell onStart={() => setBriefOpen(true)}>
      <SEO title={TITLE} description={DESCRIPTION} canonical="/2-minute-ai-upgrade-toolkit" />
      <header className="journey-hero mm-container"><h1>Your 2-minute AI upgrade toolkit.</h1></header>
      {/* One ladder, by how much it asks of the reader (Krish, 2026-12-30): the
          free audit leads, the modules follow as a row, and the publication is
          one line for the reader who only wants to read. */}
      <section className="journey-room mm-container" aria-label="Ways to start">
        <div className="lx-cards lx-ladder mm-toolkit-cards">
          <LeadCard offer="audit" from="toolkit" />
          <LeadCard offer="modules" quiet from="toolkit" />
        </div>
        <a className="mm-toolkit-read" href={SUBSCRIBE_URL} target="_blank" rel="noreferrer" onClick={() => track("substack_click", { source: "toolkit" })}>
          Subscribe to Make Your Mind Up, free <span aria-hidden="true">↗</span>
        </a>
      </section>
      <LeadBrief open={briefOpen} onClose={() => setBriefOpen(false)} />
    </MindmakeShell>
  );
};

export default Toolkit;
