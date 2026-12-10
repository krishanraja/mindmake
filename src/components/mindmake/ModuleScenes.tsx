import { useState } from "react";

/* One working example per brain module, drawn from invented cases (labelled on each).
   Everything is in the markup at load; motion only loops and stops under reduced motion. */

const money = (n: number) => "£" + Math.round(n).toLocaleString("en-GB");

function Frame({ title, example, children, tone }: { title: string; example: string; children: React.ReactNode; tone?: "deep" | "lift" }) {
  return <figure className={"mcs" + (tone ? " mcs-" + tone : "")}>
    <figcaption className="mcs-cap"><span>{title}</span><span className="mcs-ex">{example}</span></figcaption>
    {children}
  </figure>;
}

export function BoardSheet() {
  return <div className="mcs-desk" role="img" aria-label="Example: a board update being checked. Ticket income matches the finance pack. Membership growth of 18% disagrees with the membership export, which says 12%. Nothing in the files confirms the grant.">
    <div className="mcs-sheet" aria-hidden="true">
      <span className="mcs-scan" />
      <p className="mcs-lab">Board update, Q3. Draft 4</p>
      <p className="mcs-sheet-title">Northbank Theatre Company</p>
      <p className="mcs-claim">Ticket income rose to <mark className="ok">£1.42m</mark> this quarter.</p>
      <p className="mcs-claim">Membership grew <mark className="bad">18%</mark> on last year.</p>
      <p className="mcs-claim">The touring season opens on <mark className="ok">12 March</mark>.</p>
      <p className="mcs-claim">The Arts Council grant is <mark className="bad">confirmed</mark>.</p>
      <p className="mcs-claim">We will hold costs flat in Q4.</p>
    </div>
    <p className="mcs-tag ok t1" aria-hidden="true"><b>Holds up</b>Matches the finance pack, page 4.</p>
    <p className="mcs-tag bad t2" aria-hidden="true"><b>Check this</b>Says 18%. Your membership export says 12%.</p>
    <p className="mcs-tag bad t3" aria-hidden="true"><b>No source</b>Nothing in your files confirms the grant.</p>
  </div>;
}

function Trace() {
  const rows: [string, string, boolean][] = [["Ticket income £1.42m", "finance-pack.pdf p.4", true], ["Membership up 18%", "members-export.csv says 12%", false], ["Tour opens 12 March", "tour-plan.docx", true], ["Grant confirmed", "no file found", false]];
  return <Frame title="Each claim, traced" example="Example">
    <ol className="mcs-trace">{rows.map(([claim, source, ok]) => <li key={claim} className={ok ? "ok" : "bad"}><span>{claim}</span><i aria-hidden="true" /><span className="src">{source}</span></li>)}</ol>
    <p className="mcs-legend"><span><i className="ok" />Matches a file</span><span><i className="bad" />Disagrees or has no source</span></p>
  </Frame>;
}

function Email() {
  return <Frame title="Your reply, checked against the thread" example="Example">
    <div className="mcs-mail">
      <p className="mcs-mail-to">To: Sara Lindqvist. Re: Spring campaign fee</p>
      <p>Hi <span className="fix"><s>Sarah</s> <ins>Sara</ins></span>,</p>
      <p>Happy to confirm the fee of <span className="fix"><s>£45,000</s> <ins>£40,000</ins></span> as agreed on our call on <span className="okw">3 October</span>. As you said, &ldquo;<span className="okw">we want it live before the half-term break</span>&rdquo;.</p>
      <p className="mcs-mail-foot"><span>The thread spells her name Sara and agrees £40,000.</span><span className="mcs-send">2 things to fix first</span></p>
    </div>
  </Frame>;
}

function NumberApart() {
  const parts: [string, string][] = [["Out of what?", "250 newsletter readers, of 31,000 on the list."], ["Over when?", "October against September, one month."], ["Compared with what?", "Last October rose 38% too. It happens every autumn."]];
  return <Frame title="One number, taken apart" example="Example">
    <div className="mcs-num">
      <p className="mcs-big">40%<small>&ldquo;Engagement is up&rdquo;</small></p>
      <dl>{parts.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}<div className="ans"><dt>What it is worth</dt><dd>About 100 more readers, and no change in ticket sales.</dd></div></dl>
    </div>
  </Frame>;
}

function PriceLine() {
  const max = 95000, at = (v: number) => (v / max * 100).toFixed(2) + "%";
  const marks: [number, string, string][] = [[13696, "Out of pocket below", "warn"], [54280, "Walk away below", "floor"], [72493, "Keeps your 25% margin", "target"], [89391, "With extras priced in", "quiet"]];
  return <Frame title="Your prices on one line" example="Example: an invented film studio" tone="deep">
    <div className="mcs-ruler" role="img" aria-label="Out of pocket below £13,696. Walk away below £54,280. £72,493 keeps a 25% margin. £89,391 with extras priced in. Your quote is £60,000.">
      <span className="z z1" style={{ width: at(13696) }} />
      <span className="z z2" style={{ left: at(13696), width: `calc(${at(54280)} - ${at(13696)})` }} />
      <span className="z z3" style={{ left: at(54280), width: `calc(${at(89391)} - ${at(54280)})` }} />
      {marks.map(([v, label, kind], i) => <span key={v} className={`mk ${kind}${i % 2 ? " low" : ""}`} style={{ left: at(v) }}><b>{money(v)}</b><small>{label}</small></span>)}
      <span className="pin" style={{ left: at(60000) }}><span>Your quote<br />£60,000</span></span>
    </div>
    <p className="mcs-verdict">Your £60,000 quote clears your walk-away price by £5,720. <b>Run more than four days over and it no longer does.</b></p>
  </Frame>;
}

function Discount() {
  const fee = 60000, cost = 42000, day = 1200, floor = .2;
  const maxD = Math.floor((1 - cost / (1 - floor) / fee) * 100);
  const [d, setD] = useState(15);
  const price = fee * (1 - d / 100), margin = Math.round((price - cost) / price * 100), over = d > maxD;
  const days = (fee * d / 100 / day).toFixed(1).replace(/\.0$/, "");
  return <Frame title="Drag to try a discount" example="Example: a £60,000 retainer">
    <div className="mcs-dsc" style={{ "--safe": `${maxD / 25 * 100}%` } as React.CSSProperties}>
      <label htmlFor="mcs-discount">Discount asked for <output htmlFor="mcs-discount">{d}%</output></label>
      <input id="mcs-discount" type="range" min={0} max={25} step={1} value={d} onChange={event => setD(+event.target.value)} aria-describedby="mcs-discount-verdict" />
      <p className="mcs-limit"><span>0%</span><span className="safe">Most you can give: {maxD}%</span><span>25%</span></p>
      <div className="mcs-costs"><p><b>Cash you give up</b><span>{money(fee * d / 100)}</span></p><p><b>Days worked free</b><span>{days} days</span></p></div>
      <p id="mcs-discount-verdict" className={"mcs-dverdict " + (over ? "over" : "safe")} aria-live="polite">{over ? `Past your limit. Your margin drops to ${margin}%, below the 20% you set.` : `Within your limit. You keep a ${margin}% margin.`}</p>
      <ul className="mcs-asks" aria-label="What to ask for in return"><li>Ask: pay in 30 days</li><li>Ask: two rounds of changes</li><li>Ask: a named case study</li></ul>
    </div>
  </Frame>;
}

function Brief() {
  return <Frame title="Your one page" example="Example" tone="lift">
    <div className="mcs-brief">
      <p className="mcs-brief-head"><span className="mcs-av" aria-hidden="true" /><span><strong>Dan Okafor</strong><small>Commercial director, Harbourside FC. Last spoke 14 Nov</small></span></p>
      <p className="cell"><b>You owe him</b>The revised sponsor deck, promised &ldquo;by end of month&rdquo;.</p>
      <p className="cell"><b>He owes you</b>Signed pitchside terms.</p>
      <p className="cell"><b>He last asked</b>&ldquo;Can the film cover the women&rsquo;s team too?&rdquo;</p>
      <p className="cell gap"><b>You don&rsquo;t know yet</b>Who signs off his budget. Whether the stadium date has moved.</p>
    </div>
  </Frame>;
}

function Audit() {
  const qs: [string, boolean][] = [["You framed the question yourself", true], ["You checked the AI’s figures", false], ["You weighed an option it missed", true], ["You knew what it could not see", true], ["You took its wording as yours", false], ["You made the final call", true]];
  const r = 80, c = 2 * Math.PI * r, seg = c / 6 - 6;
  return <Frame title="One decision, six questions" example="Example">
    <div className="mcs-audit">
      <div className="mcs-ring"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r={r} className="track" />{qs.map(([q, held], i) => <circle key={q} cx="100" cy="100" r={r} className={held ? "held" : "over"} strokeDasharray={`${seg} ${c - seg}`} strokeDashoffset={-i * c / 6} />)}</svg><p><strong>4 of 6</strong><span>Your judgement held</span></p></div>
      <ul className="mcs-qs">{qs.map(([q, held]) => <li key={q} className={held ? "held" : "over"}><i aria-hidden="true" /><span>{q}{held ? "" : <em> (handed over)</em>}</span></li>)}</ul>
      <p className="mcs-record"><span>Your record so far</span><span className="pips" aria-hidden="true"><i /><i /><i /><i /><i /></span><span>Strengthen next: checking the AI&rsquo;s figures</span></p>
    </div>
  </Frame>;
}

function Stack() {
  const tools: [string, string, number, string][] = [["A writing assistant", "Named in three job adverts", 3, "In daily use"], ["An image generator", "One case study on their site", 2, "Used on work"], ["A meeting note-taker", "One staff post on LinkedIn", 1, "Being tried"]];
  return <Frame title="What they really use" example="Example: an invented agency">
    <ul className="mcs-tools">{tools.map(([name, evidence, level, use]) => <li key={name}><span><strong>{name}</strong><small>{evidence}</small></span><span className={"meter m" + level} role="img" aria-label={`Evidence: ${level} of 3`}><i /><i /><i /></span><span className="use">{use}</span></li>)}</ul>
    <p className="mcs-askco"><b>Ask them directly</b>Who owns the image generator&rsquo;s output, and is it in front of clients yet?</p>
  </Frame>;
}

export const moduleSceneFor: Record<string, () => JSX.Element> = {
  "fact-check-board-update": Trace,
  "fact-check-email": Email,
  "check-a-number": NumberApart,
  "lowest-price": PriceLine,
  "test-a-discount": Discount,
  "meeting-brief": Brief,
  "audit-a-decision": Audit,
  "read-ai-stack": Stack,
};
