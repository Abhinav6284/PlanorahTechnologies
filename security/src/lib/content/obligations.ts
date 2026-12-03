export type Obligation = {
  slug: string;
  ref: string;
  title: string;
  short: string;
  law: string[]; // what the Act and Rules say, in plain English
  meaning: string; // what it means in a software product
  checklist: string[];
  gaps: string[];
  code?: { caption: string; lang: string; source: string };
  solutions: string[];
};

export const obligations: Obligation[] = [
  {
    slug: "notice",
    ref: "Sec. 5 · Rule 3",
    title: "Notice",
    short: "Tell people what you collect, why, and how to exercise their rights.",
    law: [
      "Every request for consent must be accompanied or preceded by a notice. It must tell the person what personal data you will process and for what purpose, how they can withdraw consent, how they can exercise their rights, and how they can complain to the Data Protection Board.",
      "The Rules require the notice to stand on its own, separate from other information, and to be clear and plain. It must give an itemised description of the personal data and the specific purpose, along with the goods, services or uses that processing makes possible.",
      "People must be able to read the notice in English or in any language listed in the Eighth Schedule to the Constitution. Where you processed data on the basis of consent before the Act took effect, you must give notice as soon as reasonably practicable.",
    ],
    meaning:
      "A privacy policy buried in the footer is not enough. Notice has to appear at the moment you ask for data, describe each purpose separately, and link to working mechanisms for withdrawal, rights requests and grievances.",
    checklist: [
      "List every purpose for which you process personal data, and the data each one needs",
      "Show an itemised notice at sign-up and wherever new data is collected",
      "Link the notice to working withdrawal, rights and grievance mechanisms",
      "Offer the notice in the Indian languages your users speak",
      "Version every notice and record which version each person saw",
      "Plan notices for users who signed up before the Act took effect",
    ],
    gaps: [
      "One long policy covering every purpose at once",
      "No record of which notice a user accepted",
      "Notice available only in English for a regional-language product",
    ],
    solutions: ["privacy-implementation", "readiness-assessment"],
  },
  {
    slug: "consent",
    ref: "Sec. 6",
    title: "Consent",
    short: "Free, specific, informed and as easy to withdraw as to give.",
    law: [
      "Consent must be free, specific, informed, unconditional and unambiguous, given by a clear affirmative action, and limited to the personal data necessary for the specified purpose. Any part of a consent that infringes the Act is invalid to that extent.",
      "People can withdraw consent at any time, and withdrawing must be comparable in ease to giving it. Once consent is withdrawn, you and your processors must stop processing within a reasonable time, unless the law allows otherwise.",
      "If there is ever a dispute, the burden of proving that a notice was given and consent was obtained lies on the Data Fiduciary. People may also give, manage and withdraw consent through a registered Consent Manager.",
    ],
    meaning:
      "Pre-ticked boxes, consent bundled into the terms of service, and analytics that fire before anyone clicks anything all fail this test. You need a consent model in code, records you can produce on demand, and withdrawal that reaches every downstream tool.",
    checklist: [
      "Model consent per purpose, not as one global flag",
      "Keep analytics, advertising and marketing tools off until consent is recorded",
      "Store consent records: who, what purpose, which notice version, when, how",
      "Put withdrawal one step away in settings, and propagate it to every processor",
      "Never make a service conditional on consent it does not need",
      "Decide whether you will support Consent Managers",
    ],
    gaps: [
      "Tag managers that load every script on page load",
      "Consent captured in the UI but never stored",
      "Withdrawal that updates a flag but does not stop downstream syncing",
    ],
    code: {
      caption: "Gating an analytics SDK on recorded consent, instead of loading it on every page.",
      lang: "ts",
      source: `// Load analytics only after the user has consented to the "analytics" purpose.
const consent = await consentStore.get(user.id);

if (consent.granted("analytics")) {
  await loadAnalytics();
}

consentStore.onWithdraw("analytics", async () => {
  analytics.reset();                         // stop collection in this session
  await processors.notifyWithdrawal(user.id, "analytics");
});`,
    },
    solutions: ["privacy-implementation", "readiness-assessment"],
  },
  {
    slug: "security-safeguards",
    ref: "Sec. 8(5) · Rule 6",
    title: "Security safeguards",
    short: "Reasonable safeguards to prevent a personal data breach.",
    law: [
      "A Data Fiduciary must protect personal data in its possession or under its control, including data processed by its processors, by taking reasonable security safeguards to prevent a personal data breach.",
      "The Rules set minimum measures. They include securing data through encryption, obfuscation, masking or virtual tokens; controlling access to the systems that hold it; keeping visibility of access through logs, monitoring and review; and measures such as backups to keep processing going if data is compromised.",
      "Logs and related personal data must be kept for a period to help detect and investigate unauthorised access, and contracts with processors must require them to take safeguards too. Failing to take reasonable safeguards carries the highest penalty in the Act: up to ₹250 crore.",
    ],
    meaning:
      "Security is now a legal duty with a price on it. For a software company that means least-privilege production access, encryption and masking of sensitive fields, logging of who accessed personal data, tested backups, and evidence that all of it is in place.",
    checklist: [
      "Enforce MFA and least-privilege roles on production and admin tools",
      "Encrypt personal data at rest and in transit; mask or tokenise sensitive fields",
      "Log access to personal data and review it",
      "Keep logs for the retention period the Rules require",
      "Test restores from backups",
      "Put security obligations in every processor contract",
    ],
    gaps: [
      "Shared database credentials across the team",
      "Admin panels that show full personal data to everyone",
      "Logs that record errors but not who looked at what",
    ],
    solutions: ["safeguards-review", "ongoing-support"],
  },
  {
    slug: "breach-notification",
    ref: "Sec. 8(6) · Rule 7",
    title: "Breach notification",
    short: "Tell the Board and every affected person, without delay.",
    law: [
      "If a personal data breach happens, the Data Fiduciary must notify the Data Protection Board and each affected Data Principal.",
      "Affected people must be told without delay, in plain language: what happened, including its nature, extent, timing and location; the likely consequences for them; what you are doing to reduce harm; what they can do to protect themselves; and who they can contact.",
      "The Board must also be told without delay, followed by a detailed report on the facts, cause, mitigation and notifications made. The notified Rules set that follow-up at 72 hours of becoming aware of the breach, unless the Board allows longer. Failing to notify carries a penalty of up to ₹200 crore.",
    ],
    meaning:
      "You need to be able to detect a breach, decide quickly that it is one, work out exactly whose data was affected, and send accurate notices, all within days. That only works if roles, templates and data maps exist before the incident.",
    checklist: [
      "Name a breach owner and a deputy",
      "Write a playbook: detect, contain, assess, decide, notify, review",
      "Prepare notification templates for the Board and for affected people",
      "Make sure you can query which people a compromised system affects",
      "Rehearse a realistic incident at least once a year",
      "Keep a record of every incident and decision",
    ],
    gaps: [
      "No agreed definition of when an incident becomes a breach",
      "No way to list the people affected by a compromised table or bucket",
      "Notification drafted from scratch in the middle of an incident",
    ],
    solutions: ["safeguards-review", "ongoing-support"],
  },
  {
    slug: "data-principal-rights",
    ref: "Sec. 11–14 · Rule 14",
    title: "Rights of data principals",
    short: "Access, correction, erasure, grievance and nomination.",
    law: [
      "People have the right to obtain a summary of their personal data and the processing done with it, and the identities of other fiduciaries and processors it has been shared with. They can ask for their data to be corrected, completed, updated or erased.",
      "Every fiduciary must offer a readily available means of grievance redressal, and people must use it before going to the Board. People can also nominate someone to exercise their rights if they die or become incapable.",
      "The Rules require you to publish on your website or app how to make these requests and what identifiers are needed, and to respond to grievances within a period you publish, which cannot exceed 90 days.",
    ],
    meaning:
      "Requests will arrive, and they must complete. That means an intake people can find, verification proportionate to the request, routing to every system that holds a copy, and records showing what you did and when.",
    checklist: [
      "Publish how to make access, correction, erasure and grievance requests",
      "Verify identity without collecting more data than necessary",
      "Generate an access summary from your data inventory",
      "Fan erasure out to every system and vendor, then confirm",
      "Track each request against your published response time",
      "Support nominees and guardians",
    ],
    gaps: [
      "Requests handled by whoever reads the support inbox",
      "Erasure that stops at the primary database",
      "No published grievance contact or timeline",
    ],
    code: {
      caption: "An erasure request fanned out to every system in the data inventory, with a record of each result.",
      lang: "ts",
      source: `// Erase a person's data everywhere the inventory says it lives.
const systems = inventory.systemsHolding(request.principalId);

const results = await Promise.allSettled(
  systems.map((s) => s.erase(request.principalId)),
);

await rightsLog.record(request.id, systems.map((s, i) => ({
  system: s.name,
  outcome: results[i].status === "fulfilled" ? "erased" : "failed",
})));`,
    },
    solutions: ["rights-workflows", "data-discovery"],
  },
  {
    slug: "retention-and-erasure",
    ref: "Sec. 8(7) · Rule 8",
    title: "Retention and erasure",
    short: "Delete data when the purpose ends, and make processors do the same.",
    law: [
      "Unless the law requires you to keep it, you must erase personal data once the person withdraws consent or as soon as it is reasonable to assume the specified purpose is no longer being served, whichever is earlier. Your processors must erase it too.",
      "The purpose is treated as no longer served if the person has not approached you or exercised their rights for a prescribed period. For large e-commerce, online gaming and social media platforms, the Rules set that period at three years, and require at least 48 hours’ notice before erasure.",
      "The Rules also require certain personal data, traffic data and logs to be kept for at least one year, so retention design has to balance both duties.",
    ],
    meaning:
      "Keeping everything forever is now a liability. Every category of personal data needs a retention period, an owner and an automated job that enforces it, including in warehouses, exports and vendor tools.",
    checklist: [
      "Set a retention period for every data category and system",
      "Automate erasure with scheduled jobs, not manual clean-ups",
      "Cover warehouses, exports, logs and vendor tools, not just the main database",
      "Handle inactive accounts, with advance notice where the Rules require it",
      "Document data you must keep for other laws, and why",
      "Tell processors to erase, and get confirmation",
    ],
    gaps: [
      "Retention defined in policy but never enforced in code",
      "Analytics and warehouse copies kept indefinitely",
      "Deleted accounts that live on in exports and spreadsheets",
    ],
    code: {
      caption: "A nightly job that enforces a retention rule on closed accounts.",
      lang: "sql",
      source: `-- Erase contact details 90 days after an account is closed,
-- unless a legal hold applies.
DELETE FROM user_contacts c
USING accounts a
WHERE c.account_id = a.id
  AND a.closed_at < now() - interval '90 days'
  AND a.legal_hold = false;`,
    },
    solutions: ["privacy-implementation", "data-discovery"],
  },
  {
    slug: "childrens-data",
    ref: "Sec. 9 · Rule 10",
    title: "Children’s personal data",
    short: "Verifiable parental consent, and no tracking or targeting.",
    law: [
      "Under the Act, a child is anyone under 18. Before processing a child’s personal data you must obtain verifiable consent from a parent or lawful guardian, and the same applies to a person with a disability who has a lawful guardian.",
      "You must not process data in a way likely to harm a child’s well-being, and you must not track, behaviourally monitor or target advertising at children.",
      "The Rules describe how to verify that the person consenting is an identifiable adult, such as through reliable details already held or a virtual token from an authorised entity. Certain classes of fiduciary and purposes, such as some healthcare and educational uses, are exempted from parts of these duties.",
    ],
    meaning:
      "If minors can realistically use your product, you need an honest age signal, a parental consent flow that verifies the parent, and a product experience for minors with tracking and ad targeting switched off.",
    checklist: [
      "Decide, with evidence, whether children use your product",
      "Add an age signal at sign-up proportionate to your risk",
      "Build verifiable parental consent for under-18 users",
      "Turn off tracking, behavioural monitoring and targeted ads for minors",
      "Check whether a Rules exemption applies to your use case",
      "Review child safety in product design",
    ],
    gaps: [
      "A ‘13+’ checkbox carried over from other regimes",
      "The same analytics and ad SDKs for every user",
      "Parental consent collected without verifying the parent",
    ],
    solutions: ["privacy-implementation", "readiness-assessment"],
  },
  {
    slug: "processors",
    ref: "Sec. 8(1)–(2) · Sec. 16",
    title: "Processors and transfers",
    short: "You remain responsible for every vendor that touches your data.",
    law: [
      "A Data Fiduciary is responsible for complying with the Act for any processing it undertakes or that is done on its behalf by a Data Processor, whatever the contract says.",
      "You may engage a processor only under a valid contract. Processors must erase personal data when you tell them to, and your contracts must require them to take reasonable security safeguards.",
      "Personal data may be transferred outside India except to countries the government restricts by notification. Sector rules, for example in financial services, may impose stricter localisation.",
    ],
    meaning:
      "Your cloud host, email provider, analytics tools, support desk and AI model providers are all processors. You need a list of them, contracts that cover data protection, and a way to make them erase data on request.",
    checklist: [
      "Keep a list of every processor and what data it receives",
      "Put data protection and security terms in every processor contract",
      "Confirm each processor can erase data on instruction",
      "Record where each processor stores and processes data",
      "Review new vendors and SDKs before they are added",
      "Check sector rules on localisation that apply to you",
    ],
    gaps: [
      "SDKs added by marketing without any review",
      "Click-through vendor terms with no data protection clauses",
      "No way to request erasure from a vendor",
    ],
    solutions: ["data-discovery", "ongoing-support"],
  },
];

export const obligationBySlug = (slug: string) => obligations.find((o) => o.slug === slug);
