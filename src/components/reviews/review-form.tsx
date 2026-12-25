"use client";

import { useState } from "react";

const inputClass =
  "w-full border border-stone bg-ivory px-4 py-3 text-[0.9375rem] text-espresso transition-colors placeholder:text-espresso-muted focus:border-plum focus:outline-none";
const labelClass = "mb-2 block text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted";

type Status = "idle" | "submitting" | "success" | "error";

type ApiResponse = { ok?: boolean; reference?: string; message?: string; errors?: Record<string, string> };

export function ReviewForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") ?? ""),
          email: String(data.get("email") ?? ""),
          city: String(data.get("city") ?? ""),
          state: String(data.get("state") ?? ""),
          kitten: String(data.get("kitten") ?? ""),
          format: String(data.get("format") ?? "none"),
          quote: String(data.get("quote") ?? ""),
          consent: data.get("consent") === "on",
          website: String(data.get("website") ?? ""),
        }),
      });
      const result = (await response.json().catch(() => ({}))) as ApiResponse;

      if (!response.ok || !result.ok) {
        setStatus("error");
        setErrors(result.errors ?? {});
        setMessage(result.message ?? "We could not send that review. Please try again.");
        return;
      }

      setReference(result.reference ?? "");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("The connection dropped before we got your review. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-sage-ink/40 bg-sage/40 p-8 sm:p-10">
        <p className="eyebrow text-sage-ink">Submitted</p>
        <h3 className="mt-3 text-[clamp(1.4rem,2.4vw,1.9rem)] leading-tight text-espresso">
          Thank you — your review is with us.
        </h3>
        <p className="mt-4 max-w-md text-[0.9375rem] leading-relaxed text-espresso-soft">
          Every review is read by a person before it appears on this page. We do not edit wording and
          we do not remove fair criticism. If we need to check a detail with you, we will email the
          address you gave us.
        </p>
        {reference ? (
          <p className="mt-4 text-[0.8125rem] uppercase tracking-[0.16em] text-espresso-muted">
            Reference {reference}
          </p>
        ) : null}
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-[0.8125rem] uppercase tracking-[0.18em] text-plum underline decoration-champagne decoration-1 underline-offset-4 hover:text-plum-deep"
        >
          Write another review
        </button>
      </div>
    );
  }

  return (
    <form
      className="border border-stone bg-ivory p-7 sm:p-9"
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="border-b border-stone pb-5">
        <h3 className="text-[1.5rem] text-espresso">Leave a review</h3>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-espresso-muted">
          For families who have taken a kitten home. Reviews are published with your first name and
          city, and only after we have checked them against the adoption record.
        </p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="review-name">
            Your name *
          </label>
          <input
            id="review-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="First name and surname initial"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="review-email">
            Email *
          </label>
          <input
            id="review-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
            placeholder="Used only to verify the adoption"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="review-city">
            City *
          </label>
          <input id="review-city" name="city" type="text" required className={inputClass} placeholder="City" />
        </div>
        <div>
          <label className={labelClass} htmlFor="review-state">
            State *
          </label>
          <input
            id="review-state"
            name="state"
            type="text"
            required
            maxLength={2}
            className={inputClass}
            placeholder="e.g. OR"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="review-kitten">
            Kitten&apos;s name *
          </label>
          <input
            id="review-kitten"
            name="kitten"
            type="text"
            required
            className={inputClass}
            placeholder="The name you gave them"
          />
        </div>
        <div>
          <label className={labelClass} htmlFor="review-format">
            What do you have? *
          </label>
          <select id="review-format" name="format" required className={inputClass} defaultValue="photo">
            <option value="photo">A photo of us with the cat</option>
            <option value="video">A short video of the cat at home</option>
            <option value="none">Just the written review</option>
          </select>
        </div>
      </div>

      <div className="mt-5">
        <label className={labelClass} htmlFor="review-quote">
          Your review *
        </label>
        <textarea
          id="review-quote"
          name="quote"
          rows={5}
          required
          className={inputClass}
          placeholder="What was the process like, and how is the cat settling in? Criticism is welcome — it is more useful to the next family than praise."
        />
      </div>

      <label className="mt-6 flex items-start gap-3 text-[0.9375rem] leading-relaxed text-espresso-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#5c3d4e]"
        />
        <span>
          I confirm this is my own review, and I am happy for it to be published with my name, city
          and my kitten&apos;s name.
        </span>
      </label>

      <div className="sr-only" aria-hidden="true">
        <label htmlFor="review-website">Website</label>
        <input id="review-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status === "error" && message ? (
        <div role="alert" className="mt-6 border-l-2 border-rose-ink bg-blush/40 px-5 py-4">
          <p className="text-[0.9375rem] leading-relaxed text-espresso-soft">{message}</p>
          {Object.keys(errors).length > 0 ? (
            <ul className="mt-2 grid gap-1 text-[0.875rem] leading-relaxed text-espresso-muted">
              {Object.entries(errors).map(([field, detail]) => (
                <li key={field}>{detail}</li>
              ))}
            </ul>
          ) : null}
          <p className="mt-2 text-[0.875rem] text-espresso-muted">
            Or write to{" "}
            <a href="mailto:hello@velvetpixiecattery.com" className="text-plum underline underline-offset-4">
              hello@velvetpixiecattery.com
            </a>
            .
          </p>
        </div>
      ) : null}

      <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-stone pt-6">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-[2px] bg-plum px-7 py-3.5 text-[0.8125rem] font-medium uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-plum-deep disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : "Submit review"}
          <span aria-hidden="true">→</span>
        </button>
        <p className="text-[0.8125rem] leading-relaxed text-espresso-muted">
          Nothing is published automatically. You will see a confirmation here.
        </p>
      </div>
    </form>
  );
}
