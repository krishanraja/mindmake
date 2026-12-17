/* MOCK for Krish's review only (never merged): the brief as a deep read of
   one real leader, built by hand from public research on 17 December 2026.
   Half the words; icons and small visuals carry the rest.
   Open in dev at /?mockdeep (screen 2) or /?mockdeep&s=3 (the brief). */
import { useState } from "react";
import { ArrowRight, Bot, Database, FileText, Handshake, Layers, Megaphone, Quote, Target, UserRound } from "lucide-react";
import { BrandMarks } from "@/components/mindmake/MindmakeBrand";
import portrait from "@/assets/founder/krish-portrait.webp";
import "@/styles/mindmake.css";
import "@/styles/mindmake-brief.css";

const CAREER = ["Initiative", "ZEFR", "Collab", "Audigent", "Permutive"];
const MOVES = [
  { icon: Bot, when: "Oct 2025", what: "Halo agents live" },
  { icon: Handshake, when: "Jul 2026", what: "Adform partnership" },
  { icon: FileText, when: "2026", what: "AI revenue white paper" },
];
const CHOICES = [
  { icon: Database, label: "Buyers still see a data tool" },
  { icon: Layers, label: "Three stories, and the board wants one" },
  { icon: Megaphone, label: "Agentic sounds like everyone else" },
];

export function DeepReadMock() {
  const start = new URLSearchParams(window.location.search).get("s") === "3" ? 3 : 2;
  const [screen, setScreen] = useState(start);
  return (
    <div className="dr-backdrop">
      <div className="dr-panel" role="dialog" aria-label="A read for Dave Rosner">
        <header className="dr-top">
          <span className="mm-brief-brand dr-brand"><BrandMarks instance="dialog" /></span>
          <span className="dr-for">For Dave Rosner</span>
          <button type="button" aria-label="Close">×</button>
        </header>
        <ol className="dr-steps" aria-label="Progress"><li data-on /><li data-on /><li data-on={screen === 3 || undefined} /></ol>

        {screen === 2 && (
          <section className="dr-body">
            <h2>Dave, here's what I can see.</h2>

            <div className="dr-person">
              <span className="dr-avatar" aria-hidden="true">DR</span>
              <div>
                <strong>CMO, Permutive</strong>
                <span>since Feb 2026</span>
              </div>
            </div>
            <ol className="dr-career" aria-label="Career">
              {CAREER.map((name, i) => <li key={name} data-now={i === CAREER.length - 1 || undefined}>{name}</li>)}
            </ol>

            <p className="dr-said"><Quote aria-hidden="true" />Puts publishers in control of their revenue.<small>permutive.com</small></p>

            <ul className="dr-moves">
              {MOVES.map(({ icon: Icon, when, what }) => (
                <li key={what}><Icon aria-hidden="true" /><span>{what}</span><small>{when}</small></li>
              ))}
            </ul>

            <p className="dr-tags" aria-label="Category">
              <span>Publisher ad tech</span><span>Outcomes</span><span>Agentic buying</span>
            </p>

            <fieldset className="dr-choices">
              <legend>Which is closest to your week?</legend>
              {CHOICES.map(({ icon: Icon, label }, index) => (
                <button key={label} type="button" onClick={() => setScreen(3)}>
                  <Icon aria-hidden="true" /><span>{label}</span><kbd>{index + 1}</kbd>
                </button>
              ))}
            </fieldset>
          </section>
        )}

        {screen === 3 && (
          <section className="dr-body">
            <div className="dr-from">
              <img src={portrait} alt="" />
              <span>From Krish</span>
            </div>
            <h2>Dave, your call is one story for 2027.</h2>

            <figure className="dr-converge" aria-label="Curation, Halo and identity become one story">
              <div className="dr-three"><span>Curation</span><span>Halo</span><span>Identity</span></div>
              <ArrowRight aria-hidden="true" />
              <span className="dr-one">One story</span>
              <figcaption>Pick one and the other two become its evidence.</figcaption>
            </figure>

            <ul className="dr-tiles">
              <li><Bot aria-hidden="true" /><b>AI carries</b><span>One live proof file built from Halo results.</span></li>
              <li><UserRound aria-hidden="true" /><b>You keep</b><span>The outcome Permutive becomes known for.</span></li>
              <li><Target aria-hidden="true" /><b>30 days</b><span>One pitch, one publisher result, three buyers.</span></li>
            </ul>

            <p className="dr-blind">I can't see which story your best seller believes wins.</p>

            <p className="dr-seen"><Quote aria-hidden="true" /><span>A CRO refereed build or partner for two quarters. One room, one day.</span></p>

            <div className="dr-actions">
              <button className="mm-button" data-mm-primary type="button">Send it to me →</button>
              <button className="mm-button mm-button-quiet" type="button">Save</button>
            </div>

            <form className="dr-note" onSubmit={(event) => event.preventDefault()}>
              <label htmlFor="dr-call">What's the call on your mind?</label>
              <div><textarea id="dr-call" rows={2} /><button className="mm-button" type="submit" aria-label="Send">→</button></div>
              <small>I'll reply myself within two working days.</small>
            </form>

            <p className="dr-fine">Sources: Permutive, 26 Feb 2026; permutive.com; ExchangeWire, 23 Jul 2026. An illustrative outside read, not advice.</p>
          </section>
        )}
      </div>
    </div>
  );
}
