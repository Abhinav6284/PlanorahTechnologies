/* ══════════════════════════════════════════════════════════════
   SERVICE PAGES: one entry per /services/<slug>/ page.
   Edit copy here; the page template (app/services/[slug]/page.tsx) renders it.
   Prices come from PRICING in lib/site.ts. Do not type a price into this file.
   ══════════════════════════════════════════════════════════════ */
import { PRICING } from '@/lib/site';

export type Stage = 'discover' | 'engage' | 'convert' | 'operate' | 'scale';
export type Capability = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type Service = {
  slug: string;
  name: string;             // short name used in menus and the form
  capability: Capability;
  stage: Stage;
  priceFrom?: number;
  meta: { title: string; description: string };
  h1: string;
  lead: string;
  problem: { heading: string; body: string; points: string[] };
  solution: { heading: string; body: string[] };
  deliverables: string[];
  useCases: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  industries: string[];
};

export const SERVICES: Service[] = [
  {
    slug: 'website-development',
    name: 'Website development',
    capability: 1,
    stage: 'discover',
    priceFrom: PRICING.website,
    meta: {
      title: 'Website Development Company in Ludhiana, Punjab | Planorah Technologies',
      description: 'Business websites engineered to be found on Google and to turn visitors into enquiries. Fast on mobile, editable by your team, built in Ludhiana for businesses across India.',
    },
    h1: 'A website that does more than look good.',
    lead: 'Your website is the first salesperson most customers meet. We build it to load fast on a phone, rank for what your customers search, and hand every enquiry straight to your team.',
    problem: {
      heading: 'Most business websites are brochures nobody reads.',
      body: 'A site that was built once and left alone slowly stops working. It loads slowly on mobile data, does not appear for the searches that matter, and when someone does want to talk, the contact form drops into an inbox nobody checks.',
      points: [
        'Customers find competitors first when they search for what you sell.',
        'The site is slow on a mid-range phone, so visitors leave before it loads.',
        'Enquiries arrive with no record of where they came from.',
        'Changing a price or a photo needs a developer.',
      ],
    },
    solution: {
      heading: 'Built around the enquiry, not the homepage.',
      body: [
        'We start from what a visitor needs to decide to contact you, and design every page toward that moment: what you do, who it is for, proof you can do it, and an obvious next step.',
        'Pages are pre-rendered and images are sized for the device, so the site opens quickly on a phone over 4G. Titles, descriptions, structured data and a sitemap are written page by page, not left to a plugin.',
        'Every form and WhatsApp button is tracked, so you can see which pages and which searches produce enquiries.',
      ],
    },
    deliverables: [
      'Page structure and copy guidance written around your customers’ questions',
      'Responsive design for phone, tablet and desktop',
      'Content management your team can use without a developer',
      'Technical SEO: titles, descriptions, structured data, sitemap and redirects from old URLs',
      'Enquiry form and WhatsApp links with source tracking',
      'Google Analytics 4 and Search Console set up in your own accounts',
      'Hosting, domain and SSL configured in your name',
    ],
    useCases: [
      { title: 'Manufacturer and exporter sites', text: 'Product ranges, specifications and certifications presented for buyers who compare suppliers before they ever call.' },
      { title: 'Service business sites', text: 'Clinics, institutes and consultancies where the site needs to answer questions and book a conversation.' },
      { title: 'Campaign landing pages', text: 'Single-purpose pages for an ad campaign or a trade show, with the enquiry and its source captured properly.' },
    ],
    faqs: [
      { q: 'What does a website cost?', a: `Professional websites start from ₹${PRICING.website.toLocaleString('en-IN')}. The final figure depends on the number of pages, the content we write or migrate, and anything the site connects to. You get a written scope with a fixed price before any work starts.` },
      { q: 'Can our own team update the website?', a: 'Yes. Text, images, pages and posts are editable from a browser. We set up the fields around your content so edits cannot break a layout, and show whoever will be editing how it works.' },
      { q: 'Do we own the website?', a: 'Yes. The code, the domain, the hosting and the analytics accounts are created in your name or transferred to you at handover.' },
      { q: 'Will the website rank on Google?', a: 'Nobody can honestly promise a ranking. What we do is build the technical foundations search engines need and structure each page around a real search intent, then show you in Search Console how the site is performing.' },
    ],
    related: ['ecommerce-development', 'google-business-profile', 'whatsapp-automation'],
    industries: ['manufacturing', 'retail', 'healthcare', 'education'],
  },
  {
    slug: 'ecommerce-development',
    name: 'E-commerce development',
    capability: 1,
    stage: 'discover',
    priceFrom: PRICING.website,
    meta: {
      title: 'E-commerce Website Development in India | Planorah Technologies',
      description: 'Online stores with catalogue, cart, payments and order handling built around how your business already sells. Designed for Indian payment methods and mobile buyers.',
    },
    h1: 'Sell online without running a second business.',
    lead: 'An online store should fit the way you already sell: your catalogue, your prices, your stock and your delivery. We build stores where orders, payments and inventory agree with each other.',
    problem: {
      heading: 'Online orders that create more work than they bring in.',
      body: 'Many businesses start selling online on a platform that does not match how they operate. Stock is updated in two places, orders are copied by hand into billing, and customers ask on WhatsApp about orders the store already knows about.',
      points: [
        'Stock on the website does not match the shop or the warehouse.',
        'Orders are re-entered by hand into billing or dispatch.',
        'Checkout is awkward on a phone, so carts are abandoned.',
        'Customers chase order updates by phone and WhatsApp.',
      ],
    },
    solution: {
      heading: 'One catalogue, one order flow.',
      body: [
        'We model your catalogue as it really is (variants, price lists, minimum quantities, B2B or retail) and build the store around it.',
        'Payments run through an Indian gateway that supports UPI and cards. Orders can flow to your billing, CRM or dispatch process, and customers can receive order updates on WhatsApp or email.',
      ],
    },
    deliverables: [
      'Catalogue structure for your products, variants and pricing',
      'Mobile-first product, cart and checkout pages',
      'Payment gateway integration in your merchant account',
      'Order notifications to your team and to customers',
      'Admin for products, stock, orders and offers',
      'Search-friendly product pages with structured data',
    ],
    useCases: [
      { title: 'Retail brands', text: 'A direct store for customers who already know the brand from the shop or from social media.' },
      { title: 'B2B ordering', text: 'Repeat orders from dealers and distributors, with their own price lists and minimum order quantities.' },
      { title: 'Catalogue-first stores', text: 'Large ranges where filtering and search matter more than banners.' },
    ],
    faqs: [
      { q: 'Which payment methods can the store accept?', a: 'Whatever your payment gateway supports. Indian gateways typically offer UPI, cards, net banking and wallets. The merchant account is opened in your name.' },
      { q: 'Can the store connect to our billing software?', a: 'Often, yes. It depends on what your billing software allows. We check the options during scoping and tell you plainly what is possible before you commit.' },
      { q: 'What does an online store cost?', a: `Websites start from ₹${PRICING.website.toLocaleString('en-IN')}; a store's price depends on catalogue size, payments and integrations, and is fixed in a written scope before work begins.` },
    ],
    related: ['website-development', 'whatsapp-automation', 'crm-development'],
    industries: ['retail', 'manufacturing'],
  },
  {
    slug: 'crm-development',
    name: 'CRM development',
    capability: 2,
    stage: 'convert',
    priceFrom: PRICING.software,
    meta: {
      title: 'Custom CRM Development Company in India | Planorah Technologies',
      description: 'A CRM built around your sales process: every lead captured, every follow-up assigned, every customer on one record. Custom CRM development from Ludhiana, Punjab.',
    },
    h1: 'Stop leads slipping through the cracks.',
    lead: 'We build CRMs around the way your team actually sells, so every enquiry is captured, every follow-up has an owner, and you can see the pipeline without asking for a report.',
    problem: {
      heading: 'Your customers live in five places at once.',
      body: 'Enquiries arrive by phone, WhatsApp, the website and walk-ins. They are written in notebooks, saved in phones and copied into spreadsheets. When someone is on leave, their follow-ups go with them.',
      points: [
        'Nobody knows how many enquiries came in last month, or from where.',
        'Follow-ups depend on someone remembering.',
        'Customer history is in a salesperson’s phone, not the business.',
        'Reports are assembled by hand at the end of the month.',
      ],
    },
    solution: {
      heading: 'One record per customer, one owner per follow-up.',
      body: [
        'Enquiries from your website, WhatsApp and calls land in one pipeline, tagged with where they came from. Each one is assigned to a person with a next action and a date.',
        'Stages, fields and permissions follow your process rather than a generic template, and the reports you need are on a screen, not in a spreadsheet.',
      ],
    },
    deliverables: [
      'Lead capture from website forms, WhatsApp and manual entry',
      'Pipeline stages and fields designed for your sales process',
      'Follow-up reminders and task assignment',
      'Role-based access for owners, managers and staff',
      'Reports on sources, conversion and team activity',
      'Import of your existing spreadsheets',
    ],
    useCases: [
      { title: 'Sales teams', text: 'Track every enquiry from first contact to closed order, with follow-ups that do not depend on memory.' },
      { title: 'Admissions offices', text: 'Manage enquiries by course and counsellor, with callbacks scheduled and visible.' },
      { title: 'Clinics and service businesses', text: 'Appointments, patient or client history and reminders in one place.' },
    ],
    faqs: [
      { q: 'Why custom instead of an off-the-shelf CRM?', a: 'Off-the-shelf CRMs work well when your process matches their template. When it does not, teams stop using them. A custom CRM follows your stages and your vocabulary, and you do not pay per-user licence fees for it.' },
      { q: 'What does a custom CRM cost?', a: `CRM and custom software projects start from ₹${PRICING.software.toLocaleString('en-IN')}. The price depends on the modules, integrations and number of roles, and is fixed in writing before work begins.` },
      { q: 'Can it bring in our existing data?', a: 'Yes. We import customer and enquiry data from spreadsheets and, where the old system allows an export, from previous software.' },
      { q: 'Can it connect to WhatsApp?', a: 'Yes, through the WhatsApp Business Platform. Enquiries and messages can be logged against the customer record. See WhatsApp automation for details.' },
    ],
    related: ['whatsapp-automation', 'custom-software-development', 'ai-automation'],
    industries: ['education', 'healthcare', 'manufacturing'],
  },
  {
    slug: 'custom-software-development',
    name: 'Custom software',
    capability: 2,
    stage: 'operate',
    priceFrom: PRICING.software,
    meta: {
      title: 'Custom Business Software & ERP Development | Planorah Technologies',
      description: 'Custom business software, ERP modules and internal tools that replace spreadsheets and paper. Built around your operations by Planorah Technologies, Ludhiana.',
    },
    h1: 'Software shaped like your business.',
    lead: 'When spreadsheets, paper registers and three different apps are holding the business together, we build the one system that replaces them: inventory, production, billing, approvals or whatever the operation runs on.',
    problem: {
      heading: 'The business outgrew its spreadsheets.',
      body: 'Operational records live in files that only one person understands. Numbers disagree between departments. Every month-end means chasing people for figures that should already exist.',
      points: [
        'The same data is typed into several places.',
        'Owners cannot see what is happening without asking.',
        'Mistakes are found weeks after they happen.',
        'Off-the-shelf software forces a process that does not fit.',
      ],
    },
    solution: {
      heading: 'One system of record, built in modules.',
      body: [
        'We map how work flows through the business: orders, stock, production, dispatch, billing, approvals. Then we build the modules that matter most first, so the system is useful early and grows with you.',
        'Each role sees what it needs. Owners get a live view of the operation instead of a weekly report.',
      ],
    },
    deliverables: [
      'Process mapping and a phased module plan',
      'Web application usable on desktop and mobile',
      'Roles, permissions and an audit trail',
      'Dashboards and exportable reports',
      'Integrations with billing, payments or existing tools where they allow it',
      'Data migration from spreadsheets',
    ],
    useCases: [
      { title: 'Manufacturing and inventory', text: 'Raw material, work in progress, finished goods and dispatch tracked in one place.' },
      { title: 'Multi-branch operations', text: 'One view across branches, with each branch working in its own space.' },
      { title: 'Approvals and internal workflows', text: 'Purchase requests, quotations and approvals that move without paper.' },
    ],
    faqs: [
      { q: 'Do you build full ERP systems?', a: 'We build ERP modules around what your operation needs (inventory, production, purchase, sales, dispatch) and phase them so you start using the system early rather than waiting for everything at once.' },
      { q: 'What does custom software cost?', a: `Custom software starts from ₹${PRICING.software.toLocaleString('en-IN')}. Each phase is scoped and priced in writing before it starts.` },
      { q: 'Who owns the software?', a: 'You do. The source code, hosting and accounts are handed over to you.' },
    ],
    related: ['crm-development', 'ai-automation', 'mobile-app-development'],
    industries: ['manufacturing', 'retail', 'healthcare'],
  },
  {
    slug: 'mobile-app-development',
    name: 'Mobile app development',
    capability: 2,
    stage: 'operate',
    priceFrom: PRICING.software,
    meta: {
      title: 'Mobile App Development Company in Punjab, India | Planorah Technologies',
      description: 'Android and iOS apps for customers and for your own team: ordering, bookings, field staff and internal operations. Mobile app development from Ludhiana.',
    },
    h1: 'Apps your customers and your team will actually open.',
    lead: 'We build Android and iOS apps when an app is the right answer: repeat customers who order often, or staff who work away from a desk. If a website would serve you better, we will say so.',
    problem: {
      heading: 'Work that happens away from the desk gets lost.',
      body: 'Field staff report by phone call. Repeat customers re-type the same order every week. Information from the floor reaches the office a day late, if at all.',
      points: [
        'Field and delivery teams have no shared record of their work.',
        'Repeat customers have no fast way to reorder.',
        'Photos, signatures and proofs are sent on personal WhatsApp.',
      ],
    },
    solution: {
      heading: 'One codebase, both platforms, built for poor signal.',
      body: [
        'We build cross-platform apps for Android and iOS from one codebase, connected to your website, CRM or business software, so the app is not another island of data.',
        'Internal apps are designed to keep working when the network drops and to sync when it returns.',
      ],
    },
    deliverables: [
      'Android and iOS apps from a shared codebase',
      'Admin panel and API connected to your existing systems',
      'Push notifications where they serve the user',
      'Offline-first behaviour for field use',
      'Store listings and submission under your developer accounts',
    ],
    useCases: [
      { title: 'Customer ordering apps', text: 'Fast repeat ordering, order status and loyalty for customers who buy often.' },
      { title: 'Field staff apps', text: 'Visits, deliveries, photos and signatures recorded on site and synced to the office.' },
      { title: 'Internal operations', text: 'Stock checks, approvals and reports for managers on the move.' },
    ],
    faqs: [
      { q: 'Should we build an app or a website first?', a: 'For most businesses, a website comes first: it is how new customers find you. An app earns its place when people come back often. We cover this in detail in our article on the question.' },
      { q: 'What does an app cost?', a: `Mobile applications start from ₹${PRICING.software.toLocaleString('en-IN')}. The price depends on screens, integrations and platforms, and is fixed in writing before work begins.` },
      { q: 'Whose name are the apps published under?', a: 'Yours. The apps are published from your own Google Play and Apple developer accounts.' },
    ],
    related: ['custom-software-development', 'crm-development', 'website-development'],
    industries: ['retail', 'healthcare', 'education'],
  },
  {
    slug: 'ai-automation',
    name: 'AI and workflow automation',
    capability: 4,
    stage: 'scale',
    priceFrom: undefined,
    meta: {
      title: 'AI Automation Agency in India: Business Workflow Automation | Planorah',
      description: 'Replace repetitive work with intelligent workflows: data entry, document handling, follow-ups and reporting automated with AI where it is reliable. Planorah Technologies.',
    },
    h1: 'Replace repetitive work with intelligent workflows.',
    lead: 'Much of the work in a growing business is copying information from one place to another. We automate those steps, using AI where it is reliable and simple rules where they are enough.',
    problem: {
      heading: 'Skilled people doing clerical work.',
      body: 'Teams spend hours re-typing orders, copying data between systems, chasing approvals and compiling reports. It is slow, error-prone and it does not scale with the business.',
      points: [
        'Invoices, orders and forms are typed in by hand.',
        'Reports are compiled manually every week.',
        'Follow-ups and reminders depend on someone’s calendar.',
        'Information moves between tools by copy and paste.',
      ],
    },
    solution: {
      heading: 'Automate the step, keep the human in charge.',
      body: [
        'We look at a workflow end to end, find the steps that are pure repetition, and automate them. AI handles reading documents, classifying messages and drafting replies; rules handle the rest.',
        'Every automation has a clear owner, a log of what it did, and a way for a person to review or override it. Nothing important happens silently.',
      ],
    },
    deliverables: [
      'Workflow audit identifying what is worth automating',
      'Automations connecting your existing tools',
      'AI document and message handling with human review',
      'Logs and alerts for every automated step',
      'Documentation your team can follow',
    ],
    useCases: [
      { title: 'Document intake', text: 'Purchase orders, invoices and forms read and entered into your system for a person to confirm.' },
      { title: 'Lead routing', text: 'Enquiries classified, assigned and followed up automatically.' },
      { title: 'Scheduled reporting', text: 'The reports owners ask for, generated and delivered on time.' },
    ],
    faqs: [
      { q: 'Is AI reliable enough for business work?', a: 'For some tasks, yes; for others, not yet. We use AI where errors can be caught and reviewed, keep a person in the loop for decisions that matter, and use plain rules wherever they do the job.' },
      { q: 'What does automation cost?', a: 'It depends entirely on the workflow. We scope it in writing after understanding the process. No figure is quoted before that.' },
      { q: 'Does our data leave our control?', a: 'We design automations to use accounts you own. Where an AI provider is involved, we explain what data it receives and choose settings that do not use your data for training, where the provider offers them.' },
    ],
    related: ['whatsapp-automation', 'ai-voice-agents', 'crm-development'],
    industries: ['manufacturing', 'healthcare', 'education'],
  },
  {
    slug: 'ai-voice-agents',
    name: 'AI voice agents',
    capability: 3,
    stage: 'engage',
    priceFrom: undefined,
    meta: {
      title: 'AI Voice Agents for Business Calls in India | Planorah Technologies',
      description: 'AI voice agents that answer routine calls, take bookings and qualify enquiries, then hand over to your team with a written summary. Built by Planorah Technologies.',
    },
    h1: 'Answer every call, even the ones at 9 pm.',
    lead: 'An AI voice agent can answer routine calls, take bookings and capture enquiries, then pass the conversation to your team with a summary. We build them for clearly defined jobs, with a human always reachable.',
    problem: {
      heading: 'Missed calls are missed customers.',
      body: 'Calls come in when staff are busy, after hours or on holidays. Many are routine, about timings, availability or a booking, yet each one needs a person.',
      points: [
        'Calls go unanswered during busy hours.',
        'Routine questions take up skilled staff time.',
        'Callers who cannot get through call a competitor.',
      ],
    },
    solution: {
      heading: 'A narrow job, done consistently.',
      body: [
        'We define exactly what the agent handles (timings, bookings, enquiry capture) and what it hands to a person. It speaks in the languages you choose and follows a script you approve.',
        'Every call is logged with a transcript and summary, and new enquiries go straight into your CRM.',
      ],
    },
    deliverables: [
      'Call flow and script designed with your team',
      'Voice agent configured for your languages',
      'Handover to a person on request or when unsure',
      'Call logs, transcripts and summaries',
      'Enquiry capture into your CRM or sheet',
    ],
    useCases: [
      { title: 'Appointment bookings', text: 'Clinics and service businesses taking bookings outside reception hours.' },
      { title: 'Enquiry capture', text: 'First-response for new enquiries, with details recorded for a callback.' },
      { title: 'Routine information', text: 'Timings, locations, availability and status questions answered consistently.' },
    ],
    faqs: [
      { q: 'Will callers know they are speaking to an AI?', a: 'Yes. We recommend the agent says so at the start of the call, and that callers can always ask for a person.' },
      { q: 'Which languages are supported?', a: 'That depends on the voice platform chosen. We test the languages your customers use, including Hindi and Punjabi, before recommending a setup.' },
      { q: 'What does a voice agent cost?', a: 'Build cost and running cost depend on call volume and the platform. We scope both in writing before you commit.' },
    ],
    related: ['ai-automation', 'whatsapp-automation', 'crm-development'],
    industries: ['healthcare', 'education', 'retail'],
  },
  {
    slug: 'whatsapp-automation',
    name: 'WhatsApp automation',
    capability: 4,
    stage: 'engage',
    priceFrom: undefined,
    meta: {
      title: 'WhatsApp Automation for Businesses in India | Planorah Technologies',
      description: 'WhatsApp Business Platform automation: instant replies, order and booking updates, reminders and lead capture connected to your CRM. Planorah Technologies.',
    },
    h1: 'Turn WhatsApp into a system, not a second inbox.',
    lead: 'Your customers already message you on WhatsApp. We connect it to your business through the WhatsApp Business Platform, so replies, reminders and updates go out on time and every conversation is on record.',
    problem: {
      heading: 'Enquiries buried in a chat list.',
      body: 'WhatsApp runs on one phone, or several. Messages are missed, replies are slow, and the conversation history leaves with the employee who had the phone.',
      points: [
        'Leads wait hours for a reply.',
        'Reminders and updates are sent by hand.',
        'No record of conversations in the CRM.',
      ],
    },
    solution: {
      heading: 'Automated where it helps, personal where it matters.',
      body: [
        'We set up the WhatsApp Business Platform for your number, with approved message templates for confirmations, reminders and updates, and instant replies for common questions.',
        'Conversations are logged against the customer, and anything that needs a person is routed to the right one.',
      ],
    },
    deliverables: [
      'WhatsApp Business Platform setup on your number',
      'Message templates prepared for approval',
      'Automated confirmations, reminders and status updates',
      'Lead capture and routing to your team',
      'Connection to your CRM or business software',
    ],
    useCases: [
      { title: 'Order and delivery updates', text: 'Customers hear about their order without calling.' },
      { title: 'Appointment reminders', text: 'Fewer no-shows, with confirmation and rescheduling in the chat.' },
      { title: 'Lead first-response', text: 'An immediate reply with the information a new enquiry needs.' },
    ],
    faqs: [
      { q: 'Is this the same as the WhatsApp Business app?', a: 'No. Automation uses the WhatsApp Business Platform (API), which supports templates, integrations and multiple agents. Meta charges for some conversation types; we explain the current pricing during scoping.' },
      { q: 'Can we keep our existing number?', a: 'Usually, yes, though a number registered on the API cannot be used in the regular WhatsApp app at the same time. We plan the move with you.' },
      { q: 'What does WhatsApp automation cost?', a: 'It depends on the flows and integrations. We scope it in writing before work begins.' },
    ],
    related: ['crm-development', 'ai-automation', 'ai-voice-agents'],
    industries: ['retail', 'healthcare', 'education'],
  },
  {
    slug: 'google-business-profile',
    name: 'Google Business Profile',
    capability: 7,
    stage: 'discover',
    priceFrom: PRICING.googleBusiness,
    meta: {
      title: 'Google Business Profile Setup & Optimisation in Punjab | Planorah',
      description: 'Google Business Profile setup, verification support and optimisation so local customers find you on Maps and Search. Services from Ludhiana for businesses across Punjab.',
    },
    h1: 'Be found when they search nearby.',
    lead: 'For local businesses, the Google Business Profile is often seen before the website. We set it up properly, keep the details accurate, and connect it to your site and your enquiries.',
    problem: {
      heading: 'Invisible on the map.',
      body: 'Outdated hours, a wrong phone number, duplicate listings and no photos quietly send customers elsewhere. Many profiles were created years ago and never touched again.',
      points: [
        'The listing shows old hours, numbers or addresses.',
        'Duplicate or unverified listings confuse customers.',
        'Competitors with complete profiles appear first.',
      ],
    },
    solution: {
      heading: 'Accurate, complete and connected.',
      body: [
        'We audit and clean up your listings, complete every relevant field, choose categories carefully, and add photos, products or services and posts.',
        'The profile links to the right page of your website with tracking, so you can see which calls and visits came from Maps.',
      ],
    },
    deliverables: [
      'Profile audit and duplicate clean-up',
      'Verification support (Google controls the verification method)',
      'Categories, services, products and description',
      'Photos and posts guidance',
      'Tracked links to your website and WhatsApp',
      'Consistency check of your business details across the web',
    ],
    useCases: [
      { title: 'Shops and showrooms', text: 'Walk-in customers who search “near me” before they visit.' },
      { title: 'Clinics and institutes', text: 'People comparing options by location, hours and reviews.' },
      { title: 'Multi-location businesses', text: 'Every branch with correct, consistent details.' },
    ],
    faqs: [
      { q: 'Can you guarantee a top position on Maps?', a: 'No, and nobody honestly can. Ranking depends on relevance, distance and prominence. We make sure everything within your control is complete and accurate.' },
      { q: 'What does it cost?', a: `Google Business Profile services start from ₹${PRICING.googleBusiness.toLocaleString('en-IN')}, scoped in writing to the number of locations and the work involved.` },
      { q: 'Do you write fake reviews?', a: 'Never. Fake reviews break Google’s policies and can get a profile suspended. We can help you set up an honest process to ask real customers for reviews.' },
    ],
    related: ['website-development', 'whatsapp-automation', 'ecommerce-development'],
    industries: ['retail', 'healthcare', 'education'],
  },
  {
    slug: 'tv-app-development',
    name: 'TV app development',
    capability: 2,
    stage: 'engage',
    priceFrom: PRICING.software,
    meta: {
      title: 'TV App Development: Android TV, Apple TV & webOS | Planorah Technologies',
      description: 'Apps for Android TV, Apple TV and LG webOS, designed for a remote control and a living room. TV app development by Planorah Technologies, Ludhiana.',
    },
    h1: 'Built for a remote, not a thumb.',
    lead: 'Television apps need their own design: five-way navigation, large focus states and text readable from across the room. We build for Android TV, Apple TV and LG webOS.',
    problem: {
      heading: 'Phone apps do not work on a television.',
      body: 'Content businesses that only exist on phones miss the screen their audience prefers in the evening. Porting a phone app to a TV rarely works: the interaction model is different.',
      points: [
        'No presence on the living-room screen.',
        'Phone layouts are unusable with a remote.',
        'Each TV platform has its own store rules.',
      ],
    },
    solution: {
      heading: 'One player core, platform-native shells.',
      body: [
        'We share the playback and data logic across platforms and build each interface to its platform’s conventions, so the app feels at home on every TV.',
        'Store submissions are prepared under your developer accounts.',
      ],
    },
    deliverables: [
      'TV interface designed for remote navigation',
      'Apps for the TV platforms you choose',
      'Shared playback and account logic',
      'Store listings and submission support',
    ],
    useCases: [
      { title: 'Streaming services', text: 'Regional and niche content services reaching the living room.' },
      { title: 'Digital signage', text: 'Screens in shops, clinics and offices managed from one place.' },
    ],
    faqs: [
      { q: 'Which TV platforms do you build for?', a: 'Android TV (including Google TV), Apple TV (tvOS) and LG webOS. Other platforms can be assessed during scoping.' },
      { q: 'What does a TV app cost?', a: `TV apps are priced like other applications, from ₹${PRICING.software.toLocaleString('en-IN')}, and fixed in writing after scoping.` },
    ],
    related: ['mobile-app-development', 'custom-software-development'],
    industries: ['retail'],
  },
  {
    slug: 'ai-agents',
    name: 'AI agents and chatbots',
    capability: 3,
    stage: 'engage',
    priceFrom: undefined,
    meta: {
      title: 'Custom AI Agents, Chatbots & RAG Systems in India | Planorah Technologies',
      description: 'AI agents and chatbots that answer from your own documents, work inside your systems and hand over to a person when they should. LLM integration, RAG and enterprise copilots.',
    },
    h1: 'AI that knows your business, not just the internet.',
    lead: 'We build AI agents, support chatbots and copilots that answer from your own documents and data, act inside the tools you already use, and pass the conversation to a person when it matters.',
    problem: {
      heading: 'A general chatbot does not know your prices, policies or customers.',
      body: 'Most AI pilots stall in the same place. The model sounds confident but answers from general knowledge, cannot see your records, and nobody can check where an answer came from. So it never reaches real customers or real work.',
      points: [
        'Staff answer the same questions from the same documents every day.',
        'Knowledge lives in PDFs, spreadsheets and people’s heads.',
        'A demo worked, but nobody trusts it with customers.',
        'There is no record of what the AI said or why.',
      ],
    },
    solution: {
      heading: 'Grounded in your data, measured before it goes live.',
      body: [
        'We connect the model to your own documents and systems (retrieval-augmented generation), so every answer is drawn from your material and can show its source.',
        'Agents get only the actions they need, such as looking up an order or creating a ticket, with limits on what they can change and a person in the loop for anything sensitive.',
        'Before launch we test the agent against real questions from your business and agree what good looks like. After launch every conversation is logged so it can be reviewed and improved.',
      ],
    },
    deliverables: [
      'A knowledge base built from your documents, with sources shown in answers',
      'A chat or voice agent on your website, WhatsApp or internal tools',
      'Actions connected to your CRM, order system or helpdesk',
      'Hand-over to a person, with the conversation so far',
      'A test set of real questions and the results before launch',
      'Conversation logs and a simple review screen',
      'Deployment on infrastructure you control',
    ],
    useCases: [
      { title: 'Customer support', text: 'Order status, policies and product questions answered at any hour, with a person taking over the rest.' },
      { title: 'Internal copilots', text: 'Sales and operations staff ask questions of price lists, contracts and manuals in plain language.' },
      { title: 'Document processing', text: 'Invoices, forms and purchase orders read, checked and entered into your system for a person to confirm.' },
    ],
    faqs: [
      { q: 'Which AI models do you use?', a: 'We choose the model for the job: hosted models from the major providers, or open models that run on your own servers when data must stay in-house. You are not locked to one provider.' },
      { q: 'Will our data be used to train someone else’s model?', a: 'We configure providers that do not train on your data, or run the model on infrastructure you control. This is agreed in writing during scoping.' },
      { q: 'Can the AI make mistakes?', a: 'Yes, which is why answers are grounded in your documents, show their source, and hand sensitive cases to a person. We test against your real questions before launch and keep logs so problems can be found and fixed.' },
      { q: 'What does an AI agent cost?', a: 'AI projects are quoted individually after a scoping conversation, because the cost depends on the data, the integrations and the volume. You receive a written scope and price before work begins.' },
    ],
    related: ['ai-voice-agents', 'ai-automation', 'whatsapp-automation'],
    industries: ['healthcare', 'education', 'retail'],
  },
  {
    slug: 'cloud-devops',
    name: 'Cloud and DevOps',
    capability: 5,
    stage: 'scale',
    priceFrom: undefined,
    meta: {
      title: 'Cloud Hosting, DevOps & Server Management in India | Planorah Technologies',
      description: 'Cloud deployment, hosting, Docker, CI/CD pipelines, monitoring, backups and disaster recovery, set up in your own accounts and documented.',
    },
    h1: 'Software that stays online, fast and backed up.',
    lead: 'We deploy and run websites and applications on cloud infrastructure in your name: automated releases, monitoring that tells someone when something breaks, and backups that have actually been restored.',
    problem: {
      heading: 'Most outages start with a server nobody is watching.',
      body: 'Many businesses run important software on a server set up once, by someone who has since moved on. Updates are done by hand, backups are assumed rather than tested, and the first sign of trouble is a customer calling.',
      points: [
        'Nobody is told when the site or app goes down.',
        'Releases are copied to the server by hand.',
        'Backups exist, but have never been restored.',
        'Hosting accounts are in a former developer’s name.',
      ],
    },
    solution: {
      heading: 'Infrastructure written down, automated and watched.',
      body: [
        'Applications are packaged in containers and released through a pipeline that builds, tests and deploys every change the same way, with a way back if something goes wrong.',
        'Uptime, errors and resources are monitored, with alerts going to a named person. Backups run on a schedule and are restored on a test system so you know they work.',
        'Every account is created in your name, and the setup is documented so any competent engineer could take it over.',
      ],
    },
    deliverables: [
      'Cloud accounts and hosting set up in your name',
      'Docker containers for your applications',
      'A CI/CD pipeline for build, test and deployment',
      'Uptime and error monitoring with alerts',
      'Scheduled backups with a tested restore',
      'A written disaster recovery plan',
      'Documentation of the whole setup',
    ],
    useCases: [
      { title: 'Moving off an old server', text: 'A legacy application moved to managed cloud hosting with no change for its users.' },
      { title: 'Growing applications', text: 'Databases, caching and scaling tuned as more people use the system.' },
      { title: 'Ongoing management', text: 'Updates, monitoring and backups looked after month by month.' },
    ],
    faqs: [
      { q: 'Which cloud providers do you work with?', a: 'The major public clouds and simpler providers, chosen for your budget and needs. Everything is set up in your own accounts.' },
      { q: 'Can you take over hosting for software someone else built?', a: 'Usually, yes. We start with an assessment of what is running, then move it to a documented, monitored setup.' },
      { q: 'What does it cost?', a: 'Setup is quoted after we see what needs to run. Ongoing management is a monthly arrangement agreed in writing. Cloud provider charges are billed to your account directly.' },
    ],
    related: ['custom-software-development', 'website-development', 'technology-consulting'],
    industries: ['manufacturing', 'healthcare', 'education'],
  },
  {
    slug: 'digital-marketing',
    name: 'SEO and digital marketing',
    capability: 7,
    stage: 'discover',
    priceFrom: undefined,
    meta: {
      title: 'SEO, Local SEO & Digital Marketing in Ludhiana, Punjab | Planorah Technologies',
      description: 'Search engine optimisation, local SEO and Google Maps visibility, social media, AI-assisted ad creatives, promotional videos and branding for growing businesses.',
    },
    h1: 'Be the business people find first.',
    lead: 'Search, maps, social media and advertising, run by the same team that builds your website, so every campaign lands on pages built to turn visitors into enquiries.',
    problem: {
      heading: 'Marketing spend leaks when nobody can see what works.',
      body: 'Posts go out without a plan, ads point to a page that was never built to convert, and the report shows reach instead of enquiries. The business pays every month without knowing which part brings customers.',
      points: [
        'Competitors appear first on Google and Maps.',
        'Social media is posted when someone remembers.',
        'Ads send visitors to the home page.',
        'Nobody can say which channel brings enquiries.',
      ],
    },
    solution: {
      heading: 'One plan, measured by enquiries.',
      body: [
        'We start with what your customers search for and where they decide, then fix the website and profiles those searches lead to before spending on promotion.',
        'Content, reels and ad creatives are produced in a steady rhythm, with AI used to speed up drafts and variations and people deciding what goes out.',
        'Every channel is tracked to the enquiries it produces, and you get a plain monthly report of what happened and what changes next.',
      ],
    },
    deliverables: [
      'Search and competitor research for your market',
      'On-page and technical SEO for your website',
      'Local SEO and Google Maps optimisation',
      'A content and social media calendar',
      'Ad creatives, reels and promotional videos',
      'Brand basics: logo use, colours and tone',
      'Monthly report tied to enquiries, not just reach',
    ],
    useCases: [
      { title: 'Local businesses', text: 'Clinics, showrooms and institutes that need to appear when nearby customers search.' },
      { title: 'Launches and campaigns', text: 'A new product, branch or course promoted with landing pages and creatives built for it.' },
      { title: 'B2B lead generation', text: 'Manufacturers and service firms reaching buyers who compare suppliers online.' },
    ],
    faqs: [
      { q: 'Can you guarantee first place on Google?', a: 'No, and nobody honestly can. We do the work search engines reward and show you in Search Console and Analytics how visibility and enquiries change.' },
      { q: 'Do you run paid ads?', a: 'Yes, on Google and Meta platforms. Ad budgets are paid by you directly to the platform, separate from our fee.' },
      { q: 'What does it cost?', a: `Google Business Profile services start from ₹${PRICING.googleBusiness.toLocaleString('en-IN')}. Ongoing SEO and marketing are quoted monthly after a short review of where you stand.` },
    ],
    related: ['google-business-profile', 'website-development', 'whatsapp-automation'],
    industries: ['retail', 'healthcare', 'education'],
  },
  {
    slug: 'technology-consulting',
    name: 'Technology consulting',
    capability: 8,
    stage: 'scale',
    priceFrom: undefined,
    meta: {
      title: 'Technology Consulting, AI Strategy & MVP Development | Planorah Technologies',
      description: 'Independent technology advice for growing businesses and startups: AI adoption, software architecture, MVP development, legacy modernisation and ongoing technical support.',
    },
    h1: 'Know what to build before you spend on it.',
    lead: 'Clear, practical advice on technology and AI from people who build software every day: what to do first, what to leave alone, and how to get there without betting the business on it.',
    problem: {
      heading: 'Expensive technology mistakes are made before the first line of code.',
      body: 'Businesses buy software that does not fit, start AI projects without data to support them, or rebuild a working system when a smaller change would do. Startups spend their runway on features nobody asked for.',
      points: [
        'Several vendors, several opinions, no clear plan.',
        'An AI idea, but no view of whether the data supports it.',
        'Old systems nobody dares to touch.',
        'A startup idea that needs proof before a full build.',
      ],
    },
    solution: {
      heading: 'A plan you can act on, from people who build.',
      body: [
        'We look at how the business runs, the systems it uses and the data it has, then recommend the smallest set of changes with the biggest practical effect.',
        'For AI, we check whether the data and the process are ready, design a small pilot with a clear measure of success, and plan what production would need.',
        'For startups, we shape the idea into a minimum viable product that can be built quickly and put in front of real users.',
      ],
    },
    deliverables: [
      'An assessment of current systems, data and processes',
      'A written roadmap with priorities and rough costs',
      'AI readiness review and pilot design',
      'Software architecture for new or modernised systems',
      'MVP scope and build for startups',
      'Vendor and tool selection support',
      'Ongoing technical support on a monthly basis',
    ],
    useCases: [
      { title: 'AI adoption', text: 'Finding the processes where AI is reliable and worth it, and the ones where it is not.' },
      { title: 'Legacy modernisation', text: 'Replacing spreadsheets, Tally exports and old desktop software step by step, without stopping the business.' },
      { title: 'Startup MVPs', text: 'From idea to a working first version that real users can try.' },
    ],
    faqs: [
      { q: 'Do we have to build with you after the consultation?', a: 'No. The roadmap is yours to use with any team. Many clients do ask us to build it, but that is a separate decision.' },
      { q: 'How long does an assessment take?', a: 'It depends on the size of the business and the number of systems involved. You receive a written scope with the timeline and price before we start.' },
      { q: 'What does consulting cost?', a: 'Consulting is quoted per engagement or as a monthly retainer, agreed in writing before work starts.' },
    ],
    related: ['custom-software-development', 'ai-agents', 'cloud-devops'],
    industries: ['manufacturing', 'startups', 'professional-services'],
  },
];

export const serviceBySlug = (slug: string) => SERVICES.find((s) => s.slug === slug);

/** Services listed in the footer: every page except TV apps. */
export const PRIMARY_SERVICES = SERVICES.filter((s) => s.slug !== 'tv-app-development');

/**
 * The eight disciplines, in the owner's words. `items` is the full list of what each one covers (60 in all);
 * `services` are the detail pages under /services/; `link` points outside this app (Planorah Security).
 */
export type Discipline = {
  n: Capability; id: string; title: string; short: string; line: string;
  items: string[]; services: string[]; link?: { href: string; label: string; text: string };
};
export const CAPABILITIES: Discipline[] = [
  { n: 1, id: 'web', title: 'Web development and digital experience', short: 'Websites',
    line: 'Sites and stores that load fast on a phone, show up on Google and turn visitors into enquiries.',
    items: ['Business and corporate websites', 'E-commerce websites', 'Custom web applications', 'Landing pages', 'Website redesign and maintenance', 'UI/UX design'],
    services: ['website-development', 'ecommerce-development'] },
  { n: 2, id: 'software', title: 'Custom software and applications', short: 'Software and apps',
    line: 'Software shaped around how your business already works, on the web, Android and iOS.',
    items: ['Custom business software', 'CRM and ERP solutions', 'SaaS product development', 'Android and iOS applications', 'Billing and inventory management systems', 'Enterprise dashboards and portals', 'Third-party API integrations'],
    services: ['crm-development', 'custom-software-development', 'mobile-app-development', 'tv-app-development'] },
  { n: 3, id: 'ai', title: 'Artificial intelligence and generative AI', short: 'AI',
    line: 'AI agents that answer from your own documents, talk to customers on the phone and work inside your systems.',
    items: ['Custom AI agents', 'AI voice calling agents', 'AI customer support chatbots', 'RAG-based knowledge systems', 'LLM integration and fine-tuning', 'Intelligent document processing', 'Enterprise AI copilots', 'AI product development and production deployment'],
    services: ['ai-agents', 'ai-voice-agents'] },
  { n: 4, id: 'automation', title: 'Business process automation', short: 'Automation',
    line: 'The repetitive work between WhatsApp, your CRM, email and your team, done automatically and on time.',
    items: ['WhatsApp automation and AI agents', 'Instagram and Facebook automation', 'Sales and lead generation automation', 'CRM workflow automation', 'Email automation', 'Customer onboarding automation', 'Business workflow integrations', 'AI-powered multi-agent systems'],
    services: ['whatsapp-automation', 'ai-automation'] },
  { n: 5, id: 'cloud', title: 'Cloud infrastructure and DevOps', short: 'Cloud',
    line: 'Hosting, releases and monitoring set up properly, so what we build stays fast, backed up and online.',
    items: ['Cloud deployment and management', 'Website and application hosting', 'Docker containerization', 'CI/CD pipelines', 'Server management', 'Infrastructure monitoring', 'Production scaling and optimization', 'Backup and disaster recovery'],
    services: ['cloud-devops'] },
  { n: 6, id: 'security', title: 'Cybersecurity and data privacy', short: 'Security',
    line: 'DPDP readiness, security assessments and the policies to back them, under the Planorah Security name.',
    items: ['DPDP compliance consulting', 'Data privacy assessments', 'Data protection policies', 'Security risk assessments', 'Application security assessments', 'AI security and governance', 'Compliance implementation and monitoring'],
    services: [], link: { href: '/security/', label: 'Planorah Security', text: 'DPDP compliance and security assessments' } },
  { n: 7, id: 'growth', title: 'Digital marketing and business growth', short: 'Marketing',
    line: 'Be found on Google Maps and Search, with content and creatives that bring the right enquiries.',
    items: ['Google Business Profile setup and optimization', 'Local SEO and Google Maps visibility', 'Search engine optimization', 'Social media management', 'AI-assisted advertising creatives', 'Promotional videos and reels', 'Business branding', 'Digital lead generation'],
    services: ['google-business-profile', 'digital-marketing'] },
  { n: 8, id: 'consulting', title: 'Technology consulting and transformation', short: 'Consulting',
    line: 'Clear advice before you spend: what to build first, what to modernise and how to roll out AI safely.',
    items: ['AI adoption strategy', 'Business technology consulting', 'Startup MVP development', 'Software architecture consulting', 'Legacy system modernization', 'AI production readiness', 'Technology integration', 'Ongoing technical support'],
    services: ['technology-consulting'] },
];
export const ALL_ITEMS = CAPABILITIES.flatMap((c) => c.items);
