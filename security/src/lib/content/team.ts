/* ══════════════════════════════════════════════
   EDIT THIS — the Planorah Security team.
   Replace each placeholder with a real person. Set `placeholder: false` once
   the entry is real. Photos go in public/team/ (square, at least 800×800),
   referenced as "/team/name.jpg" (the /security prefix is added for you).
   ══════════════════════════════════════════════ */

export type Member = {
  name: string;
  role: string;
  bio: string;
  focus: string[];
  photo?: string;
  linkedin?: string;
  placeholder: boolean;
};

export const team: Member[] = [
  {
    name: "Team member name",
    role: "Founder and engagement lead",
    bio: "Add two sentences on this person’s background: where they have worked, what they have built, and why they lead Planorah Security engagements.",
    focus: ["DPDP readiness", "Engagement leadership"],
    placeholder: true,
  },
  {
    name: "Team member name",
    role: "Security engineer",
    bio: "Add two sentences on this person’s background in application and cloud security, and the kinds of systems they have secured.",
    focus: ["Cloud and application security", "Incident response"],
    placeholder: true,
  },
  {
    name: "Team member name",
    role: "Privacy engineer",
    bio: "Add two sentences on this person’s experience building consent, retention and rights workflows into software products.",
    focus: ["Consent and retention", "Rights workflows"],
    placeholder: true,
  },
  {
    name: "Team member name",
    role: "Compliance analyst",
    bio: "Add two sentences on this person’s experience mapping data, writing notices and keeping compliance records current.",
    focus: ["Data mapping", "Notices and records"],
    placeholder: true,
  },
];

export const disciplines = [
  {
    t: "Privacy engineering",
    d: "Consent models, retention jobs, rights workflows and data maps, designed for the way your product is built.",
  },
  {
    t: "Application and cloud security",
    d: "Access control, encryption, logging and incident response for the systems that hold personal data.",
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

export const staffing = [
  { role: "Engagement lead", d: "Your single point of contact. Owns scope, priorities and the readout to founders." },
  { role: "Security engineer", d: "Reviews access, infrastructure and incident readiness, hands-on with your engineers." },
  { role: "Privacy engineer", d: "Maps data and designs notices, consent, retention and rights workflows." },
];
