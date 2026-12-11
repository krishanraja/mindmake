import { Link } from "react-router-dom";
import { ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, Plus } from "lucide-react";
import { KIT_PRICE_CENTS, type Kit } from "@/content/kits";
import { moduleJobs, moduleScenes } from "@/content/moduleScenes";
import { ClaudeMark } from "@/components/ui/claude-only";
import { PartsFaqDrawer } from "@/components/ui/parts-faq-drawer";
import { BuiltBy, DecisionMath, ExitOverlay, PartsEngine, PartsVersus, Stories } from "@/components/ui/parts-proof";
import { PartsSampleOutput } from "@/components/ui/parts-sample-output";
import { BoardSheet, moduleSceneFor } from "@/components/mindmake/ModuleScenes";

const boardSlug = "fact-check-board-update";
const modulePrice = "$" + KIT_PRICE_CENTS / 100;

function WhyIcon({ kind }: { kind: "files" | "working" | "call" }) {
  if (kind === "files") return <svg viewBox="0 0 120 84" aria-hidden="true"><rect x="8" y="16" width="70" height="60" rx="6" className="fill" /><rect x="8" y="8" width="34" height="16" rx="5" className="fill" /><rect x="40" y="26" width="70" height="52" rx="6" className="sheet" /><path d="M52 40h46M52 52h34M52 64h40" className="line" /></svg>;
  if (kind === "working") return <svg viewBox="0 0 120 84" aria-hidden="true"><rect x="6" y="14" width="46" height="56" rx="6" className="fill" /><rect x="68" y="14" width="46" height="56" rx="6" className="sheet" /><path d="M52 32 C60 32 60 44 68 44" className="line" /><path d="M52 52 C60 52 60 60 68 60" className="line warn" /></svg>;
  return <svg viewBox="0 0 120 84" aria-hidden="true"><circle cx="60" cy="42" r="34" className="ring" /><path d="M60 42 L60 14" className="hand" /><path d="M60 42 L82 56" className="line thick" /><circle cx="60" cy="42" r="5" className="fill" /></svg>;
}

export function ModuleCatalogue({ catalogue, memberSearch }: { catalogue: readonly Kit[]; memberSearch: string }) {
  const modulePath = (slug: string) => "/brain-modules/" + slug + memberSearch;
  const shown = new Set(catalogue.map(kit => kit.slug));

  return <div className="mc">
    <section className="mc-hero" aria-labelledby="mc-title" id="kit-hero">
      <div className="mc-wrap mc-opening">
        <div className="mc-intro">
          <p className="mc-label">Brain modules, {modulePrice} each, yours to keep</p>
          <h1 id="mc-title">Catch the costly mistake before anyone else sees it.</h1>
          <p className="mc-lede">Eleven brain modules for Claude Desktop, each a specialist for one moment when your name is on the line. Point one at your own files and it shows you, line by line, what holds up and what needs you. Then you make the call.</p>
          <div className="mc-actions">
            <a className="mc-buy" href="#kit-catalogue">See all {catalogue.length} <ArrowDown size={16} aria-hidden="true" /></a>
            <Link className="mc-browse" to={modulePath(boardSlug)}>{memberSearch ? "View the board update offer" : "Fact-check my board update · " + modulePrice} <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
          <p className="mc-platform"><ClaudeMark size={19} /><span>For <strong>Claude Desktop</strong> on Mac or Windows. Full refund within 14 days.</span></p>
        </div>
        <div className="mc-instrument">
          <BoardSheet />
          <details className="mc-example"><summary>Read a full sample report <Plus size={15} aria-hidden="true" /></summary><PartsSampleOutput /></details>
        </div>
      </div>
    </section>

    <section className="mc-why" aria-labelledby="mc-why-title">
      <div className="mc-wrap">
        <p className="mc-label">Why leaders keep one to hand</p>
        <h2 id="mc-why-title">A second pair of eyes that only reads your files.</h2>
        <div className="mc-why-grid">
          <article><WhyIcon kind="files" /><h3>It reads your files.</h3><p>Your board pack, your email thread, your costs. It checks against what you hand it, and your files stay on your computer.</p></article>
          <article><WhyIcon kind="working" /><h3>It shows its working.</h3><p>Every flag points to the line in your file that raised it, so you can see why in seconds.</p></article>
          <article><WhyIcon kind="call" /><h3>You make the call.</h3><p>It tells you what it found and what it could not check. The decision, and your name on it, stay yours.</p></article>
        </div>
      </div>
    </section>

    <div id="kit-catalogue" className="mc-library">
      {moduleJobs.map((job, jobIndex) => {
        const kits = job.slugs.filter(slug => shown.has(slug)).map(slug => catalogue.find(kit => kit.slug === slug)!);
        if (!kits.length) return null;
        return <section key={job.id} className={"mc-job" + (jobIndex % 2 ? " mc-job-raised" : "")} aria-labelledby={`mc-job-${job.id}`}>
          <div className="mc-wrap">
            <header className="mc-job-head"><div><p className="mc-label">{job.label}</p><h2 id={`mc-job-${job.id}`}>{job.title}</h2></div><p>{job.lede}</p></header>
            {kits.map((kit, index) => {
              const scene = moduleScenes.find(item => item.slug === kit.slug);
              const Scene = moduleSceneFor[kit.slug];
              return <article key={kit.slug} className={"mc-module" + (index % 2 ? " mc-flip" : "")} id={kit.slug} aria-labelledby={`mc-name-${kit.slug}`}>
                <div className="mc-words">
                  <h3 id={`mc-name-${kit.slug}`} className="mc-label">{kit.name}</h3>
                  {scene && <p className="mc-moment">{scene.moment}</p>}
                  <p className="mc-does">{scene?.does ?? kit.problem}</p>
                  <Link className="mc-row-action" to={modulePath(kit.slug)} aria-label={memberSearch ? "View member offer for " + kit.name : kit.name + ", " + modulePrice}>{memberSearch ? "View member offer" : "Add this brain module · " + modulePrice} <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
                {Scene && <Scene />}
              </article>;
            })}
          </div>
        </section>;
      })}
    </div>

    <section className="mc-how" aria-labelledby="mc-how-title">
      <div className="mc-wrap">
        <p className="mc-label">How it works</p>
        <h2 id="mc-how-title">Three minutes from checkout to your first answer.</h2>
        <ol className="mc-steps">
          <li><span>1</span><h3>Buy it once.</h3><p>{modulePrice}, no subscription. The file arrives by email within a minute.</p></li>
          <li><span>2</span><h3>Open it.</h3><p>Claude Desktop asks you to press Install. That&rsquo;s the setup done.</p></li>
          <li><span>3</span><h3>Point it at your files.</h3><p>Ask Claude to run it on your files. Read what it found, then decide.</p></li>
        </ol>
      </div>
    </section>

    <section className="mc-notes" aria-labelledby="mc-notes-title">
      <div className="mc-wrap mc-notes-layout">
        <div className="mc-notes-intro"><p className="mc-label">Before you buy</p><h2 id="mc-notes-title">The detail, if you want it.</h2><PartsFaqDrawer heading /></div>
        <div className="mc-reference">
          <details name="module-notes"><summary>How does a brain module work? <Plus size={17} aria-hidden="true" /></summary><div className="mc-reference-content"><PartsEngine /><PartsVersus /></div></details>
          <details name="module-notes"><summary>What could a better call be worth? <Plus size={17} aria-hidden="true" /></summary><div className="mc-reference-content"><DecisionMath /></div></details>
          <details name="module-notes"><summary>Who built them? <Plus size={17} aria-hidden="true" /></summary><div className="mc-reference-content"><BuiltBy /><Stories /></div></details>
        </div>
      </div>
    </section>

    <section className="mc-close" aria-labelledby="mc-close-title">
      <div className="mc-wrap mc-close-grid">
        <div>
          <h2 id="mc-close-title">Which call is in front of you this week?</h2>
          <p>Pick the brain module built for it. If it doesn&rsquo;t help, you get your money back.</p>
          <a className="mc-buy" href="#kit-catalogue">Choose a brain module <ArrowUp size={17} aria-hidden="true" /></a>
        </div>
        <div className="mc-promise">
          <p><strong>Full refund within 14 days, no questions asked.</strong> No marketing emails, ever. We check in with you once, personally, and if the brain module isn&rsquo;t working we run a free session with you.</p>
          <p className="mc-spare">Want to try one decision for free? <Link to="/measure-your-ai-judgement">Measure your AI judgement <ArrowRight size={15} aria-hidden="true" /></Link></p>
          <a className="mc-whole" href="/?start=1">Build your whole AI brain with Mindmake <ArrowUpRight size={14} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
    <ExitOverlay buyHref="#kit-catalogue" buyLabel={memberSearch ? "Explore your module offers" : "Choose a brain module, " + modulePrice} />
  </div>;
}
