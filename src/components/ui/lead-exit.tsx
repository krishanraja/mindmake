import { useEffect, useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import { READ_LINE_LABEL, readLineHref, useReadLine } from "@/lib/publicationGate";
import { track } from "@/lib/analytics";
import "@/styles/lead-exit.css";

/* The two ways in (Krish, 2026-11-19): the free judgement audit and the $59 brain modules.
   One card each, used on the toolkit page and in every "before you go" sheet. */
export const AUDIT_PATH = "/measure-your-ai-judgement";
export const MODULES_PATH = "/brain-modules";
/* The same two cards wherever a reader meets them (Krish, 2026-12-30: "Sometimes I
   just get two cards: the modules and the audit. That needs to be made consistent").
   The toolkit is the page that holds these two, and it is in the masthead on every
   page, so it has no card of its own. */
export type Offer = "audit" | "modules";

const CARDS: Record<Offer, { href: string; tag: string; title: string; line: string; cta: string }> = {
  audit: { href: AUDIT_PATH, tag: "Free · 6 questions", title: "Measure your AI judgement", line: "One decision you made with AI. Where your judgement held.", cta: "Start" },
  modules: { href: MODULES_PATH, tag: "Software · one-off", title: "Brain modules", line: "Software that checks the next decision before you make it.", cta: "Choose one" },
};

/** Six points of a judgement profile, or a stack of modules: each card's own mark. */
function Mark({ offer }: { offer: Offer }) {
  if (offer === "audit") {
    const point = (axis: number, r: number) => { const a = -Math.PI / 2 + axis * Math.PI / 3; return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`; };
    const ring = (r: number) => [0, 1, 2, 3, 4, 5].map(axis => point(axis, r)).join(" ");
    return <svg className="lx-mark" viewBox="0 0 100 100" aria-hidden="true">
      {[14, 28, 42].map(r => <polygon key={r} points={ring(r)} className="lx-ring" />)}
      <polygon points={[38, 30, 40, 22, 34, 26].map((r, axis) => point(axis, r)).join(" ")} className="lx-shape" />
    </svg>;
  }
  return <svg className="lx-mark" viewBox="0 0 100 100" aria-hidden="true">
    {[0, 1, 2].map(i => <rect key={i} x={18 + i * 8} y={58 - i * 18} width="52" height="22" rx="6" className={i === 2 ? "lx-shape" : "lx-ring"} />)}
  </svg>;
}

/** One step of the ladder (Krish, 2026-12-30: "ladder them differently"). The
    free audit leads as the full card; `quiet` draws the next step as a row
    under it, so no screen offers two equal choices. `from` names the surface
    in the count of presses, and nothing about the reader. */
export function LeadCard({ offer, onGo, quiet = false, from }: { offer: Offer; onGo?: () => void; quiet?: boolean; from?: string }) {
  const card = CARDS[offer];
  return <a className={`lx-card lx-${offer}${quiet ? " lx-quiet" : ""}`} href={card.href} onClick={() => {
    if (from) track("quick_way_click", { offer, from });
    onGo?.();
  }}>
    <Mark offer={offer} />
    <span className="lx-tag">{card.tag}</span>
    <strong className="lx-title">{card.title}</strong>
    <span className="lx-line">{card.line}</span>
    <span className="lx-cta">{card.cta} <ArrowRight aria-hidden="true" /></span>
  </a>;
}

const SEEN = "mindmake-exit-seen";
const seen = () => { try { return sessionStorage.getItem(SEEN) === "1"; } catch { return false; } };
const remember = () => { try { sessionStorage.setItem(SEEN, "1"); } catch { /* private mode: the page still works */ } };

/** A reader scrolling back up after reading on, by wheel, trackpad or finger, is about
    to leave (Krish, 2026-12-11): past half the page, then 600px up inside half a second.
    Above that line, or with no wheel or touch in the last 400ms, scrolling is navigation
    (the menu, an in-page link, the keyboard, a restored position) and offers nothing. */
const DEEP = 0.5, BACK_PX = 600, BACK_MS = 500, HAND_MS = 400;
/* A flick on a phone keeps the page moving after the finger has lifted, and no
   touch event fires while it does. So a finger counts as the reader's hand for
   longer than a wheel (Krish, 2026-12-30: the sheet came up on /ai-brain and
   not on the homepage, the one page that asks whose hand it was). */
const FLICK_MS = 1500;
function watchScrollBack(canShow: () => boolean, show: () => void, byHand: () => boolean) {
  let depth = 0, lastY = window.scrollY, lastT = performance.now();
  const scroll = () => {
    const now = performance.now(), y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    if (max > 0) depth = Math.max(depth, y / max);
    if (depth > DEEP && lastY - y > BACK_PX && now - lastT < BACK_MS && byHand() && canShow()) show();
    if (now - lastT > BACK_MS) { lastY = y; lastT = now; }
  };
  window.addEventListener("scroll", scroll, { passive: true });
  return () => window.removeEventListener("scroll", scroll);
}

/** The homepage offers on a mouse crossing the top edge and staying outside, or on a
    reader scrolling back up by hand. Menu, keyboard and restored positions stay quiet. */
function watchHomepageDeparture(isReady: () => boolean, show: () => void) {
  let pending: number | undefined, handAt = -Infinity, handFor = HAND_MS;
  const cancel = () => window.clearTimeout(pending);
  const hand = () => { handAt = performance.now(); handFor = HAND_MS; };
  const finger = () => { handAt = performance.now(); handFor = FLICK_MS; };
  const notHand = () => { handAt = -Infinity; cancel(); };
  const canShow = () => isReady() && document.visibilityState === "visible" &&
    !document.querySelector('[role="dialog"][aria-modal="true"]:not([aria-hidden="true"]):not([inert]):not([hidden]), dialog[open]');

  const leave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || event.buttons || event.relatedTarget ||
        event.clientY > 0 || event.clientX < 0 || event.clientX > window.innerWidth || !canShow()) return;
    cancel();
    pending = window.setTimeout(() => { if (canShow()) show(); }, 400);
  };

  const stopScroll = watchScrollBack(canShow, () => { cancel(); show(); }, () => performance.now() - handAt < handFor);
  document.addEventListener("pointerout", leave);
  document.addEventListener("pointerover", cancel);
  document.addEventListener("pointerdown", cancel);
  document.addEventListener("keydown", notHand);
  document.addEventListener("click", notHand, true);
  document.addEventListener("visibilitychange", cancel);
  window.addEventListener("wheel", hand, { passive: true });
  window.addEventListener("touchmove", finger, { passive: true });
  window.addEventListener("blur", cancel);
  return () => {
    cancel();
    stopScroll();
    document.removeEventListener("pointerout", leave);
    document.removeEventListener("pointerover", cancel);
    document.removeEventListener("pointerdown", cancel);
    document.removeEventListener("keydown", notHand);
    document.removeEventListener("click", notHand, true);
    document.removeEventListener("visibilitychange", cancel);
    window.removeEventListener("wheel", hand);
    window.removeEventListener("touchmove", finger);
    window.removeEventListener("blur", cancel);
  };
}

/** Offers share one impression per visit. The homepage has its own navigation-safe trigger. */
export function useExitIntent(enabled = true, homepage = false) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!enabled || seen() || new URLSearchParams(window.location.search).has("checkout")) return;
    const readyAt = performance.now() + 8000;
    let offered = false;
    const isReady = () => !offered && performance.now() >= readyAt && !seen();
    const show = () => { if (!isReady()) return; offered = true; remember(); track("exit_offer_shown", { homepage }); setOpen(true); };
    if (homepage) return watchHomepageDeparture(isReady, show);

    const leave = (event: MouseEvent) => { if (!event.relatedTarget && event.clientY <= 0) show(); };
    const stopScroll = watchScrollBack(() => true, show, () => true);
    document.addEventListener("mouseout", leave);
    return () => { document.removeEventListener("mouseout", leave); stopScroll(); };
  }, [enabled, homepage]);
  return [open, setOpen] as const;
}

/** The Read line under the cards (M7): a quiet link in the dismissal's own
    style, shown only while Brain Food is sending. */
function ReadLine({ onGo }: { onGo: () => void }) {
  if (!useReadLine()) return null;
  return <a className="lx-dismiss" href={readLineHref("exit")} target="_blank" rel="noreferrer" onClick={onGo}>
    {READ_LINE_LABEL} <span aria-hidden="true">↗</span>
  </a>;
}

/** "Before you go": a centred dialog on a desktop, a sheet from the bottom on a phone.
    `read` adds the Read line; the site-wide sheet carries it, the audit's own does not. */
export function LeadExit({ offers, enabled = true, homepage = false, read = false }: { offers: Offer[]; enabled?: boolean; homepage?: boolean; read?: boolean }) {
  const [open, setOpen] = useExitIntent(enabled, homepage);
  const previousFocus = useRef<HTMLElement | null>(null);
  return <Dialog.Root open={open} onOpenChange={setOpen}>
    <Dialog.Portal><Dialog.Overlay className="lx-overlay" /><Dialog.Content className="lx-sheet" aria-describedby={undefined} onOpenAutoFocus={event => {
      if (homepage) previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      event.preventDefault();
      (event.currentTarget as HTMLElement).focus();
    }} onCloseAutoFocus={event => {
      if (homepage && previousFocus.current?.isConnected) {
        event.preventDefault();
        previousFocus.current.focus({ preventScroll: true });
        previousFocus.current = null;
      }
    }}>
      <span className="lx-handle" aria-hidden="true" />
      <Dialog.Title className="lx-heading">Before you go</Dialog.Title>
      <Dialog.Close className="lx-close" aria-label="Close"><X aria-hidden="true" /></Dialog.Close>
      <div className={`lx-cards lx-ladder lx-count-${offers.length}`}>{offers.map((offer, i) => <LeadCard key={offer} offer={offer} quiet={i > 0} from="exit" onGo={() => setOpen(false)} />)}</div>
      {read && <ReadLine onGo={() => setOpen(false)} />}
      <Dialog.Close className="lx-dismiss">No thanks</Dialog.Close>
    </Dialog.Content></Dialog.Portal>
  </Dialog.Root>;
}

/* Pages that ask their own question on the way out, or must stay quiet: the brain modules ask
   "What's stopping you?", the audit offers the modules, and the receipt, feedback, alumni
   and private line pages carry no offer. */
const OWN_EXIT = /^\/(?:brain-modules|measure-your-ai-judgement|2-minute-ai-upgrade-toolkit|kits|parts|feedback|alumni|optout|line|l)(?:\/|$)/;
export function SiteExit({ pathname }: { pathname: string }) {
  return <LeadExit key={pathname} offers={["audit", "modules"]} enabled={!OWN_EXIT.test(pathname)} homepage={pathname === "/"} read />;
}
