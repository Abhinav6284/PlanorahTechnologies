"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { services, site } from "@/lib/site";
import { buttonClass, Arrow } from "./ui/Button";

// Set FORM_ENDPOINT at build time (a form/email service that accepts a JSON POST, such as
// Formspree). Without it the form falls back to opening the visitor's email app.
const ENDPOINT = process.env.FORM_ENDPOINT || "";
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

type Status = "idle" | "sending" | "sent" | "error";

const sizes = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];

const field =
  "w-full rounded-xl bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-ink-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)] outline-none transition-shadow duration-200 hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] focus:shadow-[inset_0_0_0_1px_rgb(239_131_84/0.7),0_0_0_4px_rgb(239_131_84/0.12)]";

export function ContactForm() {
  const [interests, setInterests] = useState<string[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [emailError, setEmailError] = useState("");

  function toggle(t: string) {
    setInterests((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    const email = String(f.get("email") || "").trim();
    if (!EMAIL_RE.test(email)) {
      setEmailError("Enter a valid email address, like name@company.com.");
      (form.elements.namedItem("email") as HTMLInputElement | null)?.focus();
      return;
    }
    setEmailError("");

    // Honeypot: people never see this field, so anything in it came from a bot. Pretend it worked.
    if (String(f.get("website") || "")) {
      setStatus("sent");
      return;
    }

    const data = {
      name: String(f.get("name") || "").trim(),
      email,
      company: String(f.get("company") || "").trim(),
      size: String(f.get("size") || "") || "Not given",
      interests: interests.length ? interests.join(", ") : "Not sure yet",
      message: String(f.get("message") || "").trim(),
      consent: f.get("consent") ? "Agreed to the Privacy Policy" : "",
    };
    const subject = `Consultation request — ${data.company}`;

    if (!ENDPOINT) {
      const lines = [
        `Name: ${data.name}`,
        `Work email: ${data.email}`,
        `Company: ${data.company}`,
        `Team size: ${data.size}`,
        `Interested in: ${data.interests}`,
        "",
        data.message,
      ];
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...data, _subject: subject }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setInterests([]);
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="relative space-y-6" aria-describedby="form-note">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[14px] text-ink-2">Your name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-[14px] text-ink-2">Work email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={emailError ? true : undefined}
            aria-describedby={emailError ? "email-error" : undefined}
            onChange={() => emailError && setEmailError("")}
            className={field}
          />
          {emailError && (
            <span id="email-error" className="mt-2 block text-[13px] text-accent-ink">
              {emailError}
            </span>
          )}
        </label>
        <label className="block">
          <span className="mb-2 block text-[14px] text-ink-2">Company</span>
          <input name="company" required autoComplete="organization" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-[14px] text-ink-2">Team size</span>
          <select name="size" defaultValue="" className={`${field} appearance-none`}>
            <option value="" disabled>
              Select
            </option>
            {sizes.map((s) => (
              <option key={s} value={s}>
                {s} people
              </option>
            ))}
          </select>
        </label>
      </div>

      <fieldset>
        <legend className="mb-3 text-[14px] text-ink-2">What would you like help with?</legend>
        <div className="flex flex-wrap gap-2">
          {services.map((s) => {
            const on = interests.includes(s.title);
            return (
              <button
                key={s.slug}
                type="button"
                aria-pressed={on}
                onClick={() => toggle(s.title)}
                className={`rounded-full px-3.5 py-2 text-[13.5px] transition-[background-color,color,box-shadow] duration-200 ${
                  on
                    ? "bg-accent/15 text-ink shadow-[inset_0_0_0_1px_rgb(239_131_84/0.6)]"
                    : "bg-surface text-ink-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)] hover:text-ink"
                }`}
              >
                {s.title}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label className="block">
        <span className="mb-2 block text-[14px] text-ink-2">Tell us about your product and timeline</span>
        <textarea
          name="message"
          rows={5}
          className={`${field} resize-y`}
          placeholder="What you build, where your users are, and anything prompting this now (a customer request, a funding round, a launch)."
        />
      </label>

      {/* Honeypot, hidden from people and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex items-start gap-3 text-[14px] leading-relaxed text-ink-2">
        <input name="consent" type="checkbox" required className="mt-1 h-4 w-4 shrink-0 accent-[#EF8354]" />
        <span>
          I agree to Planorah Technologies using these details to respond to my enquiry, as described in the{" "}
          <Link href="/privacy" className="text-ink underline decoration-white/30 underline-offset-4 hover:decoration-white/70">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
        <button type="submit" disabled={status === "sending"} className={`${buttonClass("primary", "md")} disabled:opacity-60`}>
          {status === "sending" ? "Sending…" : "Book a Free Consultation"}
          <Arrow />
        </button>
        <p id="form-note" className={`text-[13px] ${status === "error" ? "text-accent-ink" : "text-ink-4"}`} aria-live="polite" role={status === "error" ? "alert" : undefined}>
          {status === "sent"
            ? ENDPOINT
              ? "Thank you. Your details have been sent, and we will reply to arrange a time."
              : "Your email app should now be open with the details filled in. Send it and we will reply to arrange a time."
            : status === "error"
              ? `Your details could not be sent. Please try again, or email us at ${site.email}.`
              : ENDPOINT
                ? "Sent to us through our form provider and used only to reply to your enquiry."
                : "Opens your email app with these details filled in, ready to send."}
        </p>
      </div>
    </form>
  );
}
