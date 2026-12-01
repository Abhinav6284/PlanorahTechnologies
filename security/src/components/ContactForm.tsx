"use client";

import { useState, type FormEvent } from "react";
import { services, site } from "@/lib/site";
import { buttonClass, Arrow } from "./ui/Button";

const sizes = ["1–10", "11–50", "51–200", "201–1,000", "1,000+"];

const field =
  "w-full rounded-xl bg-surface px-4 py-3 text-[15px] text-ink placeholder:text-ink-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.07)] outline-none transition-shadow duration-200 hover:shadow-[inset_0_0_0_1px_rgb(255_255_255/0.12)] focus:shadow-[inset_0_0_0_1px_rgb(123_147_255/0.7),0_0_0_4px_rgb(123_147_255/0.12)]";

export function ContactForm() {
  const [interests, setInterests] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  function toggle(t: string) {
    setInterests((cur) => (cur.includes(t) ? cur.filter((x) => x !== t) : [...cur, t]));
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      `Name: ${f.get("name")}`,
      `Work email: ${f.get("email")}`,
      `Company: ${f.get("company")}`,
      `Team size: ${f.get("size") || "Not given"}`,
      `Interested in: ${interests.length ? interests.join(", ") : "Not sure yet"}`,
      "",
      String(f.get("message") || ""),
    ];
    const subject = `Consultation request — ${f.get("company")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" aria-describedby="form-note">
      <div className="grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-[14px] text-ink-2">Your name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="mb-2 block text-[14px] text-ink-2">Work email</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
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
                    ? "bg-accent/15 text-ink shadow-[inset_0_0_0_1px_rgb(123_147_255/0.6)]"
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

      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-2">
        <button type="submit" className={buttonClass("primary", "md")}>
          Book a Free Consultation
          <Arrow />
        </button>
        <p id="form-note" className="text-[13px] text-ink-4" aria-live="polite">
          {sent
            ? "Your email app should now be open with the details filled in. Send it and we will reply to arrange a time."
            : "Opens your email app with these details. Nothing is stored on this site."}
        </p>
      </div>
    </form>
  );
}
