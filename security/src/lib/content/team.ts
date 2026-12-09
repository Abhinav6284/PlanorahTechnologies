/* ══════════════════════════════════════════════
   EDIT THIS — the Planorah Security team.
   Only entries with `placeholder: false` are shown on the Team page.
   To add someone, fill in an entry and set `placeholder: false`.
   ══════════════════════════════════════════════ */

export type Member = {
  name: string;
  role: string;
  bio: string;
  focus: string[];
  linkedin?: string;
  placeholder: boolean;
};

export const team: Member[] = [
  {
    name: "Abhinav Goyal",
    role: "Founder, Planorah Technologies · Privacy engineering",
    bio: "Maps where personal data lives in your code and databases, then builds the controls DPDP requires: consent logging, deletion and retention jobs, and breach-response workflows.",
    focus: ["DPDP readiness", "Data mapping", "Privacy engineering"],
    placeholder: false,
  },
];

export const disciplines = [
  {
    t: "Privacy engineering",
    d: "Consent models, retention jobs, rights workflows and data maps, designed for the way your product is built.",
  },
  {
    t: "Security safeguards baseline",
    d: "Access control, encryption, logging and backups for the systems that hold personal data.",
  },
  {
    t: "Compliance programme",
    d: "Notices, records, processor contracts and the evidence that shows your controls work.",
  },
  {
    t: "Working with your counsel",
    d: "We are not a law firm. Where a question needs a formal legal opinion, we work alongside your lawyers.",
  },
];
