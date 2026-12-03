export const glossary: { t: string; d: string }[] = [
  { t: "Personal data", d: "Any data about an individual who is identifiable by or in relation to that data. The Act covers personal data in digital form, or collected offline and later digitised." },
  { t: "Processing", d: "Any automated operation on personal data: collection, recording, storage, use, sharing, disclosure, erasure and everything in between." },
  { t: "Data Principal", d: "The person the data is about: your user, your customer’s employee, a job applicant. For a child, it includes the parent or lawful guardian." },
  { t: "Data Fiduciary", d: "Whoever decides why and how personal data is processed. If you run a product with user accounts, this is almost certainly you." },
  { t: "Data Processor", d: "A party that processes data on a fiduciary’s behalf, such as your cloud host or email provider. You remain responsible for what they do." },
  { t: "Significant Data Fiduciary", d: "A fiduciary the government designates based on volume, sensitivity and risk. It carries extra duties: a Data Protection Officer in India, an independent data auditor, and periodic impact assessments and audits." },
  { t: "Consent Manager", d: "A platform registered with the Board through which people can give, manage, review and withdraw consent across services." },
  { t: "Data Protection Board", d: "The body that inquires into breaches and complaints, directs remedies and imposes penalties under the Act." },
  { t: "Specified purpose", d: "The purpose described in the notice given to the person. Consent covers only that purpose." },
  { t: "Legitimate uses", d: "A short list of situations in Section 7 where processing does not need consent, such as data a person voluntarily provides for a specified purpose, or processing required by law." },
  { t: "Personal data breach", d: "Any unauthorised processing, or accidental disclosure, acquisition, sharing, use, alteration, destruction or loss of access to personal data, that compromises its confidentiality, integrity or availability." },
  { t: "Child", d: "Anyone who has not completed 18 years of age." },
  { t: "Grievance redressal", d: "The process every fiduciary must offer for people to raise complaints. People must use it before approaching the Board." },
  { t: "Nominee", d: "A person a Data Principal nominates to exercise their rights if they die or become incapable." },
];

export const penalties = [
  { t: "Failure to take reasonable security safeguards to prevent a personal data breach", v: "Up to ₹250 crore" },
  { t: "Failure to notify the Board or affected people of a breach", v: "Up to ₹200 crore" },
  { t: "Breach of additional obligations relating to children", v: "Up to ₹200 crore" },
  { t: "Breach of additional obligations of a Significant Data Fiduciary", v: "Up to ₹150 crore" },
  { t: "Breach of a voluntary undertaking accepted by the Board", v: "Up to the penalty for the original breach" },
  { t: "Breach of any other provision of the Act or Rules", v: "Up to ₹50 crore" },
  { t: "Breach of the duties of a Data Principal", v: "Up to ₹10,000" },
];

export const penaltyFactors = [
  "The nature, gravity and duration of the breach",
  "The type and nature of the personal data affected",
  "Whether the breach was repeated",
  "Whether the company gained, or avoided a loss, as a result",
  "Whether action was taken to mitigate the effects, and how quickly and effectively",
  "Whether the penalty is proportionate and effective",
  "The likely impact of the penalty on the company",
];

export const phases = [
  {
    when: "November 2025",
    t: "Rules notified, the Board takes shape",
    d: "The DPDP Rules, 2025 are published. The provisions that set up the Data Protection Board and how it works apply straight away.",
    items: ["Definitions and the Board’s constitution", "How the Board functions as a digital office", "Appeals to the Appellate Tribunal"],
  },
  {
    when: "November 2026",
    t: "Consent managers",
    d: "One year after notification, the rule on registering and running consent managers comes into force.",
    items: ["Registration of consent managers with the Board", "Their obligations to the people who use them"],
  },
  {
    when: "May 2027",
    t: "Every core obligation",
    d: "Eighteen months after notification, the obligations most software companies care about apply.",
    items: ["Notice and consent", "Reasonable security safeguards", "Breach notification", "Retention and erasure", "Children’s data", "Rights and grievance redressal", "Significant Data Fiduciary duties"],
  },
];

export const plan = [
  {
    when: "First 30 days",
    t: "Know what you have",
    items: [
      "Build a personal data inventory across every system and vendor",
      "List every purpose you process personal data for",
      "Name an owner for privacy, breaches and grievances",
      "Stop loading analytics and marketing tags before consent",
      "Turn on MFA for production and admin tools",
    ],
  },
  {
    when: "Days 31–60",
    t: "Fix how you collect",
    items: [
      "Rewrite notices in plain language, purpose by purpose",
      "Implement consent capture, records and withdrawal",
      "Define retention periods and schedule erasure jobs",
      "Review every processor contract for data protection terms",
      "Decide how you will handle users under 18",
    ],
  },
  {
    when: "Days 61–90",
    t: "Prove it works",
    items: [
      "Publish and test access, correction, erasure and grievance requests",
      "Log access to personal data and review it",
      "Write the breach playbook and notification templates",
      "Rehearse a breach end to end",
      "Record the evidence for every control",
    ],
  },
];

export const faqs = [
  { q: "We are a B2B SaaS company. Does this apply to us?", a: "Yes. Your customers’ employees, your users and your leads are all Data Principals. Even when your customer is the fiduciary for data inside your product, you are a processor with contractual duties, and you are a fiduciary for your own account, marketing and support data." },
  { q: "We are incorporated outside India. Are we covered?", a: "The Act applies to processing outside India if it is connected to offering goods or services to people in India. If you sell to Indian users or companies, plan as if it applies." },
  { q: "Do we need to appoint a Data Protection Officer?", a: "Only Significant Data Fiduciaries must appoint a DPO based in India. Every other fiduciary must still publish the contact details of a person who can answer questions about its processing." },
  { q: "Can we still transfer data to servers outside India?", a: "Generally yes. The Act allows transfers except to countries the government restricts by notification, and sector rules such as those from the RBI may impose stricter localisation." },
  { q: "Is a privacy policy enough?", a: "No. The Act is about what your systems actually do: whether consent is captured before processing, whether data is deleted on time, whether rights requests complete. A policy that does not match the product is a liability." },
];

export const resources = [
  { href: "/dpdp/timeline", title: "Timeline", d: "What applies now, from November 2026, and from May 2027." },
  { href: "/dpdp/glossary", title: "Glossary", d: "Fourteen terms from the Act, explained for founders and engineers." },
  { href: "/dpdp/penalties", title: "Penalties", d: "The ceilings in the Schedule, and how the Board decides the amount." },
  { href: "/dpdp/checklist", title: "90-day checklist", d: "A printable plan to reach a defensible baseline in one quarter." },
];
