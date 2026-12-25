"use client";

import Link from "next/link";
import { useState } from "react";

import { Ornament } from "@/components/ui/ornament";
import { StatusPill } from "@/components/kittens/status-pill";
import type { Kitten, Litter } from "@/data";

type Selection = {
  kitten: Kitten;
  litter: Litter;
  parents: { sire?: string; dam?: string };
  breedLabel: string;
  bornLabel: string;
};

type Status = "idle" | "submitting" | "success" | "error";

type ApiResponse = {
  ok?: boolean;
  reference?: string;
  message?: string;
  errors?: Record<string, string>;
};

const inputClass =
  "w-full border border-stone bg-ivory px-4 py-3 text-[0.9375rem] text-espresso transition-colors placeholder:text-espresso-muted focus:border-plum focus:outline-none aria-[invalid=true]:border-rose-ink";
const labelClass = "mb-2 block text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted";
const hintClass = "mt-2 text-[0.8125rem] leading-relaxed text-espresso-muted";

const homeTypes = [
  { value: "own", label: "We own our home" },
  { value: "rent", label: "We rent" },
  { value: "other", label: "Other arrangement" },
];

const timelines = [
  { value: "asap", label: "As soon as a match is available" },
  { value: "3-6-months", label: "3–6 months" },
  { value: "6-12-months", label: "6–12 months" },
  { value: "flexible", label: "Flexible — I would rather wait for the right cat" },
];

const agreements = [
  {
    name: "vetExamAgreement",
    title: "Vet exam within 72 hours",
    body: "I will take the kitten to my own veterinarian within 72 hours of pickup, at my cost, and share the findings.",
  },
  {
    name: "spayNeuterAgreement",
    title: "Spay or neuter by six months",
    body: "I will have the cat spayed or neutered by six months of age and send proof to health@velvetpixiecattery.com.",
  },
  {
    name: "indoorOnlyAgreement",
    title: "Indoor-only home, for life",
    body: "The cat will live indoors only — no free roaming outdoors, and any outdoor time is in an enclosed catio.",
  },
  {
    name: "noDeclawAgreement",
    title: "No declawing, ever",
    body: "I understand declawing is a deal-breaker. Scratching posts, not surgery.",
  },
  {
    name: "lifetimeReturnAgreement",
    title: "Lifetime take-back",
    body: "If I can no longer care for the cat, it comes back to Velvet Pixie Cattery — never a shelter, never a resale.",
  },
] as const;

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p role="alert" className="mt-2 text-[0.8125rem] leading-relaxed text-rose-ink">
      {message}
    </p>
  );
}

function SectionHeading({ number, title, note }: { number: string; title: string; note?: string }) {
  return (
    <div className="mb-6 border-b border-stone pb-4">
      <div className="flex items-baseline gap-3">
        <span className="font-display text-[0.9375rem] text-gold-ink">{number}</span>
        <h2 className="text-[1.375rem] leading-tight text-espresso">{title}</h2>
      </div>
      {note ? <p className={hintClass}>{note}</p> : null}
    </div>
  );
}

export function ApplicationForm({ selection }: { selection?: Selection }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");
  const [homeType, setHomeType] = useState<string>("own");
  const [hasOtherPets, setHasOtherPets] = useState<string>("no");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      applicantName: String(data.get("applicantName") ?? ""),
      email: String(data.get("email") ?? ""),
      phone: String(data.get("phone") ?? ""),
      location: String(data.get("location") ?? ""),
      homeType: String(data.get("homeType") ?? "own"),
      landlordApproval: data.get("landlordApproval") === "yes",
      householdMembers: String(data.get("householdMembers") ?? ""),
      hasOtherPets: hasOtherPets === "yes",
      otherPetsDetails: String(data.get("otherPetsDetails") ?? ""),
      vetReference: String(data.get("vetReference") ?? ""),
      breedExperience: String(data.get("breedExperience") ?? ""),
      breedPreference: String(data.get("breedPreference") ?? "either"),
      kittenPreference: String(data.get("kittenPreference") ?? ""),
      timeline: String(data.get("timeline") ?? "flexible"),
      breedingRights: data.get("breedingRights") === "on",
      referralSource: String(data.get("referralSource") ?? ""),
      message: String(data.get("message") ?? ""),
      indoorOnlyAgreement: data.get("indoorOnlyAgreement") === "on",
      noDeclawAgreement: data.get("noDeclawAgreement") === "on",
      spayNeuterAgreement: data.get("spayNeuterAgreement") === "on",
      vetExamAgreement: data.get("vetExamAgreement") === "on",
      lifetimeReturnAgreement: data.get("lifetimeReturnAgreement") === "on",
      website: String(data.get("website") ?? ""),
    };

    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as ApiResponse;

      if (!response.ok || !result.ok) {
        setStatus("error");
        setErrors(result.errors ?? {});
        setMessage(result.message ?? "We could not send that application. Please try again.");
        return;
      }

      setReference(result.reference ?? "");
      setStatus("success");
      form.reset();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setStatus("error");
      setMessage("The connection dropped before we got your application. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-stone bg-ivory p-8 sm:p-10">
        <Ornament className="text-gold-ink" />
        <h2 className="mt-5 text-[clamp(1.6rem,3vw,2.1rem)] leading-tight text-espresso">
          Application received.
        </h2>
        <p className="mt-4 text-[1rem] leading-relaxed text-espresso-soft">
          Thank you — a person reads every answer, usually within three business days. A copy of
          your application is on its way to your inbox, and the full details are with us at
          adoptions@velvetpixiecattery.com.
        </p>
        {reference ? (
          <p className="mt-5 inline-block border border-champagne/70 bg-sand/40 px-4 py-2 text-[0.8125rem] uppercase tracking-[0.16em] text-espresso">
            Reference {reference}
          </p>
        ) : null}
        <ul className="mt-7 grid gap-3 border-t border-stone pt-6 text-[0.9375rem] leading-relaxed text-espresso-soft">
          <li>We read the application and reply with matching kittens or litters.</li>
          <li>If it is a fit, you receive the contract and health guarantee to review.</li>
          <li>A reservation is only discussed after both of those steps.</li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/care-guides"
            className="border border-espresso/25 px-6 py-3 text-[0.8125rem] uppercase tracking-[0.18em] text-espresso transition-colors hover:border-espresso hover:bg-espresso hover:text-ivory"
          >
            Read the care guides
          </Link>
          <Link
            href="/kittens"
            className="px-2 py-3 text-[0.8125rem] uppercase tracking-[0.18em] text-plum hover:text-plum-deep"
          >
            <span className="link-underline">Back to available kittens</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-stone bg-ivory p-7 sm:p-9">
      {selection ? (
        <div className="mb-8 border border-champagne/60 bg-sand/40 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[0.75rem] uppercase tracking-[0.2em] text-gold-ink">Applying for</p>
            <StatusPill status={selection.kitten.status} />
          </div>
          <p className="mt-2 font-display text-[1.5rem] leading-tight text-espresso">
            {selection.kitten.name}
          </p>
          <p className="mt-1 text-[0.9375rem] text-espresso-muted">
            {selection.breedLabel} · {selection.litter.name} · born {selection.bornLabel}
          </p>
          {selection.parents.sire || selection.parents.dam ? (
            <p className="mt-1 text-[0.875rem] text-espresso-muted">
              Parents: {selection.parents.sire ?? "—"} × {selection.parents.dam ?? "—"}
            </p>
          ) : null}
          {selection.kitten.status !== "available" ? (
            <p className="mt-3 text-[0.875rem] leading-relaxed text-espresso-soft">
              This kitten is not open for a new reservation. Send the application anyway and we will
              consider you for the next litter from the same pairing.
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="mb-8 flex items-baseline justify-between gap-4">
        <p className="text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted">
          Six sections · about five minutes
        </p>
        <span className="text-[0.8125rem] uppercase tracking-[0.16em] text-espresso-muted">
          * required
        </span>
      </div>

      {/* 01 — Contact */}
      <fieldset className="mb-10">
        <legend className="sr-only">Contact information</legend>
        <SectionHeading number="01" title="Contact" note="So we can reply to a person, not a form." />
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="applicantName">
              Full name *
            </label>
            <input
              id="applicantName"
              name="applicantName"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.applicantName)}
              className={inputClass}
              placeholder="First and last name"
            />
            <FieldError message={errors.applicantName} />
          </div>
          <div>
            <label className={labelClass} htmlFor="email">
              Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(errors.email)}
              className={inputClass}
              placeholder="you@example.com"
            />
            <FieldError message={errors.email} />
          </div>
          <div>
            <label className={labelClass} htmlFor="phone">
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              className={inputClass}
              placeholder="Optional — used for the video call"
            />
          </div>
          <div>
            <label className={labelClass} htmlFor="location">
              City &amp; state *
            </label>
            <input
              id="location"
              name="location"
              type="text"
              autoComplete="address-level2"
              required
              aria-invalid={Boolean(errors.location)}
              className={inputClass}
              placeholder="Where the kitten will live"
            />
            <FieldError message={errors.location} />
          </div>
        </div>
      </fieldset>

      {/* 02 — Home */}
      <fieldset className="mb-10">
        <legend className="sr-only">Home environment</legend>
        <SectionHeading
          number="02"
          title="Home environment"
          note="A Devon Rex or Sphynx is a house cat that expects company. We ask because the answer changes the match."
        />
        <div className="grid gap-6">
          <div>
            <span className={labelClass}>Do you own or rent?</span>
            <div className="grid gap-2 sm:grid-cols-3">
              {homeTypes.map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 border border-stone bg-alabaster/40 px-4 py-3 text-[0.9375rem] text-espresso-soft transition-colors has-[:checked]:border-plum has-[:checked]:bg-blush/40"
                >
                  <input
                    type="radio"
                    name="homeType"
                    value={option.value}
                    checked={homeType === option.value}
                    onChange={() => setHomeType(option.value)}
                    className="accent-plum"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          {homeType === "rent" ? (
            <div>
              <label className={labelClass} htmlFor="landlordApproval">
                Does your lease allow cats?
              </label>
              <select id="landlordApproval" name="landlordApproval" className={inputClass} defaultValue="yes">
                <option value="yes">Yes, and I can provide the pet addendum</option>
                <option value="no">Not yet — I will ask before a reservation</option>
              </select>
              <p className={hintClass}>
                A reservation is never taken on an unapproved lease. Tell us the timeline and we will
                work around it.
              </p>
            </div>
          ) : null}

          <div>
            <label className={labelClass} htmlFor="householdMembers">
              Who lives at home?
            </label>
            <textarea
              id="householdMembers"
              name="householdMembers"
              rows={3}
              className={inputClass}
              placeholder="Adults, children and their ages, anyone with allergies, how often the house is empty"
            />
          </div>
        </div>
      </fieldset>

      {/* 03 — Pets & vet */}
      <fieldset className="mb-10">
        <legend className="sr-only">Other pets and veterinary care</legend>
        <SectionHeading
          number="03"
          title="Other pets &amp; your vet"
          note="Existing animals are not a problem. An existing plan is what we look for."
        />
        <div className="grid gap-6">
          <div>
            <span className={labelClass}>Do you have other pets?</span>
            <div className="flex gap-2">
              {[
                { value: "no", label: "No" },
                { value: "yes", label: "Yes" },
              ].map((option) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 border border-stone bg-alabaster/40 px-5 py-3 text-[0.9375rem] text-espresso-soft transition-colors has-[:checked]:border-plum has-[:checked]:bg-blush/40"
                >
                  <input
                    type="radio"
                    name="hasOtherPets"
                    value={option.value}
                    checked={hasOtherPets === option.value}
                    onChange={() => setHasOtherPets(option.value)}
                    className="accent-plum"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          {hasOtherPets === "yes" ? (
            <div>
              <label className={labelClass} htmlFor="otherPetsDetails">
                Tell us about them
              </label>
              <textarea
                id="otherPetsDetails"
                name="otherPetsDetails"
                rows={3}
                className={inputClass}
                placeholder="Species, ages, temperament, whether they are vaccinated and spayed or neutered"
              />
            </div>
          ) : null}

          <div>
            <label className={labelClass} htmlFor="vetReference">
              Your veterinarian
            </label>
            <input
              id="vetReference"
              name="vetReference"
              type="text"
              className={inputClass}
              placeholder="Practice name and town — or say that you are still choosing one"
            />
            <p className={hintClass}>
              Not required to apply. A first-time owner with a plan is a better fit than a veteran who
              has not thought about it.
            </p>
          </div>
        </div>
      </fieldset>

      {/* 04 — Experience */}
      <fieldset className="mb-10">
        <legend className="sr-only">Experience with the breed</legend>
        <SectionHeading
          number="04"
          title="Experience &amp; timing"
          note="Hairless and curly-coated cats are not low-maintenance. Honest answers help us match you well."
        />
        <div className="grid gap-6">
          <div>
            <label className={labelClass} htmlFor="breedExperience">
              Experience with cats, Devon Rex or Sphynx
            </label>
            <textarea
              id="breedExperience"
              name="breedExperience"
              rows={4}
              className={inputClass}
              placeholder="Cats you have lived with, breed research you have done, what you know about bathing, ears and warmth"
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="timeline">
                When are you hoping to bring a kitten home?
              </label>
              <select id="timeline" name="timeline" className={inputClass} defaultValue="flexible">
                {timelines.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="referralSource">
                How did you find us?
              </label>
              <input
                id="referralSource"
                name="referralSource"
                type="text"
                className={inputClass}
                placeholder="Referral, Instagram, TICA listing…"
              />
            </div>
          </div>
        </div>
      </fieldset>

      {/* 05 — Kitten preference */}
      <fieldset className="mb-10">
        <legend className="sr-only">Kitten preference</legend>
        <SectionHeading
          number="05"
          title="Kitten preference"
          note="A specific kitten is a preference, never a guarantee. The pairing and the kitten's health decide the timing."
        />
        <div className="grid gap-6">
          <div>
            <span className={labelClass}>Breed</span>
            <div className="grid gap-2 sm:grid-cols-3">
              {[
                { value: "either", label: "Either breed" },
                { value: "devon-rex", label: "Devon Rex" },
                { value: "sphynx", label: "Sphynx" },
              ].map((option, index) => (
                <label
                  key={option.value}
                  className="flex cursor-pointer items-center gap-3 border border-stone bg-alabaster/40 px-4 py-3 text-[0.9375rem] text-espresso-soft transition-colors has-[:checked]:border-plum has-[:checked]:bg-blush/40"
                >
                  <input
                    type="radio"
                    name="breedPreference"
                    value={option.value}
                    defaultChecked={index === 0}
                    className="accent-plum"
                  />
                  {option.label}
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className={labelClass} htmlFor="kittenPreference">
              Kitten or litter you are applying for
            </label>
            <input
              id="kittenPreference"
              name="kittenPreference"
              type="text"
              readOnly={Boolean(selection)}
              defaultValue={selection ? selection.kitten.slug : ""}
              className={`${inputClass} ${selection ? "cursor-not-allowed bg-alabaster/70 text-espresso-muted" : ""}`}
              placeholder="Name the kitten, or leave blank to join the waitlist"
            />
            <p className={hintClass}>
              {selection
                ? "Locked to the kitten you chose. Remove the kitten from the link to apply for the next litter instead."
                : "Leave this empty if you would rather be matched to the next litter."}
            </p>
          </div>

          <div className="border border-stone bg-alabaster/40 p-5">
            <label className="flex items-start gap-3 text-[0.9375rem] leading-relaxed text-espresso-soft">
              <input type="checkbox" name="breedingRights" className="mt-1.5 accent-plum" />
              <span>
                I am interested in breeding rights.
                <span className="mt-1 block text-[0.875rem] text-espresso-muted">
                  Breeding placements are rare, priced separately, and only with a signed breeding
                  contract. Read the{" "}
                  <Link href="/breeding-rights" className="text-plum underline decoration-champagne decoration-1 underline-offset-4">
                    terms
                  </Link>
                  .
                </span>
              </span>
            </label>
          </div>

          <div>
            <label className={labelClass} htmlFor="message">
              Anything else we should know?
            </label>
            <textarea
              id="message"
              name="message"
              rows={4}
              className={inputClass}
              placeholder="Colour or sex preferences, other animals, travel plans, questions"
            />
          </div>
        </div>
      </fieldset>

      {/* 06 — Agreements */}
      <fieldset className="mb-8">
        <legend className="sr-only">Agreements</legend>
        <SectionHeading
          number="06"
          title="The five commitments"
          note="These are also in the adoption contract. If any of them does not fit, this is the wrong cattery for you — and that is fine."
        />
        <div className="grid gap-3">
          {agreements.map((item) => (
            <label
              key={item.name}
              className="flex cursor-pointer items-start gap-3 border border-stone bg-alabaster/30 p-4 text-[0.9375rem] leading-relaxed text-espresso-soft transition-colors has-[:checked]:border-plum/60 has-[:checked]:bg-blush/30"
            >
              <input type="checkbox" name={item.name} required className="mt-1.5 accent-plum" />
              <span>
                <span className="block text-espresso">{item.title} *</span>
                <span className="mt-1 block text-[0.875rem] text-espresso-muted">{item.body}</span>
              </span>
            </label>
          ))}
        </div>
        <FieldError
          message={
            errors.indoorOnlyAgreement ??
            errors.noDeclawAgreement ??
            errors.spayNeuterAgreement ??
            errors.vetExamAgreement ??
            errors.lifetimeReturnAgreement
          }
        />
      </fieldset>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && message ? (
        <div role="alert" className="mb-6 border-l-2 border-rose-ink bg-blush/40 px-5 py-4">
          <p className="text-[0.9375rem] leading-relaxed text-espresso-soft">{message}</p>
          <p className="mt-2 text-[0.875rem] text-espresso-muted">
            Or write to{" "}
            <a href="mailto:adoptions@velvetpixiecattery.com" className="text-plum underline underline-offset-4">
              adoptions@velvetpixiecattery.com
            </a>{" "}
            and we will pick it up from there.
          </p>
        </div>
      ) : null}

      <div className="flex flex-col gap-4 border-t border-stone pt-6 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center gap-2 bg-plum px-7 py-3.5 text-[0.8125rem] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-plum-deep disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : "Send application"}
          <span aria-hidden="true">→</span>
        </button>
        <p className="max-w-xs text-[0.8125rem] leading-relaxed text-espresso-muted">
          No fee, no payment details, ever. Applications go to adoptions@velvetpixiecattery.com.
        </p>
      </div>
    </form>
  );
}
