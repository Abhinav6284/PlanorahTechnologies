export const site = {
  name: "Planorah Security",
  parent: "Planorah Technologies",
  parentUrl: "/",
  url: "https://www.planorahtechnologies.com/security",
  // Public contact address on every page. Set CONTACT_EMAIL at build time.
  email: process.env.CONTACT_EMAIL || "info@planorahtechnologies.com",
  // Grievance contact named in the privacy policy. Set PRIVACY_EMAIL at build time.
  grievanceOfficer: "Abhinav Goyal",
  privacyEmail: process.env.PRIVACY_EMAIL || process.env.CONTACT_EMAIL || "info@planorahtechnologies.com",
  phone: "+91 77102 23342",
  phoneHref: "tel:+917710223342",
  whatsappHref: "https://wa.me/917710223342",
  // Legal identity shown in the footer. Left out of the page while empty; fill these in once confirmed.
  entityType: "",
  gstin: "",
  address: "14726/L, Karamsar Colony, New Subhash Nagar, Ludhiana, Punjab, 141007",
  description:
    "Planorah Security helps software and SaaS companies understand, implement and maintain data privacy and security readiness, including India's DPDP Act, without building an internal compliance team.",
};

export const nav = [
  { href: "/solutions", label: "Solutions" },
  { href: "/dpdp", label: "DPDP" },
  { href: "/industries", label: "Industries" },
  { href: "/team", label: "Founder" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

// The six engagements live in content/solutions.ts; re-exported here for existing imports.
export { solutions as services, type Solution as Service } from "./content/solutions";
