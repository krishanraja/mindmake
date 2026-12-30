import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { SEO } from "@/components/SEO";
import { HumanHandoff } from "@/components/mindmake/HumanHandoff";
import { BriefReadLine } from "@/components/mindmake/LeadBrief";
import { MindmakeShell } from "@/components/mindmake/MindmakeShell";
import { CONFIRM_DONE, CONFIRM_FINISHING, LINE_OFFER_LABEL, LINE_OFFER_NOTE, buildMindmakeBriefConfirmV2, isMindmakeBriefResponseV2, lineLinkOf, type TailoredChoiceRef } from "@/components/mindmake/leadDelivery";
import { track } from "@/lib/analytics";
import { CONTACT_EMAIL } from "@/lib/publicLinks";
import "@/styles/mindmake.css";
import "@/styles/mindmake-instruments.css";

/**
 * Where the brief's email lands (the owner's ruling, 2026-12-17: a confirm link
 * replaces the six-digit code). The link carries the request, the address and
 * the code in its fragment, which never reaches a server. One press confirms.
 *
 * It never confirms on load: email systems open links to scan them, and a scan
 * must not send anybody's brief. The fragment is cleared from the address bar
 * as soon as it is read, so the code is not left in history or a shared tab.
 */

export { CONFIRM_DONE, CONFIRM_FINISHING };
export const CONFIRM_TITLE = "Confirm your email";
export const CONFIRM_ACTION = "Confirm";
export const CONFIRM_EXPIRED = "This link has expired. Start again and it takes a minute.";
export const CONFIRM_START_AGAIN = "Start again";
export const CONFIRM_REFUSED = "That link didn't work. A person can pick it up from here.";
export const CONFIRM_FAILED = "That didn't go through. Press Confirm again.";
export const CONFIRM_INCOMPLETE = "This link is incomplete. Open it again from the email.";
export const CONFIRM_RETRY_MS = 2_000;
export const CONFIRM_RETRY_ATTEMPTS = 15;

export interface ConfirmLink {
  requestId: string;
  email: string;
  code: string;
  tailored?: TailoredChoiceRef;
}

/** The link's fragment, or null when any required part is missing or malformed. Pure. */
export function parseConfirmFragment(hash: string): ConfirmLink | null {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const requestId = params.get("r") ?? "";
  const email = (params.get("e") ?? "").trim().toLowerCase();
  const code = params.get("c") ?? "";
  if (!/^[A-Za-z0-9_-]{8,128}$/.test(requestId)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return null;
  if (!/^\d{6}$/.test(code)) return null;
  const id = params.get("ti") ?? "";
  const label = params.get("tl") ?? "";
  const tailored = /^[0-9a-f]{64}$/.test(id) && label.length >= 12 && label.length <= 120 ? { id, label } : undefined;
  return { requestId, email, code, ...(tailored ? { tailored } : {}) };
}

type State = "ready" | "confirming" | "finishing" | "done" | "expired" | "refused" | "failed" | "incomplete";

const errorOf = async (error: unknown): Promise<{ status: number; code: string } | null> => {
  const context = (error as { context?: unknown } | null)?.context;
  if (!(context instanceof Response)) return null;
  const body = await context.clone().json().catch(() => null) as { error?: unknown } | null;
  return { status: context.status, code: typeof body?.error === "string" ? body.error : "" };
};

export default function Confirm() {
  const [link, setLink] = useState<ConfirmLink | null>(null);
  const [state, setState] = useState<State>("ready");
  /* Confirmed, but the email service refused the visitor's brief. */
  const [undelivered, setUndelivered] = useState(false);
  const [lineLink, setLineLink] = useState<string | null>(null);
  const attempts = useRef(0);
  const counted = useRef(false);
  /* Read once: the fragment is cleared as soon as it is read, and a second
     run of this effect (React's development double run) must not see an
     empty address and call a good link incomplete. */
  const readOnce = useRef<ConfirmLink | null | undefined>(undefined);

  useEffect(() => {
    if (readOnce.current === undefined) readOnce.current = parseConfirmFragment(window.location.hash);
    const parsed = readOnce.current;
    setLink(parsed);
    if (!parsed) setState("incomplete");
    if (window.location.hash) {
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}`);
    }
  }, []);

  const confirm = async (): Promise<void> => {
    if (!link) return;
    setUndelivered(false);
    setState((current) => (current === "finishing" ? current : "confirming"));
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { data, error } = await supabase.functions.invoke("submit-mindmake-brief", {
        body: buildMindmakeBriefConfirmV2({ requestId: link.requestId, email: link.email, code: link.code, tailored: link.tailored }),
      });
      if (error) {
        const reply = await errorOf(error);
        if (reply?.code === "request_in_progress" && attempts.current < CONFIRM_RETRY_ATTEMPTS) {
          attempts.current += 1;
          setState("finishing");
          window.setTimeout(() => void confirm(), CONFIRM_RETRY_MS);
          return;
        }
        if (reply?.code === "verification_expired") { setState("expired"); return; }
        if (reply?.code === "verification_invalid" || reply?.code === "verification_locked") { setState("refused"); return; }
        throw error;
      }
      if (!isMindmakeBriefResponseV2(data) || data.status !== "confirmed") throw new Error("not-confirmed");
      if (!counted.current) {
        counted.current = true;
        track("brief_confirm");
      }
      /* Confirmed is not sent. A refused email is said plainly, and pressing
         again tries it again (the server allows three). */
      setLineLink(lineLinkOf(data.lineLink));
      setUndelivered(data.visitorDelivery === "failed");
      setState(data.visitorDelivery === "failed" ? "failed" : "done");
    } catch {
      setState("failed");
    }
  };

  const busy = state === "confirming" || state === "finishing";

  return (
    <MindmakeShell onStart={() => window.location.assign("/?start=1")}>
      <SEO title={CONFIRM_TITLE} description="One press and your brief is on its way." canonical="/confirm" noindex />
      <article className="mm-legal-page mm-confirm-page">
        <header className="mm-container mm-legal-hero">
          <h1>{state === "done" ? "Confirmed." : CONFIRM_TITLE}</h1>
          {state === "done" ? (
            <p role="status">{CONFIRM_DONE}</p>
          ) : state === "expired" ? (
            <p role="alert">{CONFIRM_EXPIRED} <Link to="/?start=1">{CONFIRM_START_AGAIN}</Link>.</p>
          ) : state === "incomplete" ? (
            <p role="alert">{CONFIRM_INCOMPLETE} If it still does not open, email us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
          ) : (
            <p>One press and your brief is on its way to {link?.email ?? "your inbox"}.</p>
          )}
        </header>
        <div className="mm-container mm-confirm-body">
          {(state === "ready" || state === "confirming" || state === "finishing" || state === "failed") && link && (
            <button className="mm-button" data-mm-primary type="button" disabled={busy} onClick={() => { attempts.current = 0; void confirm(); }}>
              {state === "finishing" ? CONFIRM_FINISHING : CONFIRM_ACTION} <span aria-hidden="true">→</span>
            </button>
          )}
          {state === "failed" && (
            <>
              <p className="mm-form-error" role="alert">{CONFIRM_FAILED}</p>
              <HumanHandoff
                key={undelivered ? "undelivered" : "failed"}
                reason={undelivered ? "delivery-failed" : "read-failed"}
                prefill={{ email: link?.email }}
                sorryOnly={undelivered}
                asTrigger
              />
            </>
          )}
          {state === "refused" && (
            <>
              <p role="alert">{CONFIRM_REFUSED}</p>
              <HumanHandoff reason="code-not-accepted" prefill={{ email: link?.email }} />
            </>
          )}
          {/* The next step for a leader who would sooner talk (the owner,
              2026-12-30). The key sits after the #, so it reaches no server
              log; the page behind it asks before anything is kept. */}
          {state === "done" && lineLink && (
            <p className="mm-confirm-line">
              <a href={lineLink.replace("https://mindmake.co", "")} onClick={() => track("line_offer_click", { from: "confirm" })}>
                {LINE_OFFER_LABEL} <span aria-hidden="true">→</span>
              </a>
              <span>{LINE_OFFER_NOTE}</span>
            </p>
          )}
          {state === "done" && <BriefReadLine />}
        </div>
      </article>
    </MindmakeShell>
  );
}
