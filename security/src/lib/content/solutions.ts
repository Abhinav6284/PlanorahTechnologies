export type Fragment = "overview" | "datamap" | "implementation" | "rights" | "safeguards" | "tasks";

export type Solution = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  duration: string;
  forWhom: string[];
  scope: { area: string; items: string[] }[];
  steps: { t: string; d: string }[];
  faqs: { q: string; a: string }[];
  obligations: string[]; // obligation slugs this engagement addresses
  related: string[]; // solution slugs
  fragment: Fragment;
  /** An optional smaller, fixed-price way in, shown above the main engagement. */
  entry?: { title: string; length: string; price: string; body: string };
};

export const solutions: Solution[] = [
  {
    slug: "readiness-assessment",
    title: "DPDP Readiness Assessment",
    short: "Know exactly where you stand against the Act and the Rules.",
    summary:
      "A structured review of your product, data flows and internal practices against the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025. We read your code paths and vendor list, not just your policies.",
    outcome: "A prioritised gap report your engineering team can act on the same week.",
    deliverables: [
      "Obligation-by-obligation gap analysis",
      "Risk-ranked remediation plan with owners",
      "Founder and board-level readiness brief",
    ],
    duration: "2–4 weeks",
    forWhom: [
      "Software companies that have never mapped their DPDP obligations",
      "Teams preparing for an enterprise customer’s privacy or security review",
      "Founders who need a clear answer for investors or the board",
    ],
    scope: [
      {
        area: "Product and data flows",
        items: [
          "Sign-up, onboarding and every form that collects personal data",
          "Analytics, advertising and third-party SDKs",
          "Data stores, warehouses, logs and backups",
        ],
      },
      {
        area: "Notice, consent and rights",
        items: [
          "Privacy notices against Section 5 and the Rules",
          "Consent capture, records and withdrawal",
          "How access, correction and erasure requests are handled today",
        ],
      },
      {
        area: "Security and breach readiness",
        items: [
          "Access control, encryption and logging on production systems",
          "Incident detection and the breach notification path",
          "Which processors receive personal data, and in which regions",
        ],
      },
    ],
    steps: [
      { t: "Kick-off and document review", d: "A 60-minute session with founders and engineering, then a read of your architecture, notices and vendor list." },
      { t: "System walkthroughs", d: "Short working sessions with the engineers who own each system that touches personal data." },
      { t: "Obligation-by-obligation assessment", d: "Each obligation rated ready, partial or gap, with the evidence behind the rating." },
      { t: "Remediation plan and readout", d: "Gaps ranked by risk and effort, assigned to owners, and walked through with your leadership team." },
    ],
    faqs: [
      { q: "How much of our team’s time does it take?", a: "Usually about four hours a week across founders and engineering, mostly in short working sessions. We do the reading and the writing." },
      { q: "Do you need access to production?", a: "No. We work from architecture diagrams, schemas, configuration and walkthroughs. Where evidence is needed, your team shares screenshots or exports." },
      { q: "Is this a certification?", a: "No. There is no official DPDP certification. The assessment gives you an evidence-backed view of readiness and a plan to close the gaps." },
    ],
    obligations: ["notice", "consent", "security-safeguards", "breach-notification", "data-principal-rights", "retention-and-erasure", "childrens-data", "processors"],
    related: ["data-discovery", "privacy-implementation", "safeguards-review"],
    fragment: "overview",
    entry: {
      title: "Readiness Sprint",
      length: "5 days",
      price: "Fixed price from ₹<PRICE>",
      body: "External scan + code/database personal-data discovery + gap report with legal review.",
    },
  },
  {
    slug: "data-discovery",
    title: "Data Discovery & Mapping",
    short: "Find every place personal data lives, moves and leaks.",
    summary:
      "We trace personal data from the first form field to the last backup: databases, warehouses, analytics SDKs, support tools, logs and the spreadsheets nobody admits to. The result is a living inventory, not a one-time diagram.",
    outcome: "A data map tied to real systems, purposes and retention rules.",
    deliverables: [
      "System-level personal data inventory",
      "Data flow diagrams across vendors and regions",
      "Purpose and retention register",
    ],
    duration: "1–3 weeks",
    forWhom: [
      "Teams that cannot say where a user’s data lives today",
      "Products with many SDKs, integrations or data pipelines",
      "Anyone who has to answer an erasure request across systems",
    ],
    scope: [
      { area: "Systems", items: ["Primary databases and replicas", "Warehouses, exports and BI tools", "Object storage and backups"] },
      { area: "Third parties", items: ["Analytics, attribution and advertising SDKs", "Support, CRM and marketing tools", "Payment, email and messaging providers"] },
      { area: "Context for each flow", items: ["Categories of personal data", "Purpose", "Retention period and region"] },
    ],
    steps: [
      { t: "Collection points", d: "Every screen, form, API and integration where personal data enters the product." },
      { t: "System and vendor inventory", d: "Each place data is stored or sent, with owner, region and data categories." },
      { t: "Purposes and retention", d: "Why each system holds the data and for how long, flagged where there is no answer." },
      { t: "Living map handover", d: "An inventory your team keeps current, with a lightweight review for new features and vendors." },
    ],
    faqs: [
      { q: "Do you use automated scanning tools?", a: "Where it helps, yes, alongside schema reviews and interviews. Tools find columns; people explain purposes. You need both." },
      { q: "What format is the inventory in?", a: "Whatever your team will maintain: a spreadsheet, a page in your wiki, or a file in your repository next to the schema." },
    ],
    obligations: ["notice", "retention-and-erasure", "data-principal-rights", "processors"],
    related: ["readiness-assessment", "rights-workflows", "privacy-implementation"],
    fragment: "datamap",
  },
  {
    slug: "privacy-implementation",
    title: "Privacy Implementation",
    short: "Notices, consent and retention, built into the product.",
    summary:
      "We work alongside your engineers to ship the privacy controls the law expects: itemised notices, consent capture and withdrawal, purpose limits, retention jobs and verifiable parental consent where children are involved.",
    outcome: "Controls that live in your codebase, tested and documented.",
    deliverables: [
      "Notice and consent flows, designed and specified",
      "Retention and erasure schedules wired to jobs",
      "Implementation reviews on your pull requests",
    ],
    duration: "Engagement-based",
    forWhom: [
      "Teams with a gap report and no time to interpret it",
      "Products that load analytics or ads before consent",
      "Platforms that may have users under 18",
    ],
    scope: [
      { area: "Notice", items: ["Itemised, purpose-by-purpose notice copy", "Notice placement in sign-up and settings", "Language availability"] },
      { area: "Consent", items: ["Consent state model and records", "Gating SDKs and tags on consent", "Withdrawal that propagates downstream"] },
      { area: "Retention and children", items: ["Retention schedules and erasure jobs", "Inactivity-based erasure where it applies", "Age gating and verifiable parental consent"] },
    ],
    steps: [
      { t: "Specification", d: "Short, buildable specs for each control, written against your stack and design system." },
      { t: "Pairing", d: "We work with the engineers building it, on calls and in your issue tracker." },
      { t: "Review", d: "We review the pull requests that implement each control before they ship." },
      { t: "Evidence", d: "Each shipped control is documented so you can show it to a customer or the Board." },
    ],
    faqs: [
      { q: "Do you write the code?", a: "Your engineers own the code. We write specifications, pair on the hard parts and review pull requests. On request we can prototype a component." },
      { q: "Do we need a consent management platform?", a: "Not always. Many products need a clear consent model and a few gates in code. We recommend a platform only when the volume of tags or regions justifies it." },
    ],
    obligations: ["notice", "consent", "retention-and-erasure", "childrens-data"],
    related: ["readiness-assessment", "rights-workflows", "ongoing-support"],
    fragment: "implementation",
  },
  {
    slug: "rights-workflows",
    title: "Rights & Deletion Workflows",
    short: "Access, correction and erasure that actually complete.",
    summary:
      "Data principals can ask to access, correct or erase their data and to nominate someone to act for them. We design the intake, identity checks, internal routing and deletion propagation across every system that holds a copy.",
    outcome: "A rights process with clear timelines and an audit trail.",
    deliverables: [
      "Request intake and verification design",
      "Cross-system deletion runbooks",
      "Grievance redressal process and templates",
    ],
    duration: "2–3 weeks",
    forWhom: [
      "Products where requests arrive by email and are handled by hand",
      "Teams unsure whether deletion reaches every vendor",
      "Companies that need a published grievance process",
    ],
    scope: [
      { area: "Intake", items: ["Where and how people can make requests", "Identity verification proportionate to risk", "Nominee and guardian requests"] },
      { area: "Fulfilment", items: ["Access summaries generated from your systems", "Correction and update paths", "Erasure fan-out across systems and vendors"] },
      { area: "Grievances", items: ["Published contact and process", "Response timelines and escalation", "Records of every request and outcome"] },
    ],
    steps: [
      { t: "Map the request path", d: "Trace what happens today when a person asks for their data or its deletion." },
      { t: "Design intake and verification", d: "A single entry point with checks proportionate to the request." },
      { t: "Write the runbooks", d: "System-by-system steps, automation where it pays off, and owners for each." },
      { t: "Rehearse", d: "Run real test requests end to end and fix what breaks." },
    ],
    faqs: [
      { q: "Do erasure requests mean deleting backups?", a: "Usually not immediately. A common approach is to let backups expire on a documented cycle and prevent restored data from re-entering production. We document what applies to you." },
      { q: "Can we refuse a request?", a: "Some data must be kept to meet other legal obligations, such as tax or financial records. The workflow records why and tells the person." },
    ],
    obligations: ["data-principal-rights", "retention-and-erasure", "processors"],
    related: ["data-discovery", "privacy-implementation", "ongoing-support"],
    fragment: "rights",
  },
  {
    slug: "safeguards-review",
    title: "Security Safeguards Review",
    short: "Reasonable safeguards, demonstrated, not assumed.",
    summary:
      "The Act requires reasonable security safeguards to prevent personal data breaches. We review access control, encryption, logging, backups and secrets against a practical baseline, and write the breach-response runbook you would follow.",
    outcome: "A safeguards baseline you can evidence to customers and regulators.",
    deliverables: [
      "Safeguards baseline review",
      "Access and logging baseline",
      "Breach-response runbook with notification templates",
    ],
    duration: "2–4 weeks",
    forWhom: [
      "Teams with no dedicated security engineer",
      "Companies facing enterprise security questionnaires",
      "Products holding financial, health or children’s data",
    ],
    scope: [
      { area: "Access", items: ["Production access, roles and MFA", "Secrets management", "Joiner, mover and leaver process"] },
      { area: "Protection", items: ["Encryption in transit and at rest", "Masking and tokenisation of sensitive fields", "Backups and recovery"] },
      { area: "Detection and response", items: ["Logging of access to personal data", "Monitoring and alerting", "Breach decision and notification path"] },
    ],
    steps: [
      { t: "Baseline", d: "Review configuration, policies and evidence against a practical safeguards checklist." },
      { t: "Focused review", d: "A closer look at the highest-risk paths: admin tools, data exports and production access." },
      { t: "Runbook", d: "A breach-response runbook with roles, decision points and notification templates." },
      { t: "Rehearsal", d: "A walk-through of the runbook against a realistic incident with your team, followed by fixes." },
    ],
    faqs: [
      { q: "Is this a penetration test?", a: "No. It is a review of your safeguards against a baseline, not exploit testing. If you need a penetration test, use a specialist provider; the baseline gives them a clear starting point." },
      { q: "What counts as ‘reasonable’ safeguards?", a: "The Rules set minimum measures such as encryption or masking, access control, logging and monitoring, and backups. Beyond that, reasonable depends on the volume and sensitivity of the data you hold." },
    ],
    obligations: ["security-safeguards", "breach-notification", "processors"],
    related: ["readiness-assessment", "ongoing-support", "data-discovery"],
    fragment: "safeguards",
  },
  {
    slug: "ongoing-support",
    title: "Ongoing Compliance Support",
    short: "Privacy engineering support that keeps pace with your releases.",
    summary:
      "Every new feature, vendor and market changes your obligations. We stay on month to month: reviewing launches and new vendors, keeping your data map and retention rules current, and helping answer the safeguards questions customers ask.",
    outcome: "Readiness that keeps pace with your release cycle.",
    deliverables: [
      "Feature and vendor privacy reviews",
      "Help answering customer safeguards questions",
      "Quarterly readiness check-ins",
    ],
    duration: "Monthly",
    forWhom: [
      "Teams that have done the groundwork and need to keep it current",
      "Companies selling to enterprises with regular security reviews",
      "Founders who want one accountable point of contact",
    ],
    scope: [
      { area: "Product", items: ["Privacy review of new features before launch", "New vendor and SDK reviews", "Updates to notices and records"] },
      { area: "Customers", items: ["Safeguards sections of security questionnaires", "Evidence from your safeguards baseline", "Data map extracts for customer reviews"] },
      { area: "Programme", items: ["Quarterly readiness check-ins", "Deletion requests and breach-runbook support", "Updates when the Rules or guidance change"] },
    ],
    steps: [
      { t: "Onboarding", d: "We learn your product, team and backlog, building on any earlier assessment." },
      { t: "Embedded reviews", d: "Launch and vendor reviews in your existing workflow, not a separate process." },
      { t: "Customer questions", d: "Safeguards questions answered with your team, from one source of truth." },
      { t: "Quarterly check-in", d: "A short review of readiness, new risks and the next quarter’s priorities." },
    ],
    faqs: [
      { q: "How is this priced?", a: "As a fixed monthly retainer sized to your release pace and customer load. We agree the scope in advance." },
      { q: "Can we pause it?", a: "Yes. Retainers run month to month after an initial period agreed at the start." },
    ],
    obligations: ["notice", "consent", "data-principal-rights", "security-safeguards", "processors"],
    related: ["readiness-assessment", "safeguards-review", "privacy-implementation"],
    fragment: "tasks",
  },
];

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug);
