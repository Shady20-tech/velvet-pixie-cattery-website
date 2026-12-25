"use client";

import { useState } from "react";

type Status = "idle" | "submitting" | "success" | "error";

type ApiResponse = {
  ok?: boolean;
  reference?: string;
  message?: string;
  errors?: Record<string, string>;
};

const inputClass =
  "w-full border border-stone bg-ivory px-4 py-3 text-[0.9375rem] text-espresso transition-colors placeholder:text-espresso-muted focus:border-plum focus:outline-none";
const labelClass = "mb-2 block text-[0.8125rem] uppercase tracking-[0.2em] text-espresso-muted";

const topics = [
  { value: "general", label: "A general question" },
  { value: "kitten", label: "Kitten availability" },
  { value: "health", label: "Health records or a vet question" },
  { value: "existing-adopter", label: "I already adopted from you" },
  { value: "press", label: "Press or collaboration" },
];

const deliveryOptions = [
  { value: "", label: "No preference yet" },
  { value: "pickup", label: "Pickup in Tampa, Florida" },
  { value: "flight-nanny", label: "In-cabin flight nanny" },
  { value: "unsure", label: "Not sure — I would like advice" },
];

export function EnquiryForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reference, setReference] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const delivery = String(data.get("deliveryPreference") ?? "");

    const payload = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      topic: String(data.get("topic") ?? "general"),
      deliveryPreference: delivery || undefined,
      message: String(data.get("message") ?? ""),
      website: String(data.get("website") ?? ""),
    };

    setStatus("submitting");
    setErrors({});
    setMessage("");

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => ({}))) as ApiResponse;

      if (!response.ok || !result.ok) {
        setStatus("error");
        setErrors(result.errors ?? {});
        setMessage(result.message ?? "We could not send that message. Please try again.");
        return;
      }

      setReference(result.reference ?? "");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setMessage("The connection dropped before we got your message. Please try again.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-stone bg-ivory p-8">
        <p className="eyebrow">Message sent</p>
        <h2 className="mt-4 text-[1.5rem] leading-tight text-espresso">Thank you — we have it.</h2>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-espresso-soft">
          Enquiries are answered personally, usually within two business days. A confirmation is on
          its way to your inbox.
        </p>
        {reference ? (
          <p className="mt-4 text-[0.8125rem] uppercase tracking-[0.16em] text-espresso-muted">
            Reference {reference}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="border border-stone bg-ivory p-7 sm:p-8">
      <div className="grid gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="enquiry-name">
              Your name *
            </label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              className={inputClass}
              placeholder="First and last name"
            />
            {errors.name ? (
              <p role="alert" className="mt-2 text-[0.8125rem] text-rose-ink">
                {errors.name}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor="enquiry-email">
              Email *
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              className={inputClass}
              placeholder="you@example.com"
            />
            {errors.email ? (
              <p role="alert" className="mt-2 text-[0.8125rem] text-rose-ink">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label className={labelClass} htmlFor="enquiry-topic">
            What is this about?
          </label>
          <select id="enquiry-topic" name="topic" className={inputClass} defaultValue="general">
            {topics.map((topic) => (
              <option key={topic.value} value={topic.value}>
                {topic.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="enquiry-delivery">
            How are you thinking about travel? <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <select id="enquiry-delivery" name="deliveryPreference" className={inputClass} defaultValue="">
            {deliveryOptions.map((option) => (
              <option key={option.value || "none"} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-espresso-muted">
            Pickup is in Tampa, Florida. When travel is needed it is an in-cabin flight nanny — never
            cargo — and the cost is quoted in the application packet.
          </p>
        </div>

        <div>
          <label className={labelClass} htmlFor="enquiry-message">
            Your message *
          </label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={5}
            required
            className={inputClass}
            placeholder="Ask anything — breed care, timelines, health records, or whether an old photo you saw is really ours"
          />
          {errors.message ? (
            <p role="alert" className="mt-2 text-[0.8125rem] text-rose-ink">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="sr-only" aria-hidden="true">
          <label htmlFor="enquiry-website">Website</label>
          <input id="enquiry-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        {status === "error" && message ? (
          <div role="alert" className="border-l-2 border-rose-ink bg-blush/40 px-5 py-4">
            <p className="text-[0.9375rem] leading-relaxed text-espresso-soft">{message}</p>
            <p className="mt-2 text-[0.875rem] text-espresso-muted">
              Or write to{" "}
              <a href="mailto:hello@velvetpixiecattery.com" className="text-plum underline underline-offset-4">
                hello@velvetpixiecattery.com
              </a>
              .
            </p>
          </div>
        ) : null}

        <div className="flex flex-col gap-4 border-t border-stone pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center justify-center gap-2 bg-plum px-7 py-3.5 text-[0.8125rem] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-plum-deep disabled:cursor-not-allowed disabled:opacity-70"
          >
            {status === "submitting" ? "Sending…" : "Send enquiry"}
            <span aria-hidden="true">→</span>
          </button>
          <p className="max-w-xs text-[0.8125rem] leading-relaxed text-espresso-muted">
            Goes to hello@velvetpixiecattery.com. Never to a DM.
          </p>
        </div>
      </div>
    </form>
  );
}
