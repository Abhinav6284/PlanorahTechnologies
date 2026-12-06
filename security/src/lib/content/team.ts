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
    role: "Software developer and compliance practitioner",
    bio: "Builds software at Planorah Technologies and leads the DPDP readiness work, from mapping personal data in the codebase to shipping the controls that fix the gaps.",
    focus: ["DPDP readiness", "Privacy engineering", "Data mapping"],
    placeholder: false,
  },
  {
    name: "Ruchika Bhatt",
    role: "Advocate | Litigation Associate",
    bio: "Reads the DPDP Act and Rules the way a dispute would test them, and works on notices, consent language, processor contracts and breach response.",
    focus: ["DPDP Act and Rules", "Notices and contracts", "Breach response"],
    placeholder: false,
  },
  // More people to come: copy an entry above, fill it in and set placeholder to false.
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
