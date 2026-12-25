import { siteConfig } from "@/lib/site";

const redFlags = [
  {
    title: "Fake Facebook and Instagram ads",
    detail:
      "A real cattery's photos, a brand-new page, and a price too low to be true. Scam pages copy our images and rename themselves every few weeks.",
  },
  {
    title: "Stolen kitten photos",
    detail:
      "Reverse-image search a photo before you trust it. If the same picture appears across several catteries and countries, it is borrowed.",
  },
  {
    title: "WhatsApp-only sellers",
    detail:
      "We never take an adoption from a WhatsApp number alone. Every genuine arrangement runs through an email on our domain and a signed contract.",
  },
  {
    title: "Wire transfers and gift cards",
    detail:
      "No legitimate breeder asks for crypto, gift cards, or a wire to a personal name. Those payment routes exist to be irreversible.",
  },
  {
    title: "Pressure to pay today",
    detail:
      "Urgency is a tactic, not a courtesy. A real breeder will hold a conversation for days and will never lose a kitten because you asked a question.",
  },
  {
    title: "No contract, no paperwork",
    detail:
      "Registration papers, a health record and a written guarantee are the point. A seller who cannot produce them is not a breeder.",
  },
];

const verifySteps = [
  `Email us at ${siteConfig.emails.hello} and ask for the cat's registered name. We will confirm it in writing.`,
  "Check the sender: every message from us comes from an @velvetpixiecattery.com address, never a free mailbox.",
  "Ask for the health record and the contract before any payment. We send both as PDFs, no application required.",
  "Pay only through the route named in the contract, and only after you have seen the parents and the kitten on a live call.",
];

export function ScamWarnings() {
  return (
    <section
      id="scam-warnings"
      aria-labelledby="scam-warnings-title"
      className="scroll-mt-28 bg-cocoa py-16 text-ivory sm:py-20"
    >
      <div className="shell">
        <div className="max-w-3xl">
          <p className="eyebrow text-champagne-light">Scam warnings</p>
          <h2
            id="scam-warnings-title"
            className="mt-4 text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] text-ivory"
          >
            Six red flags, and how to verify us instead.
          </h2>
          <p className="mt-5 text-[1rem] leading-relaxed text-ivory/80">
            Kitten scams work because they copy a real cattery well enough to feel familiar. None of
            the checks below require you to trust us — they only require you to slow down.
          </p>
        </div>

        <ul className="mt-12 grid gap-px bg-ivory/15 sm:grid-cols-2 lg:grid-cols-3">
          {redFlags.map((flag) => (
            <li key={flag.title} className="bg-cocoa p-6">
              <span aria-hidden="true" className="block h-1.5 w-1.5 rotate-45 bg-champagne-light" />
              <h3 className="mt-4 text-[1.15rem] leading-snug text-ivory">{flag.title}</h3>
              <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-ivory/75">{flag.detail}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 grid gap-8 border border-ivory/15 bg-ivory/5 p-7 sm:p-9 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <p className="eyebrow text-champagne-light">Verification</p>
            <h3 className="mt-3 text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight text-ivory">
              How to check that it is really us
            </h3>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ivory/75">
              Do this before you send money to anyone claiming to be Velvet Pixie Cattery — including
              an account that looks exactly like ours.
            </p>
            <p className="mt-6 text-[0.8125rem] uppercase tracking-[0.16em] text-ivory/60">
              One domain · one inbox · no exceptions
            </p>
          </div>

          <ol className="grid gap-4">
            {verifySteps.map((step, index) => (
              <li
                key={step}
                className="flex gap-4 border-b border-ivory/10 pb-4 last:border-0 last:pb-0"
              >
                <span className="font-display text-[1rem] leading-none text-champagne-light">
                  0{index + 1}
                </span>
                <p className="text-[0.9375rem] leading-relaxed text-ivory/85">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
