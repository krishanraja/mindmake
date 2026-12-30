/**
 * The catalogue's plain-language copy for each brain module (Krish approved the mock, 10 December 2026).
 * The detail pages keep reading kits.ts; this file only says when each module earns its keep and what it does.
 * Every person, company and figure in the examples (ModuleScenes.tsx) is invented and labelled as an example.
 */
export interface ModuleScene {
  slug: string;
  /** The moment a leader reaches for it, in their own situation. */
  moment: string;
  /** What it does, in one plain sentence. */
  does: string;
}

export interface ModuleJob {
  id: string;
  label: string;
  title: string;
  lede: string;
  slugs: string[];
}

export const moduleJobs: ModuleJob[] = [
  { id: "facts", label: "Job one", title: "Get the facts right.", lede: "For the moment before something goes out with your name on it.", slugs: ["fact-check-board-update", "fact-check-email", "check-a-number"] },
  { id: "price", label: "Job two", title: "Set a price you can hold.", lede: "For the moment a client names a number and waits for yours.", slugs: ["lowest-price", "test-a-discount"] },
  { id: "call", label: "Job three", title: "Walk in ready. Look back honestly.", lede: "For the meeting about to start, and the call you have already made.", slugs: ["meeting-brief", "audit-a-decision", "read-ai-stack"] },
  { id: "standard", label: "Job four", title: "Hold your own standard.", lede: "For the deck about to go out, the pitches in your inbox and the number the board will remember.", slugs: ["deck-on-brand", "pitch-fit", "kpi-pack-honest"] },
];

export const moduleScenes: ModuleScene[] = [
  { slug: "fact-check-board-update", moment: "The pack goes to the board tomorrow.", does: "It ties every figure, date and promise in your update to the file it came from, and flags each one your files disagree with." },
  { slug: "fact-check-email", moment: "Your cursor is on Send.", does: "It checks every name, figure, date and quote in your reply against the thread it answers, before it leaves your outbox." },
  { slug: "check-a-number", moment: "Someone tells you engagement is up 40%.", does: "It asks what the number is out of, over what period and compared with what, then what it is worth to your business." },
  { slug: "lowest-price", moment: "The client wants your quote by Friday.", does: "From your own team costs, it works out the price below which the job loses money, the price that keeps your margin, and what happens if the work runs over." },
  { slug: "test-a-discount", moment: "“We’re in, if you take 15% off.”", does: "It shows what the discount costs you in cash and in days you work for free, the most you can give, and what to ask for in return." },
  { slug: "meeting-brief", moment: "They arrive in ten minutes.", does: "One page from your own notes: who they are, what each side owes, what they last asked you, and what you still don’t know." },
  { slug: "audit-a-decision", moment: "Last week an AI helped you make a big call.", does: "Six questions show where your judgement held and where you handed it over. Each answer joins a record you can read before your next decision." },
  { slug: "read-ai-stack", moment: "You pitch to them on Monday.", does: "Name one company when you buy. You get every AI tool we can find in its public signals, each rated only as high as its evidence allows, and what to ask them. Point it at your own files and it lists what your business pays for too." },
  { slug: "deck-on-brand", moment: "The deck goes to the sponsor at noon.", does: "It reads your brand guide in its own words, checks every slide’s colours, fonts, wording and layout against it and your master template, and names the slides to fix before it goes." },
  { slug: "pitch-fit", moment: "Thirty new pitches landed this week.", does: "It scores each one against the pitches you have said yes and no to before, and tells you when your own yes rate starts to drift. With too few past verdicts, it says so and ranks nothing." },
  { slug: "kpi-pack-honest", moment: "The index opens the board pack on Thursday.", does: "It checks every input behind your headline for readings that never move, are out of date or are missing, then works the number out again from the inputs that still count." },
];
