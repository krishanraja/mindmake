import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/analytics";
import { Link, useLocation, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { SEO } from "@/components/SEO";
import { MindmakeShell } from "@/components/mindmake/MindmakeShell";
import { kits, visibleKits, type Kit } from "@/content/kits";
import { PartsFaqDrawer } from "@/components/ui/parts-faq-drawer";
import { BouncyAccordion } from "@/components/ui/bouncy-accordion";
import { ModuleCatalogue } from "@/components/mindmake/ModuleCatalogue";
import { SquareGrid } from "@/components/ui/square-grid";
import { ClaudeCheck, ClaudeOnlyBadge, ClaudeMark } from "@/components/ui/claude-only";
import { CONTACT_EMAIL } from "@/lib/publicLinks";
import { PUBLICATION_CADENCE } from "@/lib/offer";
import { useReadLine } from "@/lib/publicationGate";
import { BuiltBy, DecisionMath, ExitOverlay, Stories } from "@/components/ui/parts-proof";
import "@/styles/mindmake.css";
import "@/styles/kits.css";
import "@/styles/module-catalogue.css";

const catalogue = visibleKits(kits, __KITS_PREVIEW__ ? "preview" : "production");
const refund = "Full refund within 14 days, no questions asked.";
// The promise made to every buyer (Krish, 18 November 2026). Checkout and the receipt carry the full wording.
const promise = "No marketing emails, ever. We check in with you once, personally, and if the brain module is not working, we run a free session with you.";

function Suite() {
  return <section className="kit-section kit-suite" aria-labelledby="kit-suite-title">
    <h2 id="kit-suite-title">Want the whole brain, not one module?</h2>
    <p>Each brain module does one job. Mindmake builds your whole AI brain with you, around your standards and the decisions you make.</p>
    <div className="kit-suite-actions"><a className="kit-button" href="/?start=1">Start building your AI brain <ArrowRight size={18} aria-hidden="true" /></a><Link className="kit-back" to="/">See everything Mindmake does <ArrowRight size={16} aria-hidden="true" /></Link></div>
    <p className="kit-audit">Not ready to buy? Try <Link to="/measure-your-ai-judgement">Measure your AI judgement</Link>, free.</p>
  </section>;
}

function Strengthens({ kit }: { kit: Kit }) {
  return <aside className="kit-output" aria-labelledby="kit-strengthens-title">
    <h2 id="kit-strengthens-title">What it strengthens</h2><p>{kit.strengthens}</p>
  </aside>;
}

function Buy({ kit, code }: { kit: Kit; code?: string }) {
  const [state, setState] = useState<"idle" | "loading" | "error" | "sample">("idle");
  const [claude, setClaude] = useState(false);
  const [missing, setMissing] = useState(false);
  const requestId = useRef<string>();
  const buy = async () => {
    if (kit.status === "sample") { setState("sample"); return; }
    if (state === "loading") return;
    if (!claude) { setMissing(true); return; }
    setState("loading");
    track("module_checkout_start", { slug: kit.slug });
    try {
      requestId.current ??= crypto.randomUUID();
      const base = import.meta.env.VITE_SUPABASE_URL;
      if (!base) throw new Error("Unavailable");
      const response = await fetch(`${base}/functions/v1/kits-checkout`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: kit.slug, requestId: requestId.current, ...(code ? { code } : {}) }),
      });
      const result = await response.json();
      if (!response.ok || typeof result.url !== "string" || new URL(result.url).origin !== "https://checkout.stripe.com") throw new Error("Unavailable");
      // The Stripe session stays out of URLs and analytics. An opaque fragment
      // binds this return to this tab's checkout, even after a second purchase.
      try {
        sessionStorage.setItem(`kit-return:${kit.slug}`, JSON.stringify({
          requestId: requestId.current, sessionId: result.sessionId, created: Date.now(),
        }));
      } catch { /* Checkout still works when storage is blocked. */ }
      window.location.assign(result.url);
    } catch { setState("error"); }
  };
  return <div className="kit-buy"><ClaudeCheck checked={claude} onChange={value => { setClaude(value); if (value) setMissing(false); }} missing={missing} /><div className="parts-price-actions"><button className="kit-button" onClick={buy} disabled={state === "loading"} aria-disabled={state === "loading" ? true : undefined} data-ready={claude}>
    {state === "loading" ? <>Opening checkout…<SquareGrid /></> : <>{code ? "Claim this brain module, free" : "Add this brain module, $59"}<ArrowRight size={18} aria-hidden="true" /></>}
  </button><PartsFaqDrawer /></div><p className="kit-refund">{refund}</p><p className="kit-promise">{promise}</p><div className="kit-buy-status" role="status">{state === "sample" ? "This brain module is not available." : state === "error" ? (code ? "That code does not work here. Reply to the email it came in and we will sort it out." : "Checkout is unavailable. Please try again.") : ""}</div></div>;
}

type ReceiptState = "repeat" | "checking" | "unmatched" | "pending" | "recorded" | "sent" | "refunded";

function returnSession(slug: string, fragment: string): string | null {
  try {
    const token = new URLSearchParams(fragment.slice(1)).get("return");
    const stored = JSON.parse(sessionStorage.getItem(`kit-return:${slug}`) ?? "null");
    const age = Date.now() - stored?.created;
    if (token && token === stored?.requestId && age >= 0 && age < 86_400_000
      && typeof stored.sessionId === "string" && stored.sessionId) return stored.sessionId;
  } catch {
    // An unreadable tab cannot identify an order. Never create one here.
  }
  return null;
}

/** A return URL alone proves neither settlement nor delivery. */
function Receipt({ kit, member, fragment }: { kit: Kit; member: boolean; fragment: string }) {
  const [state, setState] = useState<ReceiptState>("checking");
  const [checking, setChecking] = useState(true);
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 8000);
    let active = true;
    const check = async (): Promise<ReceiptState> => {
      const base = import.meta.env.VITE_SUPABASE_URL;
      const sessionId = returnSession(kit.slug, fragment);
      if (!sessionId || !base) return "unmatched";
      const response = await fetch(`${base}/functions/v1/kits-checkout`, {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal,
        body: JSON.stringify({ action: "receipt", slug: kit.slug, sessionId }),
      });
      if (!response.ok) throw new Error("Receipt unavailable");
      const { state } = await response.json();
      if (state === "repeat" || state === "sent" || state === "refunded" || state === "recorded" || state === "pending") return state;
      throw new Error("Unknown receipt state");
    };
    void check().then(next => {
      if (!active) return;
      // A read lagging behind the webhook cannot undo a known order.
      setState(prior => prior === "recorded" && next === "pending" ? prior : next);
    }).catch(() => {
      if (!active) return;
      setFailed(true);
      setState(prior => prior === "checking" ? "pending" : prior);
    }).finally(() => {
      window.clearTimeout(timer);
      if (active) setChecking(false);
    });
    return () => { active = false; window.clearTimeout(timer); controller.abort(); };
  }, [attempt, fragment, kit.slug]);

  useEffect(() => {
    if (state === "repeat" || state === "refunded" || state === "unmatched") heading.current?.focus();
  }, [state]);

  if (state === "sent") return <Thanks kit={kit} member={member} />;
  const titles = {
    repeat: "About your free brain module",
    checking: "Checking your order…",
    refunded: "Order refunded",
    recorded: "We have your order.",
    pending: "We can’t confirm delivery yet.",
    unmatched: "We can’t confirm delivery yet.",
  };
  return <section className="kit-thanks" aria-label="Checkout">
    <div className="kit-thanks-card">
      <h2 ref={heading} tabIndex={-1} aria-live="polite">{titles[state]}</h2>
      {state === "repeat" && <p className="kit-thanks-lead">
        MAKEMYMINDUP covers one free brain module, and this email address has already used it.
        {" "}If you need help, write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>}
      {state !== "checking" && state !== "refunded" && state !== "repeat" && <>
        <p className="kit-thanks-lead">
          {state === "recorded" ? "There’s no need to order again. We’re waiting for confirmation that your email has been sent." : "Check your email before ordering again."}
          {" "}If you need help, write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        {state !== "unmatched" && <>
          <button className="kit-button" aria-disabled={checking} aria-busy={checking} onClick={() => {
            if (checking) return;
            setFailed(false);
            setChecking(true);
            setAttempt(value => value + 1);
          }}>{checking ? "Checking…" : "Check again"}</button>
          <p className="kit-buy-status" role="status">{failed ? "We couldn’t refresh your order. Please try again." : ""}</p>
        </>}
      </>}
    </div>
  </section>;
}

function Thanks({ kit, member }: { kit: Kit; member: boolean }) {
  /* The cadence is a promise of a weekly email, so it shows only while Brain
     Food is really sending (src/lib/publicationGate.ts, M7). */
  const sending = useReadLine();
  useEffect(() => { document.getElementById("kit-thanks")?.focus({ preventScroll: false }); }, []);
  return <section className="kit-thanks" id="kit-thanks" tabIndex={-1} aria-labelledby="kit-thanks-title">
    <div className="kit-thanks-card">
      <span className="kit-thanks-tick" aria-hidden="true"><Check size={26} /></span>
      <p className="kit-label">ORDER CONFIRMED</p>
      <h2 id="kit-thanks-title">Thank you. It is on its way.</h2>
      <p className="kit-thanks-lead"><strong>{kit.name}</strong> is yours. We are sending it to the email address you gave at checkout. It usually arrives within a minute. If you cannot see it, look in spam, or write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and a person will help.</p>
      <div className="kit-thanks-body">
      <ol className="kit-thanks-steps">
        <li><span>01</span><div><strong>Open the email on your Mac or Windows computer.</strong> It comes from Mindmake and has one button.</div></li>
        <li><span>02</span><div><strong>Press Download your brain module.</strong> The file saves as <code>.mcpb</code>.</div></li>
        <li><span>03</span><div><strong>Open it.</strong> <ClaudeMark size={18} /> Claude Desktop starts and asks you to press Install. Then it is in Claude.</div></li>
      </ol>
      {!member && <aside className="kit-thanks-media"><p className="kit-label">FREE{sending && <> · {PUBLICATION_CADENCE}</>}</p><strong>Read makeyourmindup, our media channel.</strong><span>What is changing in AI, and what to do about it, for leaders who make the call.</span><a className="kit-button" href="https://makeyourmindup.ai" target="_blank" rel="noreferrer">Subscribe free <ArrowRight size={18} aria-hidden="true" /></a></aside>}
      </div>
      <p className="kit-thanks-note">We will check in with you once, personally, and never send you marketing. Full refund within 14 days.</p>
    </div>
  </section>;
}

function Detail({ kit, code, catalogueHref }: { kit: Kit; code?: string; catalogueHref: string }) {
  const { search, hash } = useLocation();
  const [returned, setReturned] = useState<string | null>(null);
  useEffect(() => setReturned(new URLSearchParams(search).get("checkout")), [search]);
  const member = new URLSearchParams(search).get("member") === "1";
  return <>
    {returned === "success" && <Receipt key={hash} kit={kit} member={member} fragment={hash} />}
    <section className="kit-section kit-hero" id="kit-hero"><div><Link className="kit-back" to={catalogueHref}><ArrowLeft size={16} aria-hidden="true" /> All brain modules</Link><p className="kit-label">PART OF YOUR AI BRAIN</p><h1>{kit.name}</h1><ClaudeOnlyBadge /><p className="kit-lede">{kit.problem}</p>{kit.slug === "audit-a-decision" && <p className="kit-audit">Try it free first: <Link to="/measure-your-ai-judgement">Measure your AI judgement</Link> is the same six questions for one decision.</p>}<Buy key={kit.slug} kit={kit} code={code} />{returned === "cancelled" && <p role="status">Checkout cancelled. You can try again when you are ready.</p>}</div><Strengthens kit={kit} /></section>
    <section className="kit-section kit-detail-content">
      <div><h2>What you get</h2><ul className="kit-checks">{kit.does.map(text => <li key={text}><Check size={18} aria-hidden="true" />{text}</li>)}</ul><Link className="kit-back" to={`/${kit.door}`}>Build your AI brain<ArrowRight size={16} aria-hidden="true" /></Link></div>
      <BouncyAccordion key={kit.slug} defaultValue="judgement" items={[
        { id: "checks", title: "What it checks", content: <p>{kit.checks}</p> },
        { id: "judgement", title: "What only you can judge", content: <p>{kit.whoDecided}</p> },
        { id: "first-five", title: "Your first five minutes", content: <ol className="kit-steps">{kit.firstFiveMinutes.map(text => <li key={text}>{text}</li>)}</ol> },
        { id: "requirements", title: "What you need", content: <ul>{kit.requirements.map(text => <li key={text}>{text}</li>)}</ul> },
      ]} />
    </section>
    <div className="kit-section kit-built-wrap"><BuiltBy /></div>
    <DecisionMath />
    <Stories />
    <Suite />
    <ExitOverlay buyHref="#kit-hero" buyLabel={`Add ${kit.name}, $59`} />
  </>;
}

export default function Kits() {
  const { slug } = useParams();
  const { search } = useLocation();
  // Static HTML has no query string. Apply the member offer once React has hydrated it.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const code = mounted ? new URLSearchParams(search).get("code") || undefined : undefined;
  const memberSearch = code ? "?" + new URLSearchParams({ code }) : "";
  const catalogueHref = "/brain-modules" + memberSearch;
  const kit = catalogue.find(item => item.slug === slug);
  return <MindmakeShell onStart={() => window.location.assign("/?start=1")} siteClassName="kits-site" mainClassName={slug ? "kits-main" : "kits-main mc-main"} showMobileActionBar={false}>
    <SEO title={kit ? `${kit.name} | Part of your AI brain` : "Parts of your AI brain"} description={kit?.problem ?? "Start your AI brain one module at a time."} canonical={`/brain-modules${slug ? `/${slug}` : ""}`} noindex />
    {slug ? kit ? <Detail key={kit.slug} kit={kit} code={code} catalogueHref={catalogueHref} /> : <section className="kit-section kit-missing"><h1>This brain module is not available.</h1><Link className="kit-button" to={catalogueHref}>See the brain modules <ArrowRight size={18} aria-hidden="true" /></Link></section> : <ModuleCatalogue catalogue={catalogue} memberSearch={memberSearch} />}
  </MindmakeShell>;
}
