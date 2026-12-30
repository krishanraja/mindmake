import { useState } from "react";
import { SEO } from "@/components/SEO";
import { LeadBrief } from "@/components/mindmake/LeadBrief";
import { MindmakeShell } from "@/components/mindmake/MindmakeShell";
import "@/styles/mindmake.css";
import { CONTACT_EMAIL } from "@/lib/publicLinks";
import { AnalyticsChoiceReset } from "@/components/CookieConsent";
import { talkDirectPrivacy } from "@/lib/talk";

const talkLine = talkDirectPrivacy();

const sections = [
  {
    title: "1. Who we are",
    body: <><p>Mindmake is the public brand of Mindmaker LLC, a United States company, and Mindmaker Ltd, a United Kingdom company. Mindmaker LLC and Mindmaker Ltd are responsible for the personal information described in this policy. You can contact us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p></>,
  },
  {
    title: "2. What we collect",
    body: <><p>We collect only what is needed for the part of Mindmake you choose to use.</p><ul><li>For a private starting brief: your work email, the company we read from that email, the problem you choose, the page where you began and, if you arrived from one of our placements, which one. We ask for a work address rather than a personal one because the read is built from the company behind it.</li><li>For a personal read: your first and last name, your work email, the part of the business you work in and the company we read from that email.</li>{talkLine && <li>{talkLine}</li>}<li>For a general message: your name, email, company if supplied and the message.</li><li>For a brain module: your email, which module you chose, the code you used if any, the company you name if the module needs one, and the payment reference. Stripe takes the payment, and we never see your full card number.</li><li>For paid work: the business information, files, notes and payment records needed to do the agreed work.</li><li>For the publication: your email and subscription choices, handled through the publication provider.</li><li>For the website: basic visit information and the privacy choice stored on your device.</li></ul><p>The private brief uses public information to prepare the read: about the company (its own website, recent public news and business data providers) and about the person behind the work email, from a business data provider (job title, when they started and earlier employers). It shows this back to you on screen before anything is sent. A work address that names a role, such as hello@, is not looked up as a person. It stores the resulting company read, the brief choices and delivery records. The private brief database does not store the code inside the confirm link, your raw internet address or a plain description of your browser. It stores one-way security codes made from some of this information to limit abuse.</p></>,
  },
  {
    title: "3. Why we use it",
    body: <><p>Before you confirm your email, we use the information to research the company, prepare the brief, send the confirm link and protect the service from misuse. Nothing is sent to us from the brief until you press Confirm.</p><p>After confirmation, Mindmake tries to send your brief to you and a separate fit summary to our team. The summary contains your email, company, choices, where you arrived from, public company read and a server-made starting recommendation. Either email can fail on its own. No automated sales sequence follows.</p><p>The same details, without the company read, also go to Control Centre, the private system Mindmake runs its work from, so that we see your brief and nothing waits unanswered. Your email address is kept there only to see when we have replied, and a payment record is matched to your brief by a reference code, never by your name. Your name and company, never your email address, are also put as one row in our private sales sheet, a Google Sheet, so that we can follow your brief through to a conversation.</p><p>We may also use information to take steps you ask for before a contract, to carry out a contract, to meet a legal duty and for the reasonable needs of running, protecting and improving Mindmake.</p></>,
  },
  {
    title: "4. Who helps us handle it",
    body: <><p>Mindmake uses trusted providers for website hosting, data storage, email, company research, AI services, website analytics (Plausible, and Google Analytics and Microsoft Clarity if you allow them), payments and publication delivery. These providers process information for the service they supply. Some may process data outside your country.</p><p>In three places our pages check makeyourmindup.ai, our publication's own site, to see whether its weekly email is sending, so they only offer the publication while it is: after you confirm a brief, on the confirmation page after you get a brain module, and when the "Before you go" box opens. The check is a plain request for a public file. It sends nothing you typed, picked or bought. Like any web request, it reaches that site with the details your browser always sends, such as your IP address.</p><p>We do not sell personal information. We may share it when the law requires this, when a business transfer requires it or when you ask us to.</p><p>You can ask for the current provider list and transfer safeguards by emailing us.</p></>,
  },
  {
    title: "5. Analytics and your device",
    body: <><p>The site counts visits with Plausible, which sets no cookies. If you allow it, Google Analytics and Microsoft Clarity also set cookies to show which pages help. Clarity records how a page is used, such as scrolls, clicks and taps, with anything you type and the private brief hidden. Both stay off until you choose Allow, and nothing is sent to Google or Microsoft before then. The site does not use advertising cookies. Your choice is kept on your device so the site can remember it.</p><p><AnalyticsChoiceReset /></p><p>External sites, including the Mindmake publication, have their own privacy terms.</p></>,
  },
  {
    title: "6. Two emails, and then nothing",
    body: <><p>When you ask us to send your brief, we first send an email with a Confirm button so we know the address is yours. After you press it you receive two emails: your results, and one follow-up fourteen days later. Those two are everything. There is no sales sequence behind them and no newsletter.</p><p>To send that one follow-up we keep your email address, the date it is due and a link to your brief, so the follow-up can name your company and the problem you chose. The record is deleted 7 days after the email is sent, and sooner if you ask. The publication is a separate choice that you make yourself, and nothing from this website subscribes you to it.</p></>,
  },
  {
    title: "7. How long we keep it",
    body: <><p>The research behind a brief (the person and company read, and the brief written from it) is kept for 7 days, then deleted. A second visit within a day reuses it rather than repeating the lookup. It is stored against a one-way code made from your email, never the address itself.</p><p>A private-brief confirm link works for 24 hours. Five failed tries stop it. The code inside it is not stored.</p><p>Private-brief records are deleted on a schedule. A request that is never confirmed is deleted 7 days after it was made. The one-way abuse-limit records are deleted after 48 hours. A confirmed request, together with its consent and delivery records, is deleted 12 months after it last changed. The follow-up record described above is deleted 7 days after that email is sent. The copy in Control Centre is deleted 12 months after it last changed, like the brief itself. The row with your name and company in our sales sheet is not deleted on a schedule: it is kept as a normal business record, and removed when you ask. You can ask for earlier deletion at any time. We first check the request really comes from you, then delete the record unless a legal duty requires part of it to be kept elsewhere.</p><p>Other information is kept only while it is needed for the reason it was collected, an active customer relationship, security, normal business records or a legal duty. You can ask what is held and why it is held.</p></>,
  },
  {
    title: "8. Your choices and rights",
    body: <><p>Depending on where you live, you may be able to ask for a copy, correction, deletion, restriction or transfer of your personal information. You may also object to some uses.</p><p>You can leave the publication at any time through its unsubscribe link. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> for any other request. If you are in the UK and remain unhappy, you may complain to the Information Commissioner's Office. People elsewhere may contact their local data authority.</p></>,
  },
  {
    title: "9. Security",
    body: <><p>We use access controls and established service providers to protect information. No internet service can promise perfect security. Please do not put secrets or sensitive personal information into the public brief form.</p></>,
  },
  {
    title: "10. Changes",
    body: <><p>We may update this notice when the service or the law changes. The latest date will appear at the top of this page.</p></>,
  },
  {
    title: "11. If Mindmake emailed you first",
    body: <><p>Sometimes I write to people I haven't met, because something about their work suggests Mindmake could help. This is how that works.</p><p><strong>Who we are.</strong> Mindmake, Mindmaker LLC, a United States company, and Mindmaker Ltd, a United Kingdom company. You can reach me at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p><p><strong>What we hold about you.</strong> Your name, your work email address, your company and your role, and the one thing that made me write: a page on your company's website, a public profile or talk, or a public event list. We never buy lists and never use a personal email address.</p><p><strong>Why.</strong> To tell you about Mindmake's advisory work when it fits your role. We rely on our legitimate interest in reaching businesses that may need it, and we only write to work addresses in the United Kingdom and the United States.</p><p><strong>How often.</strong> One email, and at most one follow-up if there is something new to say. Then we stop.</p><p><strong>How long we keep it.</strong> If you don't reply, we delete your details 90 days after the first email. If you reply "stop" or use the link at the bottom of any email, we delete your email address and everything we hold about you at once. We keep only a one-way fingerprint of the address, which cannot be turned back into it, so that it is never added again.</p><p><strong>Who sees it.</strong> Only us and the email service we send through. We never sell or share your details.</p><p><strong>Your choices.</strong> Reply "stop" to any email, use the one-click link at the bottom of it, or write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, and we stop at once. You can also ask what we hold, ask us to correct it or ask us to delete it. If you are in the United Kingdom and are unhappy with how we handled your details, you can complain to the Information Commissioner's Office (ico.org.uk).</p></>,
  },
  {
    title: "12. CTRL, your Brain",
    body: <><p>CTRL, at ctrl.mindmake.co, is the Brain Mindmake runs inside a Sprint. It is invite-only for now. This section covers what it keeps.</p><ul><li><strong>Signing in.</strong> You sign in with a six-digit code sent to your email, or with Google. Google gives CTRL your name, email address and profile picture, and nothing else from your Google account.</li><li><strong>Your Brain.</strong> CTRL keeps what you write, say, save, upload or connect, and what your Brain builds from it, such as your decisions and the sources behind them. When you speak to it, your voice note is turned into text.</li><li><strong>Who helps.</strong> Providers host the service and store your Brain. AI providers read your material only to answer you. An email provider sends the daily Brain email, which goes only to people who turn it on, with an unsubscribe link in every email.</li><li><strong>Your advisor.</strong> If you work with a Mindmake advisor in a Sprint, they see only what you choose to share with them.</li><li><strong>Leaving.</strong> In CTRL's settings you can download everything you have saved, or press "Delete my Brain and account" to delete both.</li></ul><p>We do not sell anything in your Brain.</p></>,
  },
  {
    title: "13. The line you can ring or message",
    body: <><p>We may give you a private link to a phone number where you talk to software about your work. When you confirm a brief, the confirmation page and the email with your brief carry that link. If we also offer you WhatsApp, the same applies there. This section says what we keep.</p><ul><li><strong>Before you talk.</strong> We keep a one-way code made from your email address, your first name if we know it, and which wording you agreed to and when. We turn the phone number you will use into a one-way code and do not store the number.</li><li><strong>While you talk.</strong> The sound of the call is not recorded. What is said is written down so that the software can answer. ElevenLabs keeps that written record for 30 days, and the person who runs Mindmake can read it until then. Then it is deleted.</li><li><strong>Who helps.</strong> ElevenLabs runs the voice, Anthropic&rsquo;s AI works out what to say, Twilio carries the phone call, and Meta carries the messages if you use WhatsApp. These providers process your words and your phone number for the service they supply.</li><li><strong>What we keep.</strong> The short lines you choose to keep, and any words you changed them to. If a conversation ends before you have chosen, up to three lines wait on your page for your answer. For a line you left out, we keep a one-way code instead of its words, so that it does not come back. We do not copy the rest of the conversation. We also keep when it took place, how long it lasted, whether it was a call or a message, and whether you asked to talk to a person at Mindmake. The person who runs Mindmake can read the lines you keep and the ones still waiting.</li><li><strong>How long.</strong> Your link lasts 60 days, then your lines and codes are deleted. A line you never answered is deleted after 30 days. If we cannot match a conversation to a link, we keep none of its words and delete the rest after 30 days.</li><li><strong>Deleting it.</strong> Press "Delete everything" on your private page. Your lines, your name and the code made from your phone number are deleted at once, and the empty record within a day. The written record at ElevenLabs goes after its 30 days, or sooner if you email us.</li></ul></>,
  },
] as const;

export default function Privacy() {
  const [briefOpen, setBriefOpen] = useState(false);

  return (
    <MindmakeShell onStart={() => setBriefOpen(true)}>
      <SEO title="Privacy policy" description="How Mindmake collects, uses and protects information." canonical="/privacy" />
      <article className="mm-legal-page">
        <header className="mm-container mm-legal-hero">
          <h1>Privacy policy.</h1>
          <p>This page explains what Mindmake collects, why it is needed and the choices you have.</p>
          <small>Last updated: 30 December 2026</small>
        </header>
        <div className="mm-container mm-legal-sections">
          {sections.map((section) => <section key={section.title}><h2>{section.title}</h2><div>{section.body}</div></section>)}
        </div>
      </article>
      <LeadBrief open={briefOpen} onClose={() => setBriefOpen(false)} />
    </MindmakeShell>
  );
}
