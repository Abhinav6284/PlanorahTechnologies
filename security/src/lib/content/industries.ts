export type Industry = {
  slug: string;
  name: string;
  short: string;
  stake: string;
  data: string[];
  risks: { t: string; d: string }[];
  obligations: string[]; // slugs of the obligations that bite hardest
  path: string[]; // recommended solution slugs, in order
  faqs: { q: string; a: string }[];
  focus: string[];
};

export const industries: Industry[] = [
  {
    slug: "b2b-saas",
    name: "B2B SaaS",
    short: "Processor for your customers, fiduciary for your own users.",
    stake:
      "Your customers are fiduciaries and you are their processor, while you are also a fiduciary for your own users and leads. Enterprise deals now arrive with security questionnaires and data processing agreements attached.",
    data: ["Customer employee accounts and roles", "Data your customers upload into the product", "Leads, billing contacts and support conversations", "Usage telemetry and audit logs"],
    risks: [
      { t: "Two roles at once", d: "Obligations differ for data you control and data you process for customers, and contracts must reflect both." },
      { t: "Tenant boundaries", d: "A single access control mistake can expose one customer’s data to another." },
      { t: "Sales friction", d: "Unanswered security questionnaires slow or stop enterprise deals." },
    ],
    obligations: ["processors", "security-safeguards", "data-principal-rights"],
    path: ["readiness-assessment", "safeguards-review", "ongoing-support"],
    faqs: [
      { q: "Who is the fiduciary for data inside our product?", a: "Usually your customer, with you as processor, as long as you only process it on their instructions. For your own marketing, billing and account data, you are the fiduciary." },
      { q: "Can you help with customer security questionnaires?", a: "With the parts about safeguards and data handling, yes, using the baseline and data map we build with you." },
    ],
    focus: ["Processor and vendor mapping", "Tenant isolation and access control", "Safeguards evidence for customer reviews"],
  },
  {
    slug: "ai-startups",
    name: "AI startups",
    short: "Prompts, logs and training data are personal data too.",
    stake:
      "Training data, prompts, logs and model outputs can all contain personal data. Purpose limits, retention and erasure are hard to honour once data reaches a dataset or a third-party model.",
    data: ["User prompts and uploaded files", "Conversation logs and model outputs", "Training and fine-tuning datasets", "Feedback and evaluation data"],
    risks: [
      { t: "Purpose creep", d: "Data collected to answer a request is reused to train models without a clear purpose or notice." },
      { t: "Erasure in datasets", d: "Once data is in a training set, honouring erasure requests becomes difficult." },
      { t: "Model providers", d: "Third-party model APIs are processors with their own retention and region choices." },
    ],
    obligations: ["notice", "retention-and-erasure", "processors"],
    path: ["data-discovery", "privacy-implementation", "ongoing-support"],
    faqs: [
      { q: "Can we train on user data?", a: "Only for a purpose you have clearly given notice of and, where needed, obtained consent for. Many teams separate product use from training and make training opt-in." },
      { q: "Are model API providers processors?", a: "In most set-ups, yes. Their contracts, retention settings and regions need the same review as any other processor." },
    ],
    focus: ["Training and inference data mapping", "Prompt and log retention", "Mapping data sent to model providers"],
  },
  {
    slug: "fintech",
    name: "Fintech",
    short: "Higher stakes, more regulators, stricter safeguards.",
    stake:
      "Financial and identity data carry high breach impact, and DPDP sits alongside sector rules on data storage, outsourcing and cybersecurity. The safeguards bar is higher here.",
    data: ["Identity and KYC documents", "Bank, card and transaction data", "Credit and income information", "Device and location signals for fraud checks"],
    risks: [
      { t: "Breach impact", d: "Financial data enables fraud, so incidents are costly and closely scrutinised." },
      { t: "Overlapping rules", d: "DPDP obligations sit alongside sector requirements on localisation, outsourcing and cybersecurity." },
      { t: "Long retention duties", d: "Some records must be kept for years, which has to be reconciled with erasure requests." },
    ],
    obligations: ["security-safeguards", "breach-notification", "retention-and-erasure"],
    path: ["safeguards-review", "readiness-assessment", "rights-workflows"],
    faqs: [
      { q: "Does DPDP override sector localisation rules?", a: "No. The Act says stricter requirements under other laws continue to apply, so sector rules still govern where certain data must be stored." },
      { q: "Can we keep KYC data after an account closes?", a: "Where another law requires it, yes. The retention schedule should record which law and for how long." },
    ],
    focus: ["Safeguards and breach readiness", "Retention alongside sector record-keeping", "Vendor and processor mapping"],
  },
  {
    slug: "healthtech",
    name: "Healthtech",
    short: "The most sensitive data you can hold.",
    stake:
      "Health information is among the most sensitive data you can hold. Patients expect discretion, and consent has to be precise about who sees what, and why.",
    data: ["Medical history, prescriptions and reports", "Appointment and consultation records", "Wearable and device readings", "Insurance and payment details"],
    risks: [
      { t: "Sensitivity", d: "Exposure of health data causes real harm and lasting loss of trust." },
      { t: "Many hands", d: "Clinicians, labs, pharmacies and insurers all touch the same records." },
      { t: "Granular consent", d: "Patients need to understand and control who sees which parts of their data." },
    ],
    obligations: ["consent", "security-safeguards", "data-principal-rights"],
    path: ["readiness-assessment", "safeguards-review", "privacy-implementation"],
    faqs: [
      { q: "Do the children’s data exemptions apply to us?", a: "The Rules exempt some healthcare uses from parts of the children’s data duties, within limits. Whether your use qualifies is a legal question, and one we put to legal review." },
      { q: "How granular should consent be?", a: "Granular enough that a patient understands each purpose and recipient. That usually means separating care delivery from research, marketing and sharing with partners." },
    ],
    focus: ["Granular consent and access", "Encryption and audit trails", "Clinician and partner data flows"],
  },
  {
    slug: "edtech",
    name: "Edtech",
    short: "Most of your users may be under 18.",
    stake:
      "Many learners are under 18. The Act requires verifiable parental consent and prohibits tracking, behavioural monitoring and targeted advertising directed at children.",
    data: ["Student accounts and progress", "Parent and guardian contact details", "Assessment results and recordings", "Device and usage data"],
    risks: [
      { t: "Parental consent", d: "Under-18 users need verifiable consent from a parent, not a checkbox." },
      { t: "Tracking and ads", d: "Behavioural monitoring and targeted advertising aimed at children are prohibited." },
      { t: "Institution data", d: "Data shared by schools comes with its own expectations and contracts." },
    ],
    obligations: ["childrens-data", "consent", "notice"],
    path: ["readiness-assessment", "privacy-implementation", "rights-workflows"],
    faqs: [
      { q: "Can we use analytics on student accounts?", a: "Product analytics for service delivery can be designed to comply. Tracking and behavioural monitoring of children, and targeted advertising, are not permitted." },
      { q: "How do we verify a parent?", a: "The Rules describe using reliable details already available to you or a virtual token from an authorised entity. We help choose an approach proportionate to your product." },
    ],
    focus: ["Verifiable parental consent", "Removing tracking for minors", "Age-aware product design"],
  },
  {
    slug: "consumer-apps",
    name: "Consumer apps and marketplaces",
    short: "Large user bases, many SDKs, data that spreads fast.",
    stake:
      "Large user bases, heavy analytics and many SDKs mean personal data spreads fast. Consent before tracking, and deletion that actually reaches every SDK, are where teams commonly fall short.",
    data: ["Profiles, contacts and addresses", "Location and device identifiers", "Orders, payments and reviews", "Messages between buyers and sellers"],
    risks: [
      { t: "SDK sprawl", d: "Each analytics, attribution and ads SDK is a processor receiving personal data." },
      { t: "Scale", d: "Rights requests and grievances arrive in volumes that need automation." },
      { t: "Inactive accounts", d: "Large platforms must erase data after a period of inactivity, with advance notice." },
    ],
    obligations: ["consent", "retention-and-erasure", "data-principal-rights"],
    path: ["data-discovery", "privacy-implementation", "rights-workflows"],
    faqs: [
      { q: "Does the three-year inactivity rule apply to us?", a: "The Rules apply it to e-commerce, online gaming and social media platforms above set user thresholds. Whether your platform falls in a covered class is a legal question, and one we put to legal review." },
      { q: "How do we handle requests at scale?", a: "With self-service in the app for the common requests, automated fan-out to systems and vendors, and a queue for the exceptions." },
    ],
    focus: ["Consent before analytics and ads", "Account deletion across SDKs", "Deletion and retention at scale"],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
