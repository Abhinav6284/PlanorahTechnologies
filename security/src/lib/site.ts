export const site = {
  name: "Planorah Security",
  parent: "Planorah Technologies",
  parentUrl: "/",
  url: "https://www.planorahtechnologies.com/security",
  email: "planorahtechnologies@gmail.com",
  phone: "+91 77102 23342",
  phoneHref: "tel:+917710223342",
  address: "Chaudhary Complex, Rahon Rd., Ludhiana, Punjab 141007",
  description:
    "Planorah Security helps software and SaaS companies understand, implement and maintain data privacy and security readiness, including India's DPDP Act, without building an internal compliance team.",
};

export const nav = [
  { href: "/solutions", label: "Solutions" },
  { href: "/dpdp", label: "DPDP" },
  { href: "/industries", label: "Industries" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  outcome: string;
  deliverables: string[];
  duration: string;
};

export const services: Service[] = [
  {
    slug: "readiness-assessment",
    title: "DPDP Readiness Assessment",
    short: "Know exactly where you stand against the Act and the Rules.",
    summary:
      "A structured review of your product, data flows and internal practices against the Digital Personal Data Protection Act, 2023 and the DPDP Rules, 2025. We read your code paths and vendor contracts, not just your policies.",
    outcome: "A prioritised gap report your engineering team can act on the same week.",
    deliverables: [
      "Obligation-by-obligation gap analysis",
      "Risk-ranked remediation plan with owners",
      "Founder and board-level readiness brief",
    ],
    duration: "2–4 weeks",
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
      "Purpose and lawful-basis register",
    ],
    duration: "1–3 weeks",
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
  },
  {
    slug: "safeguards-review",
    title: "Security Safeguards Review",
    short: "Reasonable safeguards, demonstrated, not assumed.",
    summary:
      "The Act requires reasonable security safeguards to prevent personal data breaches. We review access control, encryption, logging, secrets, cloud configuration and incident response, and we prepare you for breach notification.",
    outcome: "A safeguards baseline you can evidence to customers and regulators.",
    deliverables: [
      "Cloud and application security review",
      "Access and logging baseline",
      "Breach response and notification playbook",
    ],
    duration: "2–4 weeks",
  },
  {
    slug: "ongoing-support",
    title: "Ongoing Compliance Support",
    short: "A privacy and security function, without the headcount.",
    summary:
      "Every new feature, vendor and market changes your obligations. We stay on as your fractional privacy and security team: reviewing launches, answering customer security questionnaires and keeping your records current.",
    outcome: "Readiness that keeps pace with your release cycle.",
    deliverables: [
      "Feature and vendor privacy reviews",
      "Security questionnaire and DPA support",
      "Quarterly readiness check-ins",
    ],
    duration: "Monthly",
  },
];
