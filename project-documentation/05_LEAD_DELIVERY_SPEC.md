# Mindmake private brief and personal-read delivery

Current as of 24 December 2026, read against the source: the three screens, the deep read, the confirm link and the note of 17 December 2026, the recovery of stalled briefs and operator notices applied on 22 December 2026 (#432), and same-tab draft recovery (#442, merged 23 December 2026). This file specifies current behavior, durable privacy/product boundaries and known limitations. Historical experiments and incident narratives belong only in `history/LOG.md`. Current deployment identity is in `06_CURRENT_STATE.md`; executed backend evidence is in `website-redesign/BACKEND-RELEASE-EVIDENCE-2026-09-24.md`.

## Product and consent boundaries

The starting read is an outside view, not a finished diagnosis or advice. The visitor sees a useful preview before choosing email delivery; the work email is already collected earlier to identify the company. Do not claim the journey asks for no email before providing value.

- No public diary/Calendly link, hidden narrative input, automatic newsletter subscription or list import.
- The brief asks for no publication interest and sends none (`publicationRequested: false`). The API still accepts the field for older requests; a recorded yes is unverified interest and subscribes nobody. Publication signup uses its provider's own verified process.
- No automated nurture beyond the approved single day-14 follow-up per queued conversion source. Verification/service messages are distinct from marketing follow-up; see the implementation limit below.
- Browser-authored recommendation, company narrative, evidence or email HTML is never accepted by the backend. A tailored label is trusted only with its valid server signature.
- `queued` means provider acceptance, not actual inbox arrival and not a read receipt. The UI reports visitor and operator delivery separately.
- A failed network/email step must not remove the local brief or its available download.
- Company/profile evidence must not be fabricated. Insufficient research keeps an honest/manual route; it is not success by substitution.

## Shared private-brief journey

`src/components/mindmake/LeadBrief.tsx` owns the flow. Since 17 December 2026 (Ruling, Krish, 2026-12-17: "10X simpler, device native on each device, 10x more of an instant value add feeling, and requires 10x less cognitive load") it is three screens, one question each. Every entry (`?start=1`, `/start`, the mastheads, the footers, a route's own door) opens at screen 1.

1. **Your work email**, then **Show me**. One field; phones get the email keyboard and autofill, and Return moves on. Personal addresses are refused for research and offered a person (`personal-email`). The company read starts at once. A first name is read from a `first.last@` or `first_last@` address for the greeting only; nothing else is asked.
2. **The deep read: "{Name}, here's what I can see."** (without a name, "Here's what I can see."). The person (role, since when, the three most recent jobs ending on now), the company in its own words with its source, up to three dated outside moves with their sources, one to three category tags, then "Which is closest to your week?" with three server-signed choices written for that company and "Something else". One tap moves on; on desktop, keys 1 to 3 pick. When the read fails or is late the screen falls back to the company read and the door's generic choices; the journey carries on from the website alone.
3. **"From Krish" and the brief written for that choice.** A headline opening on the leader's name, a caption, an optional comparison figure, three parts (What AI could do, What stays with you, What to try in the next 30 days), what an outside read cannot see, one consented line from a past client story, then the sources and "An illustrative outside read, not advice." The brief is on screen at once. **Send it to me** posts the `request` action (returned time fixed to "Make room for important decisions", no publication request, no leader block, since the brief no longer asks for a division); the server emails a confirm link and the screen says "On its way. Press Confirm in the email and it's yours." **Save** opens the phone's share sheet with the self-contained HTML brief where the device can share files, and downloads it otherwise (desktop: **Download**). Under the brief, the note.

The confirm link opens `/confirm` (noindex, linked from nowhere): one sentence and one **Confirm** button that posts the `confirm` action with the values the link carries in its fragment. It never confirms on load, so a mail scanner that opens the link confirms nothing, and it clears the fragment from the address bar once read. Only after Confirm does the server send the visitor's brief and the operator digest, so nothing reaches Mindmake until the visitor presses it. An expired link says so and offers a fresh start; a refused or locked one offers a person (`code-not-accepted`). When the server confirms but the visitor email was refused (`visitorDelivery` failed), the page never says it is on its way: it keeps the button, which tries again up to the three sends the database allows, with the quiet line to a person beside it (`delivery-failed`). A confirm that fails any other way shows the same button and line (`read-failed`).

A brief whose company research failed, or whose worker stopped for more than two minutes, is finished at Confirm with the brief a company we cannot read already gets, through `mindmake_brief_claim_stalled` (migration `20261222110000`, applied on 22 December 2026).

The route sent with a researched choice (found on the live site, 30 December 2026): the deep read may anchor a choice to any lens, the server and the table take each lens only on its own routes, and every door has sent `brain` since `/ai-gtm` retired. A choice on another route's lens was refused with `choices.pressureId is not available for this entry route`, and the reader saw "That didn't send"; all three stand-in choices were among them. The page now sends the lens's own route when the door is not one of them (`routeForLens` in `src/components/mindmake/leadDelivery.ts`). `entry_route` on such a brief names the lens's route, not the door.

The line after a confirmed brief (Ruling, Krish, 2026-12-30: "Offer the phone line to everyone who confirms a brief"): as `confirm` succeeds, `submit-mindmake-brief` asks `mindmake_line_rpc` for the address's one open invite, signs it as `mindmake-line` does, and hands back `lineLink` in the confirmed response and in the visitor's brief email, never in the attached document. `/confirm` shows it only when it is `https://mindmake.co/line#` and a key. With the line switched off, a secret missing or the call failing, there is no link and the brief is unaffected. Nothing is kept beyond what section 13 of `/privacy` already says an invite keeps.

The note (Ruling, Krish, 2026-12-17: price stays out until the buyer raises it; lead with capability and the first meeting) is one system with three doors: the end of the brief (one field, the call; the brief's email and company travel with it), `?talk` on any page that mounts the brief (name, work email, company and the call; `/talk` redirects there), and the day-14 email's ask. The audit has its own hand-over, on since 30 December 2026 (`AUDIT_HANDOFF_ON` in `src/features/who-decided/handoff.ts`). The note posts `mindmake-personal-read`'s `handoff` action with reason `ask-direct` and promises "I'll reply myself within two working days."

A network retry of the same request preserves request ID and idempotency, and since #442 a reload in the same tab keeps both for up to two hours (`06_CURRENT_STATE.md`, "Commercial recovery"). A default-route/company recovery is not proof that live research succeeded.

## The deep read

`supabase/functions/brief-deep-read` (JWT off, origin-checked, rate-limited per address and per network) owns screens 2 and 3; `src/components/mindmake/deepRead/` renders them and its strict parser sends anything unexpected down the fallback path.

- **`read`** takes the work email. In parallel: the company dossier, the person (People Data Labs; skipped for shared mailboxes such as `hello@`, so they cost nothing), the homepage, outside news from the last 18 months, and (since 28 December 2026) two searches with passages from the last two years on how the business is doing and what its leaders say is hard. Up to four passages are kept: dated, naming the company, from pages that report. They are stored with the read, named in its sources and never sent to the browser. The news drops the company's own evergreen pages (blog, answers, about and similar) and profile sites (LinkedIn, Crunchbase, Wikipedia and similar), keeps its announcements, and keeps one outlet per story. One model call writes the move labels, tags and three choices; code guards the sector (several sectors read "other" unless adtech), holds tags to one to three with no fillers, and signs each choice to the company. Sources name each outlet once.
- **`brief`** takes the read and a choice. The model writes a short pitch in whole sentences, as Krish from outside the company, built on what the passages show is still unsolved: "you" and "your", never "we", "our" or "us"; plain words; no jargon. When nothing was found it says so to itself and the last line asks what is hardest. A stronger model writes it (about 8 s) and gets a second try with its reasons; if it is down or out of time the fixed brief is used, because a quicker model stood in once and stated how a company works inside. The three choices are written from the same passages. Code puts the leader's name on the headline and checks every line (length, numbers the facts do not hold, anything painful such as job losses or legal trouble, where it was read, the vendored krish-voice kill list, insider pronouns, jargon, a bare run of nouns, "I can't see" on the last line); a refused draft retries once with its reasons, for the broken lines only, then puts a stand-in that suits any business in place of a line still broken, or uses the fixed brief whole. The past-client line comes from consented proof (C-15, C-17, C-18) by sector and lens.
- **Time:** the gathering step waits at most 6 s and carries on with what arrived; the read answers within 12 s and the brief within 17 s, under the page's limits of 14 s and 19 s.
- **Storage:** each read is kept privately for 7 days and reused for the same address for 24 hours (migration `20261218120000`); `submit-mindmake-brief` accepts its `readId` and puts the deep brief in the visitor's email.

## API and server authority

The exact current contracts live in `supabase/functions/submit-mindmake-brief/core.ts`; avoid a second independently maintained interface in documentation. The brief v2 `request` sends requestId, contact.email, company.domain, allowlisted pressure/returned-time/entry-route choices, optional signed tailored choice, consent wording version, the empty honeypot and, only when the page holds a growth placement's tag (`src/lib/visitTag.ts`, page memory only, never the address), `placement` with `source` `growth-<path>` (at most 40 characters) and `medium` `referral`. It is stored as `utm_source` and `utm_medium` beside the entry route, null when absent, and anything outside that shape rejects the request; the row's CHECK constraints hold the same rule. `confirm` sends requestId, email, code and optional signed tailored choice; since 17 December 2026 the browser reads them from the confirm link's fragment (`confirmLinkUrl` in `core.ts`: `/confirm#r=&e=&c=` and, for a tailored choice, `&ti=&tl=`). Invalid/extra fields are rejected.

Server-owned work: normalize identifiers; apply hash-based abuse limits; research the company or label insufficiency; assemble from server-owned rules; store private request/delivery state; create the code and send it inside the confirm link; verify it; independently construct/send visitor and operator templates; return truthful status. Retries use delivery-specific deterministic idempotency keys.

The code is stored only as keyed hash plus nonce. Raw internet addresses/browser descriptions are not retained in private brief tables; abuse limits use one-way hashes. Private-schema data and service-role wrappers are unavailable to anonymous and ordinary authenticated browser roles. Do not read, print or archive provider secrets or OTPs in QA evidence.

## Current research provenance

`supabase/functions/_shared/enrich/orchestrate.ts` assembles the dossier with guards in `provenance.ts`:

- Brandfetch returned domain and PDL returned website must match the requested research domain exactly.
- Merge order is deterministic. A brand name needs an independently matching normalized PDL name, or a literal first-party page title corroborating that name when PDL is missing. A small company does not require a PDL record if first-party corroboration exists.
- Literal Exa/NewsAPI first-party titles can supply currency evidence. The assembler does not invoke the generated Perplexity launch-summary helper.
- The factual company read uses the corroborated provider's literal descriptor/tagline through `literalCompanyRead`. `synthesizeDescriptor` is not invoked by assembly; model paraphrases must not become unsupported company facts.
- Explicit owned alias `themindmaker.ai` (including normalized www form) researches `mindmake.co`. This is business domain configuration, not arbitrary redirect trust; it does not rewrite the visitor's email recipient. Profile lookup and signed-choice domain binding use the same canonical business.
- Useful generated pressure choices remain a separate analysis layer. Missing evidence is insufficient, not license to manufacture diagnosis or silently accept a different entity.

These checks constrain provenance, not the infallibility of external data. Stale but apparently corroborated provider content remains a risk; no test certifies all future company reads as true.

## Visitor brief, operator digest and download

Visitor output contains the chosen pressure, company read/source/evidence, what AI may carry, what the leader retains, a useful first proof, returned-time value and the illustrative/not-advice foot. It has no diary link. Reply-To reaches the operator mailbox. The operator digest contains the verified email, company/domain, choices and underlying lens, source context, generated brief, route fit and exact publication-interest state. It is a prompt for a useful human reply, never an instruction to chase or import the lead.

The proposal uses paper, an emerald cover rule, Mindmake/company identification and readable labelled sections. Browser article and HTML generator share proposal-section logic. `privateBriefHtml.ts` creates a self-contained HTML download/attachment with system fonts, no scripts and no external requests. Download remains a real file, not a link that depends on retained session state.

## Personal-read path

Personal-read request allowlist: `action, division, email, first_name, last_name, q1, q2`.
Handoff has its own separately validated contract; neither path accepts browser-authored research.

`mindmake-personal-read` supports `preview`, `send` and the separate `handoff` action. Personal read accepts the documented name, division, q1/q2 and email choices. Preview performs real research but neither persists a delivered read nor sends an email.

`synthesiseWorkingLife` generates a personal working-life interpretation using the provenance-controlled literal company read and verified profile role if available. This remains generative; it is distinct from the factual company field. Product behavior lines are deliberate templates. PDL's returned employer is cross-checked against the requested company domain; mismatch discards the person and uses company-only context instead of inventing a role.

`sanitiseDescriptor` removes unsuitable sentences before the deterministic `assessRead` gate. The gate checks specificity, identity, unsupported role assertions, generic/placeholder or duplicate prose, doom/flattery, infrastructure recitals, house voice and brevity. Refusal returns `not_worth_sending`; nothing is emailed. These heuristics cannot prove a generated paragraph true. No generic company paragraph is substituted for a failed personal interpretation and called a successful personal read.

Successful send emails the visitor, stores `public.mindmake_personal_reads` and upserts the personal-read follow-up queue. The actual API/provider/inbox/persistence path was verified; this release evidence does not claim a second complete browser walk through every personal-read UI state.

## Failure and human recovery

- Research unavailable: label it, retain useful locked choices/manual continuation; do not misidentify the business.
- Confirm email fails: do not say it is on its way. Wrong, expired (24 hours) or locked (five failed attempts) link: no final emails.
- One final delivery fails: report only the accepted one. Both fail: keep local download and human fallback.
- The operator digest fails: the daily `send-follow-ups` run sends it again, with the same key and the same limit of three tries, then logs one error by `talk_ref` while a confirmed brief stays unannounced (migration `20261222110000`).
- Provider rate limits or personal-read quality refusal: give the honest reason and an appropriate human/retry route.

`src/content/handoff.ts`, the handoff component and `mindmake-personal-read`'s handoff action define recovery for personal-read refusal/request/rate/send failures, personal-address input, brief verification failures, and unconfirmed final delivery. It also covers unmatched questions in the ask bar (`AskBar.tsx`), which no page renders today. A panel is appropriate when closed; a quiet line sits beside an available retry. Copy apologises plainly; any dry humour is about the machine, never the visitor.

Handoff reuses known details when present, allows a personal address, and does not consume the paid-read limiter. It sends no visitor email. Operator notice is rate-limited separately, at one accepted notice per address per hour (`notice_sent_at`, migration `20261222110000`). A request that could not be stored is always sent, and one neither stored nor sent answers 502, so the page gives the email address instead of claiming it was received. Personal-read storage constrains a row to a read with both answers or a handoff reason; RLS remains service-role only. Do not equate an operator send acknowledgement with inbox arrival or claim storage succeeded without the response/evidence establishing it.

## Follow-up contract

The approved sequence is a results email followed by one day-14 follow-up, not a drip campaign. Brief verification is an additional service email. `send-follow-ups` reads due rows at the configured daily 09:20 UTC schedule, uses deterministic row-based idempotency, records provider acceptance in `sent_at`, and abandons a row after three failed attempts. No publication signup occurs.

M7 (built 9 December 2026 and live; `06_CURRENT_STATE.md` holds the deployed version): the day-14 email is written by `renderFollowUpEmail` in `submit-mindmake-brief/core.ts`, beside the brief email, and promises no price, scope or offer. A brief's queue row points at its brief (`follow_up_queue.brief_request_id`, migration `20261209120000_follow_up_brief_ref.sql`, applied and read back the same day), and `send-follow-ups` reads due rows through the service-role `mindmake_follow_ups_due`, which joins the company name the research found and the chosen pressure, only for a verified brief of the same address. Then the subject is “{company}: your read, two weeks on” and the body says “Two weeks ago you asked us to read {company}. The pressure you chose was: {pressure}.” A personal read or a deleted brief gets the honest generic version, subject “Your read, two weeks on”, opening “Two weeks ago you asked us for a read, and we sent you what we found.” Both then ask “Reply with the call you are weighing. I'll reply myself within two working days.”, the promise Krish ruled on 17 December 2026 (`REPLY_PROMISE` in `src/lib/offer.ts`), and end “This is the last email we will send you.” The sender still falls back to the plain queue read if the RPC is missing, and the brief function queues without the pointer if the column is missing, so no deploy order loses a follow-up. `src/test/send-follow-ups.test.ts` and the replay `supabase/tests/follow_up_brief_ref.sql` cover it.

The Read line, “Make Your Mind Up: Brain Food, free”, links to `https://makeyourmindup.ai/?subscribe&from=mm&src=<surface>` (`brief-email`, `brief-success`, `audit`, `exit`, `day14`), where makeyourmindup counts the arrival on Substack's welcome. It shows only while makeyourmindup's `/.well-known/publication.json` says sending and its `last_brain_food_sent` is 7 days old or less (`supabase/functions/_shared/publication.ts`). The two emails read it at send time and leave the line out when it cannot be read; the site reads it at build time (`scripts/fetch-publication.mjs` into `src/data/publication.json`) and again at runtime (`src/lib/publicationGate.ts`). The brief's success step and the site-wide exit sheet carry it; the audit's close carries it only once `AUDIT_READ_LINE_ON` is switched on with Krish's yes, because the audit is locked. Subscribing stays the reader's own act on Substack.

`follow_up_queue` is unique on `(email, source)`. This prevents concurrent duplicate queue rows per source. It is **not** a lifetime “exactly two emails ever” guarantee: sources differ, old sent rows are purged and future explicit requests can create new work. Do not claim stronger enforcement than implemented. `brief2-email-cap.test.ts` guards the allowed sending surfaces; it does not establish inbox delivery or a lifetime identity cap.

The results email states: “We will send one follow-up fourteen days from now. There is no ongoing email sequence. If you hear from Krish separately, it will be because he has a useful next move, a strong fit or something worth questioning.” `src/test/mindmake-brief-backend-core.test.ts` holds it in the HTML and the plain text.

The due queue and its send-after time were verified. The daily 09:20 UTC schedule is configured in `20260828122000_mindmake_scheduled_jobs.sql`; whether the job is active is read live in Supabase (`cron.job`). No arrival of a scheduled day-14 email is recorded.

## Parts buyers: one personal check-in (Krish, 18 November 2026)

Every buyer of a brain module (first sold as a "part") is a lead for one personal check-in, never for marketing. The full promise is `BUYER_PROMISE` (`supabase/functions/_shared/kits/core.ts`), shown at Stripe checkout (the submit message) and in the receipt email. `/brain-modules` says the same in shorter words beside every buy button, in its questions and in the exit question, and so does the end of every report a module saves: no marketing emails, one personal check-in, and a free session if the module is not working.

- `kit_purchases` carries `check_in_due` (seven days after purchase), `check_in_status` (due, checked in, happy, free session offered, free session held, not needed), `check_in_note`, `check_in_at` and `promise_version`. `kit_concierge_queue` lists the check-ins to do, refunded buyers included: they are the ones to offer a free session.
- After a receipt is sent, the webhook sends one operator note to `MINDMAKE_OPERATOR_EMAIL` (idempotency `kit-operator-<session>`). It is best effort and never fails a delivery.
- Nothing is sent to a buyer automatically beyond the receipt. The check-in is written and sent by a person, and each send takes Krish's yes.
- `/brain-modules` points buyers to the full site (`/?start=1` and `/`) and the free audit at `/measure-your-ai-judgement`, and asks once per visit what is stopping a reader who moves to leave. It makes no scarcity claim.

## Retention

Deep reads (person, company, moves, choices and brief) delete seven days after creation, and are reused for the same address for 24 hours. Unverified brief requests delete seven days after creation; abuse-event hashes after 48 hours; verified requests, consent and delivery records twelve months after last update. Follow-up rows are purged seven days after sending. The private daily purge and corresponding public privacy notice are the implementation authorities. An expired confirm link is not immediate record deletion. The note's call text is deleted 90 days after it is sent (`private.mindmake_purge_talk_calls(90)`, daily at 02:23 UTC, migration `20261217130000`); the rest of the note's row follows the twelve-month rule. Earlier deletion follows the published contact address and a manually verified private process.

Synthetic release cleanup deletes only captured request/read/queue IDs constrained by the designated mailbox and source, then independently verifies zero. It must never delete all leads for convenience. Receipt emails are retained separately as evidence.

## Release evidence and repeatable verification

`06_CURRENT_STATE.md` ("Backend") holds the end-to-end proof of the confirm-link brief on 17 December 2026. The 24 September 2026 proof is dated history: it walked the earlier journey with a typed code, and its identifiers and hashes are in `website-redesign/BACKEND-RELEASE-EVIDENCE-2026-09-24.md`.

`npm run qa:brief-canary -- --rehearse` walks today's journey (work email, the read, a choice, the brief, send, the confirm link, one press) against invented answers, so it sends nothing and needs no permission. It also proves that opening the link sends nothing until the press. A live canary needs explicit designated-canary enablement and an authorized recipient. Read the confirm link in memory, never log it, wait for actual endpoint/download events, verify actual inbox receipts rather than `queued`, and record cleanup. Scope the actual outer dialog so a nested confirmation is not mistaken for a duplicate product defect.

Changes rerun relevant unit/type/lint and runtime checks, source/deployment parity, and an authorized live canary where behavior changed. A type-only redeploy can reuse prior behavior evidence only with proved runtime equivalence; record the limit. `07_DEPLOY_RUNBOOK.md` owns the complete release procedure.
