/* MOCK for Krish's review only (never merged): the brief as a deep read of
   one real leader, built by hand from public research on 17 December 2026.
   Open in dev at /?mockdeep (screen 2) or /?mockdeep&s=3 (the brief). */
import { useState } from "react";
import { BrandMarks } from "@/components/mindmake/MindmakeBrand";
import portrait from "@/assets/founder/krish-portrait.webp";
import "@/styles/mindmake.css";


const CHOICES = [
  "Halo is live, and buyers still file us as a data tool",
  "Curation, agents and identity are three stories, and the board wants one",
  "Every agency deck says agentic now, and ours sounds the same",
];

export function DeepReadMock() {
  const start = new URLSearchParams(window.location.search).get("s") === "3" ? 3 : 2;
  const [screen, setScreen] = useState(start);
  const [choice, setChoice] = useState(start === 3 ? CHOICES[1] : "");
  return (
    <div className="dr-backdrop">
      <div className="dr-panel" role="dialog" aria-label="A read for Dave Rosner">
        <header className="dr-top">
          <span className="dr-brand"><BrandMarks instance="dialog" /></span>
          <span className="dr-for">A read for Dave Rosner</span>
          <button type="button" aria-label="Close">×</button>
        </header>

        {screen === 2 && (
          <section className="dr-body">
            <p className="dr-kicker">What I found in the last few seconds</p>
            <h2>Dave, here's what I can see.</h2>
            <div className="dr-grid">
              <article className="dr-card">
                <h3>You</h3>
                <p>Chief Marketing Officer at Permutive since February 2026, hired as the company built out its curation business. Before that, Audigent's first CMO, and marketing roles at Collab, ZEFR and Initiative.</p>
                <small>Permutive press release, 26 Feb 2026</small>
              </article>
              <article className="dr-card">
                <h3>Permutive, in its own words</h3>
                <p className="dr-quote">&ldquo;Permutive puts publishers in control of their revenue by enabling them to reach and monetise 100% of their audience.&rdquo;</p>
                <small>permutive.com</small>
              </article>
              <article className="dr-card">
                <h3>What's moving</h3>
                <ul>
                  <li>Halo, the sell-side AI agents, live since October 2025.</li>
                  <li>A global Adform partnership in July.</li>
                  <li>A white paper on how AI has reshaped publisher monetisation.</li>
                </ul>
                <small>permutive.com · ExchangeWire, 23 Jul 2026</small>
              </article>
              <article className="dr-card is-read">
                <h3>My read of the category</h3>
                <p>Publisher ad tech, where walled gardens sell outcomes and more of the buying starts to run through agents.</p>
                <small>My read, from the above</small>
              </article>
            </div>
            <fieldset className="dr-choices">
              <legend>Which is closest to your week?</legend>
              {CHOICES.map((item, index) => (
                <button key={item} type="button" onClick={() => { setChoice(item); setScreen(3); }}>
                  <kbd>{index + 1}</kbd><span>{item}</span>
                </button>
              ))}
            </fieldset>
          </section>
        )}

        {screen === 3 && (
          <section className="dr-body">
            <div className="dr-from">
              <img src={portrait} alt="" />
              <div><strong>From Krish Raja</strong><span>AI chief of staff, mind/make</span></div>
            </div>
            <h2>Dave, a first read for Permutive.</h2>
            <p className="dr-picked">You picked: <em>{choice}</em></p>

            <article className="dr-call">
              <h3>The call I think is yours</h3>
              <p>Which one story Permutive takes to the buy side in 2027. Curation brought you in, Halo is the newest proof, and identity is the oldest. Pick one and the other two become evidence for it. Leave all three on the table and agencies choose for you.</p>
            </article>

            <div className="dr-grid">
              <article className="dr-card">
                <h3>What AI can carry</h3>
                <p>Pull every outcome Halo produces across your publishers into one living proof file that your sellers, your analysts and the board all read from. Draft each holding company's version of the story from that same file.</p>
              </article>
              <article className="dr-card">
                <h3>What stays yours</h3>
                <p>Choosing the outcome Permutive becomes known for, and which publisher results you put your name behind.</p>
              </article>
              <article className="dr-card">
                <h3>A first proof in 30 days</h3>
                <p>Rebuild one agency pitch around one publisher's Halo result, run it with three buyers, and keep whatever line they repeat back to you.</p>
              </article>
              <article className="dr-card is-read">
                <h3>What I can't know from here</h3>
                <p>Which of the three stories your best seller privately thinks wins deals.</p>
              </article>
            </div>

            <article className="dr-proof">
              <h3>Where I've seen this call</h3>
              <p>A CRO had been refereeing build or partner for two quarters. We worked the logic in one room and it resolved in a day.</p>
              <blockquote>&ldquo;Krish knows how to add value immediately which continues to compound&rdquo;<cite>Chief Revenue Officer, media company</cite></blockquote>
            </article>

            <div className="dr-actions">
              <button className="mm-button" data-mm-primary type="button">Send it to me →</button>
              <button className="mm-button mm-button-quiet" type="button">Save</button>
            </div>

            <form className="dr-note" onSubmit={(event) => event.preventDefault()}>
              <h3>Want to talk this through with me?</h3>
              <label htmlFor="dr-call">Tell me the call on your mind at Permutive, in a line or two. Your brief comes with it, so you won't have to explain twice.</label>
              <textarea id="dr-call" rows={2} />
              <p><button className="mm-button" type="submit">Send →</button><small>I'll reply myself within two working days.</small></p>
            </form>

            <p className="dr-fine">Sources: Permutive press release, 26 Feb 2026; permutive.com; ExchangeWire, 23 Jul 2026. This read is an illustrative example of how the Mindmake brain reads a business from the outside. It is not advice.</p>
          </section>
        )}
      </div>
    </div>
  );
}
