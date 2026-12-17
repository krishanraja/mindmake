/* MOCK for Krish's review only (never merged): the brief in three screens.
   Open in dev at /?mockbrief3 (screen 1), &s=2 or &s=3 to start further on. */
import { FormEvent, useEffect, useRef, useState } from "react";
import { Check, Download, Share2, X } from "lucide-react";
import { BrandMarks } from "@/components/mindmake/MindmakeBrand";
import { MindmakeProposal } from "@/components/mindmake/MindmakeProposal";
import { pressureDetail } from "@/components/mindmake/LeadBrief";
import "@/styles/mindmake-brief.css";

const SAMPLE = {
  company: "Peldon Rose",
  domain: "peldonrose.com",
  known: "Peldon Rose designs and builds workplaces for companies in London, from strategy and design through to fit-out and the move itself.",
  evidence: ["What it appears to sell: workplace strategy, office design, fit-out."],
  pressures: [
    "Clients can now picture a new office with AI before they call us",
    "Our fees still reflect drawing time that AI now takes minutes",
    "We have more ideas for AI than people to decide between them",
  ],
};

const STEPS = ["You", "Your company", "Your brief"];
const REPLY = "I'll reply myself within two working days.";

export function BriefV3Mock() {
  const start = Number(new URLSearchParams(window.location.search).get("s") ?? "1");
  const [screen, setScreen] = useState(Math.min(3, Math.max(1, start)));
  const [email, setEmail] = useState(start > 1 ? "anya.divekar@peldonrose.com" : "");
  const [readShown, setReadShown] = useState(start > 1 ? 3 : 0);
  const [pressure, setPressure] = useState(start > 2 ? SAMPLE.pressures[0] : "");
  const [sentBrief, setSentBrief] = useState(false);
  const [call, setCall] = useState("");
  const [noteSent, setNoteSent] = useState(false);
  const fieldRef = useRef<HTMLInputElement>(null);
  const phone = typeof window !== "undefined" && window.matchMedia("(max-width: 700px)").matches;
  const firstName = email.split("@")[0]?.split(/[._-]/)[0] ?? "";
  const name = firstName ? firstName[0].toUpperCase() + firstName.slice(1) : "";

  useEffect(() => { if (screen === 1) fieldRef.current?.focus(); }, [screen]);
  /* The read fills in while they watch: company, what it does, the choices. */
  useEffect(() => {
    if (screen !== 2 || readShown >= 3) return;
    const timer = window.setTimeout(() => setReadShown((value) => value + 1), 450);
    return () => window.clearTimeout(timer);
  }, [screen, readShown]);

  const submitEmail = (event: FormEvent) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    setScreen(2);
  };
  const detail = pressureDetail(pressure || "The real problem is still unclear");
  const tone = screen === 3 ? "forest" : "paper";

  return (
    <div className="mm-brief-backdrop is-drawer" role="presentation">
      <div className="mm-brief-panel is-drawer mm-v3" role="dialog" aria-modal="true" aria-labelledby="mm-brief-title" data-tone={tone} data-presentation="drawer" data-v3-screen={screen}>
        <div className="mm-brief-top">
          <span className="mm-brief-brand"><BrandMarks instance="dialog" /></span>
          <span className="mm-brief-context">Your private brief</span>
          <button type="button" aria-label="Close"><X aria-hidden="true" /></button>
        </div>
        <ol className="mm-v3-steps" aria-label="Your progress">
          {STEPS.map((label, index) => (
            <li key={label} aria-current={index + 1 === screen ? "step" : undefined} data-done={index + 1 < screen ? "true" : undefined}>{label}</li>
          ))}
        </ol>

        {screen === 1 && (
          <section className="mm-brief-step mm-v3-step">
            <h2 id="mm-brief-title">See what AI means for your business, in a minute.</h2>
            <p className="mm-v3-lede">Your work email is all it takes. You get a private read of your company and a first brief, here on screen.</p>
            <form onSubmit={submitEmail} className="mm-v3-form" noValidate>
              <label htmlFor="mm-v3-email">Work email</label>
              <input ref={fieldRef} id="mm-v3-email" type="email" inputMode="email" autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck={false} enterKeyHint="go" placeholder="you@company.com" value={email} onChange={(event) => setEmail(event.target.value)} />
              <button className="mm-button" data-mm-primary type="submit">Show me <span aria-hidden="true">→</span></button>
            </form>
            <p className="mm-v3-fine">Nothing reaches us until you choose to send it. <a href="/privacy">How we handle information</a>.</p>
          </section>
        )}

        {screen === 2 && (
          <section className="mm-brief-step mm-v3-step" aria-live="polite">
            <h2 id="mm-brief-title">{name ? `${name}, here's` : "Here's"} what we can see about {SAMPLE.company}.</h2>
            <div className="mm-company-read mm-v3-read">
              <div>
                <strong>{SAMPLE.company}</strong>
                {readShown >= 1 ? <p>{SAMPLE.known}</p> : <p className="mm-v3-shimmer" aria-hidden="true" />}
                {readShown >= 2 ? <ul>{SAMPLE.evidence.map((item) => <li key={item}>{item}</li>)}</ul> : <p className="mm-v3-shimmer is-short" aria-hidden="true" />}
              </div>
            </div>
            {readShown >= 3 && (
              <fieldset className="mm-v3-choices">
                <legend>Which is closest to your week?</legend>
                <div className="mm-choice-grid">
                  {SAMPLE.pressures.map((item, index) => (
                    <button key={item} type="button" onClick={() => { setPressure(item); setScreen(3); }}>
                      {!phone && <kbd>{index + 1}</kbd>}{item}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}
          </section>
        )}

        {screen === 3 && (
          <section className="mm-brief-step mm-v3-step mm-success is-success">
            <h2 id="mm-brief-title">Your brief for {SAMPLE.company}.</h2>
            <div className="mm-v3-actions">
              {sentBrief ? (
                <p className="mm-v3-sent" role="status"><Check aria-hidden="true" /> On its way. Press Confirm in the email and it's yours.</p>
              ) : (
                <button className="mm-button" data-mm-primary type="button" onClick={() => setSentBrief(true)}>Send it to me <span aria-hidden="true">→</span></button>
              )}
              <button className="mm-button mm-button-quiet" type="button">
                {phone ? <><Share2 aria-hidden="true" /> Save</> : <><Download aria-hidden="true" /> Download</>}
              </button>
            </div>
            <MindmakeProposal content={{ company: SAMPLE.company, domain: SAMPLE.domain, pressure, capacityValue: "", known: SAMPLE.known, evidence: SAMPLE.evidence, ...detail, nextStep: "keep" }} />
            {noteSent ? (
              <div className="mm-brief-note" role="status">
                <p className="mm-brief-note-title">Thank you. That's with me now.</p>
                <p>{REPLY}</p>
              </div>
            ) : (
              <form className="mm-brief-note" onSubmit={(event) => { event.preventDefault(); if (call.trim()) setNoteSent(true); }}>
                <p className="mm-brief-note-title">Want to talk this through with me?</p>
                <label htmlFor="mm-v3-call">Tell me the call on your mind at {SAMPLE.company}, in a line or two. Your brief comes with it, so you won't have to explain twice.</label>
                <textarea id="mm-v3-call" rows={2} maxLength={200} value={call} onChange={(event) => setCall(event.target.value)} />
                <p className="mm-brief-note-send">
                  <button className="mm-button" type="submit">Send <span aria-hidden="true">→</span></button>
                  <small>{REPLY}</small>
                </p>
              </form>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
