/* ══════════════════════════════════════════════════════════════
   ARTICLES: guides rendered by app/insights/[slug]/page.tsx. Add one here and it appears on /insights/, in the
   sitemap and on the service pages it names. In text, [words](/address/) is a link and **words** is bold.
   Prices come from PRICING. Facts about other companies' charges carry a link to their own page: check them yearly.
   ══════════════════════════════════════════════════════════════ */
import { PRICING, inr } from '@/lib/site';
import { CITIES } from './cities';

export type Block = string | { ul: string[] } | { ol: string[] } | { tip: string } | { head: string[]; rows: string[][] };
export type Article = {
  slug: string; title: string; metaTitle: string; description: string; summary: string; keywords: string;
  date: string; section: string; crumb: string; services: string[];
  image: { src: string; alt: string; w: number; h: number; caption: string };
  parts: { id: string; h: string; body: Block[] }[];
  faqs: { q: string; a: string }[];
  cta: string;
};

const DATE = '2026-12-17';
const IMG = '/assets/img/';

export const ARTICLES: Article[] = [
  {
    slug: 'how-to-choose-website-company-ludhiana',
    title: 'How to choose a website company in Ludhiana: nine questions to ask',
    metaTitle: 'How to Choose a Website Development Company in Ludhiana | Planorah',
    description: 'Nine questions to ask a website company in Ludhiana before you pay an advance: who owns the domain, what the price includes, and who supports it later.',
    summary: 'Nine questions that show you, before you pay an advance, whether a website company will leave you with something you own and can use.',
    keywords: 'website development company Ludhiana, website designer Ludhiana, choose web developer Punjab',
    date: DATE, section: 'Websites', crumb: 'Choosing a website company', services: ['website-development', 'ecommerce-development', 'technology-consulting'],
    image: { src: IMG + 'ludhiana-skyline', alt: 'The skyline of Ludhiana', w: 1600, h: 1096, caption: 'Ludhiana has plenty of website sellers. These questions help you compare them.' },
    parts: [
      { id: 'short-answer', h: 'The short answer', body: [
        'Choose the company that gives you three things in writing: **what you will get, what it costs, and that the domain, hosting and code will be in your name**. Design taste matters, but most unhappy website stories in Ludhiana are about ownership and silence after payment, not about colours.',
        'We build websites ourselves, so read this with that in mind. The questions below are fair to ask us too, and any good company will answer them without hesitation.',
      ] },
      { id: 'ownership', h: 'Questions about ownership', body: [
        { ol: [
          '**Whose name will the domain be registered in?** It should be yours, with your email and phone number on the account. If the seller holds it, you are renting your own name.',
          '**Will I get the hosting login and the code?** Ask when, and ask for it in the quotation. “On request” is not an answer.',
          '**What happens if I want to move to someone else?** The right answer is boring: you take the logins and go.',
        ] },
      ] },
      { id: 'work', h: 'Questions about the work', body: [
        { ol: [
          '**Can I open three websites you built, on my phone?** Use mobile data, not office Wi-Fi. Count the seconds. Your customers will do the same.',
          '**Who writes the words?** Many projects stop here for months. Agree who writes, who supplies photos, and by which date.',
          '**What will the site do when someone wants to buy?** Ask them to show you exactly where an enquiry goes: whose phone, which inbox, and what happens if nobody sees it.',
        ] },
        { tip: 'Send a test enquiry through one of the websites in their portfolio. If nobody gets it, you have learned something a presentation would not tell you.' },
      ] },
      { id: 'money', h: 'Questions about money and support', body: [
        { ol: [
          '**What is not included?** Content writing, extra pages, product entry, email accounts, GST and yearly renewals are the usual surprises.',
          '**What do I pay every year after launch?** There should be a short list: domain, hosting, and support only if you choose it.',
          '**How are changes handled after launch?** Ask what you can edit yourself, what counts as a paid change, and how long a small fix takes.',
        ] },
        'For the price itself, see [what a website costs in Ludhiana and Punjab](/insights/website-cost-ludhiana-punjab/).',
      ] },
      { id: 'warning-signs', h: 'Warning signs', body: [
        { ul: [
          '**“Number one on Google, guaranteed.”** Nobody controls Google’s results. [Google says so itself](https://developers.google.com/search/docs/fundamentals/do-i-need-seo) in its advice on hiring an SEO.',
          '**A price on the phone in one minute,** before anyone asks what your business does.',
          '**Full payment in advance.** Payments tied to finished stages protect both sides.',
          '**No written scope.** If it is not written down, each of you will remember it differently.',
          '**A portfolio with no working links.** Pictures of websites are not websites.',
        ] },
      ] },
      { id: 'compare', h: 'How to compare two quotations', body: [
        'Do not compare the totals first. Put the two side by side and fill in this table. The cheaper one is often cheaper because lines are missing.',
        { head: ['Check', 'What you want to see'], rows: [
          ['Pages and features', 'Named one by one, not “up to 10 pages”'],
          ['Content', 'Who writes it and who enters it'],
          ['Ownership', 'Domain, hosting and code in your name'],
          ['Search basics', 'Page titles, descriptions, sitemap and Search Console set up'],
          ['Payments', 'Linked to stages you can see'],
          ['After launch', 'What is fixed free, for how long, and what costs extra'],
        ] },
        'If you want a starting point, our own [website development](/services/website-development/) page lists what we deliver, and you can hold it against anyone else’s list.',
      ] },
    ],
    faqs: [
      { q: 'Is a local company better than one in Delhi or Bengaluru?', a: 'Not automatically. A local team can visit your shop or factory and photograph it, which helps. What matters more is clear writing, quick replies and work you can open and test.' },
      { q: 'Freelancer or company?', a: 'A good freelancer is fine for a small site. Ask who will look after it when they are busy or unwell. For a store, or anything connected to your billing or stock, a team is safer.' },
      { q: 'How much advance should I pay?', a: 'Enough to show you are serious, not so much that you lose your say. Payments tied to stages, such as design approved, site ready and site live, keep both sides honest.' },
    ],
    cta: 'Want us to answer these nine questions about your project?',
  },
  {
    slug: 'custom-crm-cost-india',
    title: 'How much does a custom CRM cost in India?',
    metaTitle: 'Custom CRM Cost in India: What Decides the Price (2026 Guide)',
    description: 'What a custom CRM costs in India, what raises the price, how it compares with a monthly per-user CRM, and how to start with a small first version.',
    summary: 'What decides the price of a custom CRM, how it compares with paying per user every month, and how to keep the first version small.',
    keywords: 'CRM cost India, custom CRM price, CRM development cost, CRM software for small business',
    date: DATE, section: 'Business software', crumb: 'CRM cost', services: ['crm-development', 'custom-software-development'],
    image: { src: IMG + 'software-developer-at-work', alt: 'A software developer working at a desk', w: 1600, h: 1200, caption: 'You pay for the thinking about your sales process as much as for the code.' },
    parts: [
      { id: 'short-answer', h: 'The short answer', body: [
        `At Planorah, custom CRM projects **start from ${inr(PRICING.software)}**. That is for a focused first version: one team, one sales process, and the few screens they use every day. Connections to other software, several branches and detailed reports take the price up from there.`,
        'A ready-made CRM looks cheaper on day one because you pay monthly. Over two or three years, for a growing team, the comparison can turn around. The sums are below.',
      ] },
      { id: 'what-changes', h: 'What changes the price', body: [
        { ul: [
          '**How many kinds of people use it.** Salesperson, manager and owner each need different screens and permissions.',
          '**How many stages a sale has.** “New, quoted, won” is quick to build. Samples, approvals, dispatch and part payments take longer.',
          '**What it connects to.** WhatsApp, IndiaMART leads, calls, Tally and your website are each a separate piece of work.',
          '**How messy the old data is.** Five Excel files with the same customer spelled four ways need cleaning before anything is imported.',
          '**Reports.** A daily list of pending follow-ups is simple. Commission calculations with exceptions are not.',
          '**A mobile app.** Often a CRM that opens well in the phone’s browser is enough to begin with.',
        ] },
      ] },
      { id: 'versus-monthly', h: 'Custom or monthly: do the sums', body: [
        'Ready-made CRMs usually charge **per user, per month**. Take the price on the provider’s page and multiply. Here is the arithmetic with a round example figure of ₹1,000 per user per month. It is not any company’s actual price.',
        { head: ['Team size', 'One year', 'Three years'], rows: [
          ['5 users', '₹60,000', '₹1,80,000'],
          ['15 users', '₹1,80,000', '₹5,40,000'],
          ['30 users', '₹3,60,000', '₹10,80,000'],
        ] },
        'A custom CRM has a one-time cost, plus hosting and any support you choose, and adding a user costs nothing extra. So the larger the team and the longer you plan to use it, the stronger the case for custom.',
        { tip: 'If you have three users and an ordinary sales process, take a ready-made CRM. You can move later, and you will know exactly what you need.' },
      ] },
      { id: 'when-custom', h: 'When custom is worth it', body: [
        { ul: [
          'Your team keeps a second Excel sheet because the CRM has no place for something important.',
          'You pay for a large package and use a tenth of it.',
          'Your process is unusual: samples, dealer pricing, job work, school admissions, repeat service visits.',
          'You need it in the language your staff actually use.',
        ] },
        'We have written more about this choice in [ready-made or custom software](/insights/ready-made-or-custom-software/).',
      ] },
      { id: 'start-small', h: 'How to start small', body: [
        { ol: [
          '**Pick one problem.** “We forget follow-ups” is a good one.',
          '**Build only what fixes it:** capture the lead, assign it, remind someone, record the result.',
          '**Use it for a month** with real leads and your real team.',
          '**Then decide the second version.** Half of the original wish list usually disappears.',
        ] },
        'Moving from registers or spreadsheets? Read [from Excel and Tally to a CRM](/insights/excel-tally-to-crm-guide/) first. It explains how old data is moved safely.',
      ] },
    ],
    faqs: [
      { q: 'What do I pay after the CRM is built?', a: 'Hosting, which you pay directly, message charges if you use WhatsApp, and support if you want it. There is no per-user fee on a CRM you own.' },
      { q: 'How long does a custom CRM take?', a: 'It depends on the number of screens and connections. You get a timeline with the written scope, and a small first version is always quicker than a complete one.' },
      { q: 'Can it work with Tally?', a: 'Usually yes. Tally can stay your accounting system while the CRM handles leads, quotations and follow-ups. Tell us your Tally version and what should move between them.' },
    ],
    cta: 'Want a fixed price for a small first version?',
  },
  {
    slug: 'mobile-app-cost-india',
    title: 'What does a mobile app cost in India, and what do you pay every year?',
    metaTitle: 'Mobile App Development Cost in India (2026): Build & Yearly Costs',
    description: 'What decides the cost of a mobile app in India, the yearly charges owners forget, Google Play and Apple fees, and how to test the idea before building.',
    summary: 'The build is only the first bill. What decides the price of an app, the yearly charges owners forget, and how to test the idea cheaply.',
    keywords: 'mobile app cost India, app development cost, Android app price, app development Punjab',
    date: DATE, section: 'Apps', crumb: 'Mobile app cost', services: ['mobile-app-development', 'technology-consulting'],
    image: { src: IMG + 'delivery-driver-delivering-takeout', alt: 'A delivery rider handing over a takeaway order', w: 1600, h: 1067, caption: 'A delivery app is really three products: customer, rider and shop.' },
    parts: [
      { id: 'short-answer', h: 'The short answer', body: [
        `Mobile app projects at Planorah **start from ${inr(PRICING.software)}**, for a focused app with a few screens and one kind of user. The price goes up with the number of user types, live features such as tracking and chat, and payments.`,
        'If you have been quoted wildly different prices for “an app like Swiggy”, that is why. It is a customer app, a rider app, a restaurant panel and an admin system behind one name.',
      ] },
      { id: 'what-changes', h: 'What changes the price', body: [
        { head: ['Simpler', 'More work'], rows: [
          ['One kind of user', 'Customer, staff and admin, each with their own screens'],
          ['Information and a form', 'Live tracking, chat or bookings that must never clash'],
          ['Cash or UPI on delivery', 'Payments, refunds and settlements inside the app'],
          ['Works only online', 'Works without a signal and catches up later'],
          ['Android and iPhone from one code base', 'Two separate apps, or heavy use of the camera or Bluetooth'],
        ] },
        'Most business apps can be built once for both Android and iPhone. Ask for that unless there is a clear reason not to.',
      ] },
      { id: 'yearly', h: 'What you pay after launch', body: [
        { ul: [
          '**Google Play:** a one-time registration fee, US$25 at the time of writing.',
          '**Apple App Store:** a yearly membership, US$99 a year at the time of writing. See [Apple’s programme page](https://developer.apple.com/programs/).',
          '**Server and database:** grows with the number of users and photos.',
          '**Messages:** OTP by SMS and WhatsApp messages are charged per message.',
          '**Updates:** Google and Apple change their rules every year, so an app needs some attention even when you change nothing.',
        ] },
        { tip: 'Open the Google Play and Apple accounts in your company’s name, not the developer’s. Moving a live app between accounts is possible but slow.' },
      ] },
      { id: 'google-testing', h: 'The Google testing rule that delays launches', body: [
        'If your Google Play account is a **personal** one created after 13 November 2023, Google wants a closed test with at least **12 testers for 14 days in a row** before it lets you publish. The rule is on [Google’s help page](https://support.google.com/googleplay/android-developer/answer/14151465).',
        'So plan at least two extra weeks, or ask whether an organisation account suits your business better.',
      ] },
      { id: 'test-first', h: 'Test the idea before you build it', body: [
        { ol: [
          '**Run it by hand first.** Take orders on WhatsApp for a month. If nobody orders, an app will not change that.',
          '**Try a website.** A fast mobile website can take bookings and payments, and nobody has to install anything.',
          '**Build the app for repeat use.** Apps earn their place when the same people come back every week.',
        ] },
        'Not sure which you need? Our guide on [website or mobile app](/insights/website-or-mobile-app/) has a five-question checklist.',
      ] },
    ],
    faqs: [
      { q: 'Can I build only the Android app first?', a: 'Yes, and for many businesses in Punjab it is the sensible start. If it is built with a shared code base, the iPhone version later costs less than a second app.' },
      { q: 'Are the cheap ready-made “clone apps” any good?', a: 'Some work for a demo. Check who owns the code, whether it can be changed, and whether the same app has been sold to your competitors.' },
      { q: 'Will I own the app?', a: 'You should own the code and both store accounts. Get it in writing before you start.' },
    ],
    cta: 'Tell us the idea and we will say honestly if it needs an app.',
  },
  {
    slug: 'whatsapp-business-app-or-api',
    title: 'WhatsApp Business app or WhatsApp API: which one do you need?',
    metaTitle: 'WhatsApp Business App vs API: Which Does Your Business Need? (2026)',
    description: 'The free WhatsApp Business app or the paid API: the real difference, what changed in Meta’s charges in October 2026, and how to decide.',
    summary: 'The free app is enough for many shops. When the paid platform is worth it, and what changed in WhatsApp’s charges in October 2026.',
    keywords: 'WhatsApp Business API India, WhatsApp Business app vs API, WhatsApp automation cost, WhatsApp API pricing 2026',
    date: DATE, section: 'Automation', crumb: 'WhatsApp app or API', services: ['whatsapp-automation', 'ai-automation', 'ai-agents', 'ai-voice-agents'],
    image: { src: IMG + 'fediverse-smartphone-apps-photo-by-elena-rossini', alt: 'A hand holding a phone showing a folder of apps', w: 1600, h: 1067, caption: 'Start with the free app. Move when messages start getting lost.' },
    parts: [
      { id: 'short-answer', h: 'The short answer', body: [
        'If one or two people answer your customers and you send no bulk updates, use the **free WhatsApp Business app**. If several people must share one number, or order updates and reminders should go out by themselves, you need the **WhatsApp Business Platform**, which most people call the API.',
      ] },
      { id: 'difference', h: 'The difference in one table', body: [
        { head: ['', 'Business app', 'Business Platform (API)'], rows: [
          ['Cost', 'Free', 'Charged per message by Meta, plus your software'],
          ['Who answers', 'A phone and a few linked devices', 'A whole team in a shared inbox'],
          ['Automatic replies', 'Greeting, away message, quick replies', 'Full flows, chatbots, AI agents'],
          ['Order and booking updates', 'Typed by hand', 'Sent by your website, CRM or billing'],
          ['Setting it up', 'Ten minutes', 'Business account with Meta and a developer or provider'],
        ] },
      ] },
      { id: 'charges', h: 'What changed in the charges', body: [
        'Older guides say that replying to a customer within 24 hours is free on the API. **That is out of date.** Two changes matter:',
        { ul: [
          '**Since 1 July 2025** Meta charges for each message, not for each 24-hour conversation.',
          '**Since 1 October 2026** Meta also charges for replies and order updates sent inside the 24-hour window, which used to be free.',
        ] },
        'Marketing messages are charged separately, and the rate depends on the country and the type of message. Look up the current Indian rate on [Meta’s pricing page](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) before you plan a budget, and remember that many providers add their own monthly fee on top.',
        { tip: 'A chatbot that sends five short messages now costs more than one that sends a single clear message. Good writing has become a way to save money.' },
      ] },
      { id: 'rules', h: 'The rules that catch people out', body: [
        { ul: [
          '**Permission first.** Message only people who agreed to hear from you. A bought list can get your number restricted.',
          '**Templates need approval.** To write first, or after 24 hours, you use a template that Meta has approved.',
          '**Ask about your number early.** Depending on your setup, the number you use today may have to be moved or connected in a particular way. Settle this before you print it anywhere.',
        ] },
      ] },
      { id: 'decide', h: 'How to decide', body: [
        'Count for one week. Move to the platform when two or more of these are true:',
        { ol: [
          'More than one person needs to answer from the same number at the same time.',
          'Messages are missed after closing time or in busy hours.',
          'Someone types the same order update or reminder again and again.',
          'You want each chat saved against the customer in a CRM.',
        ] },
        'See what we set up on our [WhatsApp automation](/services/whatsapp-automation/) page.',
      ] },
    ],
    faqs: [
      { q: 'Can I send bulk offers from the free app?', a: 'Broadcast lists exist, but they only reach people who have saved your number, and they are meant for small numbers. Tools that send bulk messages from an ordinary account break WhatsApp’s terms and can get the number banned.' },
      { q: 'Will customers know they are talking to a bot?', a: 'Tell them, and give them an easy way to reach a person. It is more honest, and people are more patient when they know.' },
      { q: 'Do I need a developer?', a: 'For the free app, no. For the platform you need either a provider’s ready-made panel or a developer who connects it to your own systems.' },
    ],
    cta: 'Not sure if you have outgrown the free app?',
  },
  {
    slug: 'seo-or-google-ads-local-business',
    title: 'SEO or Google Ads: where should a local business spend first?',
    metaTitle: 'SEO or Google Ads for a Local Business: Where to Spend First',
    description: 'How SEO and Google Ads differ for a local business in Punjab, what to fix before paying for a click, and how to run a small, safe test.',
    summary: 'Ads bring calls this week and stop when you stop paying. SEO is slow and keeps working. How to use each one, and what to fix before either.',
    keywords: 'SEO or Google Ads, Google Ads for small business India, local SEO Ludhiana, digital marketing Ludhiana',
    date: DATE, section: 'Google presence', crumb: 'SEO or Google Ads', services: ['digital-marketing', 'google-business-profile', 'website-development'],
    image: { src: IMG + 'student-with-computer', alt: 'A person working on a laptop', w: 1600, h: 1200, caption: 'Most local customers begin with a search. The question is how you appear in it.' },
    parts: [
      { id: 'short-answer', h: 'The short answer', body: [
        'Do the free part first: your **Google Business Profile**. Then, if you need customers this month, run a **small Google Ads test** on one service. Build **SEO** alongside, because it is what lowers your cost next year.',
      ] },
      { id: 'difference', h: 'What each one really gives you', body: [
        { head: ['', 'Google Ads', 'SEO'], rows: [
          ['First results', 'Within days', 'Usually months'],
          ['What you pay for', 'Every click', 'Work on your pages, not clicks'],
          ['If you stop', 'It stops the same day', 'It fades slowly'],
          ['Best for', 'Urgent demand, new services, testing', 'Questions people ask all year'],
          ['Main risk', 'Paying for the wrong searches', 'Giving up too early'],
        ] },
      ] },
      { id: 'before-ads', h: 'Before you pay for a single click', body: [
        { ol: [
          '**Send people to the right page.** Someone who searched for a CRM should land on the CRM page, not the home page.',
          '**Test your own form.** Fill it in on your phone. Did the enquiry reach someone? How long did it take them to call?',
          '**Count the leads.** Calls, WhatsApp taps and forms must be recorded. Without that, you only know how much you spent.',
          '**Answer fast.** A person who clicked an ad has usually opened two other tabs.',
        ] },
        { tip: 'If your form or your follow-up is broken, ads only help you lose customers faster. Fix that first. It costs less.' },
      ] },
      { id: 'small-test', h: 'How to run a small test', body: [
        { ul: [
          '**One service, one city.** Not everything you do, across all of India.',
          '**Search campaign only.** People who typed what they need are worth more than people who saw a banner.',
          '**Set the location option to people in your area,** not people “interested in” it.',
          '**Block words you do not want:** jobs, salary, course, free, internship, second hand.',
          '**Put a starting price in the ad** if you have one. It keeps away clicks that would never become customers.',
          '**Look at the search terms every week** and block the bad ones.',
        ] },
        'Decide your limit before you start: how much you are willing to spend to learn whether this works. Google’s free Keyword Planner shows estimated click prices for your own words and city, which is better than any average in an article.',
      ] },
      { id: 'judge', h: 'How to judge the result', body: [
        'Ignore impressions. Use three numbers: what you spent, how many real enquiries came, and how many became customers.',
        '**Cost per customer = money spent ÷ customers won.** For example, ₹9,000 spent for 18 enquiries and 3 customers is ₹3,000 per customer. Whether that is good depends on what a customer is worth to you, and only you know that.',
        'For the free part, start with [getting your business on Google Maps](/insights/google-maps-business-profile-punjab/). If your site does not appear at all, read [why your website is not showing on Google](/insights/website-not-showing-on-google/).',
      ] },
    ],
    faqs: [
      { q: 'Does running Google Ads improve my SEO ranking?', a: 'No. Google keeps the two separate. Ads can show you which words bring customers, and that is useful when you plan your pages.' },
      { q: 'How long should a test run?', a: 'Long enough to collect real enquiries, usually three to four weeks for a local service. A couple of days tells you nothing.' },
      { q: 'Can anyone guarantee first position?', a: 'Not in the ordinary results. In the ads you can pay to appear near the top, but the position changes with every search.' },
    ],
    cta: 'Want a second opinion before you spend on ads?',
  },
  {
    slug: 'website-not-showing-on-google',
    title: 'Why is my website not showing on Google? A ten-minute check',
    metaTitle: 'Why Is My Website Not Showing on Google? 10-Minute Check',
    description: 'Is your website in Google at all? A simple check for owners: what blocks it, how to use Search Console, and what to do if nobody finds you.',
    summary: 'First find out if Google knows your site at all. Then fix the right problem. A check any owner can do without a developer.',
    keywords: 'website not showing on Google, website not indexed, Google Search Console, submit website to Google',
    date: DATE, section: 'Google presence', crumb: 'Website not on Google', services: ['digital-marketing', 'website-development'],
    image: { src: IMG + 'programmers', alt: 'Two programmers looking at code on a screen', w: 1600, h: 1067, caption: 'Often it is one wrong setting left over from when the site was being built.' },
    parts: [
      { id: 'first-check', h: 'First, the one-minute check', body: [
        'Open Google and search for **site:yourdomain.com**, with your own address and no space after the colon.',
        { ul: [
          '**Nothing appears:** Google has not listed your site. Read “Not listed at all” below.',
          '**Your pages appear:** you are listed, but not ranking for the words you want. Skip to “Listed, but nobody finds you”.',
          '**Strange pages appear** that you never made, perhaps in another language: your site may have been hacked. Call whoever looks after it today.',
        ] },
      ] },
      { id: 'not-listed', h: 'Not listed at all: the usual reasons', body: [
        { ol: [
          '**The site is new.** [Google says](https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl) crawling can take from a few days to a few weeks.',
          '**A “do not list” setting was left on.** Developers hide unfinished sites and forget to undo it. In WordPress it is under Settings, Reading: “Discourage search engines”.',
          '**The robots.txt file blocks everything.** Open yourdomain.com/robots.txt. If you see “Disallow: /” on its own under “User-agent: *”, the whole site is blocked.',
          '**Nothing links to it.** Add the address to your Google Business Profile, Instagram and any trade directory you are in.',
          '**The site is often down or very slow,** so Google gives up.',
        ] },
      ] },
      { id: 'search-console', h: 'Ask Google directly with Search Console', body: [
        '[Google Search Console](https://search.google.com/search-console) is free and tells you what Google thinks of each page. Every business owner should have it, under their own Google account.',
        { ol: [
          'Add your website and prove that you own it.',
          'Open **Sitemaps** and submit yourdomain.com/sitemap.xml.',
          'Paste your home page address in the bar at the top. It will say whether the page is on Google and, if not, why.',
          'Press **Request indexing** once. Pressing it every day does not make it faster.',
        ] },
        { tip: 'If your developer set it up under their account, ask to be added as an owner. The history belongs to your business.' },
      ] },
      { id: 'not-found', h: 'Listed, but nobody finds you', body: [
        { ul: [
          '**Your pages do not use your customers’ words.** A page titled “Our Solutions” cannot appear for “hosiery machine repair Ludhiana”.',
          '**Everything is on one page.** Give each main service its own page, with its own title.',
          '**The page says very little.** Answer what people ask on the phone: price range, area, time taken, what is included.',
          '**Others have done more.** Search for your main service and read the top three results honestly. What do they explain that you do not?',
          '**You are searching for yourself.** Google adjusts results to you. Use the figures in Search Console instead.',
        ] },
      ] },
      { id: 'maps', h: 'The map is a separate list', body: [
        'The box with three businesses and a map does not come from your website. It comes from Google Business Profile. A shop with no website can appear there, and a good website can be missing from it. See [how to get your business on Google Maps](/insights/google-maps-business-profile-punjab/).',
      ] },
    ],
    faqs: [
      { q: 'Do I have to pay Google to be listed?', a: 'No. Being listed in the ordinary results is free. Anyone who charges you a “Google listing fee” is charging for their own work, not for Google.' },
      { q: 'How long until I am on the first page?', a: 'For your own business name, often soon after you are listed. For competitive words it takes months of useful pages, and nobody can promise a date.' },
      { q: 'My site vanished suddenly. What happened?', a: 'Check that it opens, that the domain has not expired, and that a recent change did not switch on a “do not list” setting. Then look for messages in Search Console.' },
    ],
    cta: 'Send us your address and we will tell you what is blocking it.',
  },
  {
    slug: 'own-online-store-or-marketplace',
    title: 'Your own online store, or Amazon, Flipkart and Meesho?',
    metaTitle: 'Own Online Store vs Amazon, Flipkart & Meesho: How to Decide',
    description: 'Sell on marketplaces or build your own store? Who owns the customer, what each sale really leaves you, and how Punjab businesses can use both.',
    summary: 'A marketplace brings strangers. Your own store keeps them. How to work out what each sale really leaves you, and when to use both.',
    keywords: 'online store vs marketplace India, sell online Ludhiana, ecommerce website cost, sell on Amazon or own website',
    date: DATE, section: 'E-commerce', crumb: 'Store or marketplace', services: ['ecommerce-development', 'website-development'],
    image: { src: IMG + 'lacuca-card-reader-payment-terminal-at-supermarket', alt: 'A card payment terminal at a shop counter', w: 1600, h: 1205, caption: 'What matters is not the sale price but what is left after it.' },
    parts: [
      { id: 'short-answer', h: 'The short answer', body: [
        'If nobody knows your brand yet, start on a **marketplace** to learn what sells. If people already ask for you by name, or order again and again, build **your own store**. Many good businesses use both: the marketplace to be discovered, the store to be remembered.',
      ] },
      { id: 'difference', h: 'What you get and what you give up', body: [
        { head: ['', 'Marketplace', 'Your own store'], rows: [
          ['Visitors', 'Already there', 'You have to bring them'],
          ['Customer’s details', 'Stay with the marketplace', 'Yours, with their permission'],
          ['Charges', 'Commission and fees on each sale', 'Payment gateway fee, delivery, your own marketing'],
          ['Next to your product', 'Your competitors', 'Your other products'],
          ['Rules and returns', 'Set by them', 'Set by you, within the law'],
        ] },
      ] },
      { id: 'sums', h: 'Work out what a sale really leaves you', body: [
        'Take one product and write down every deduction. These are example figures to show the method. Put in your own.',
        { head: ['For a ₹1,000 order', 'Marketplace', 'Own store'], rows: [
          ['Commission and fees', '₹180', '₹0'],
          ['Payment gateway', '₹0', '₹20'],
          ['Delivery', '₹80', '₹80'],
          ['Advertising to get this order', '₹50', '₹150'],
          ['Left before product cost', '₹690', '₹750'],
        ] },
        'Look at the advertising line. On your own store the first order is expensive, because you had to find the customer. The **second** order from the same person costs almost nothing. That is the whole argument for owning your store, so it works only if people come back.',
        { tip: 'Count returns too. In clothing they can decide whether you made money at all.' },
      ] },
      { id: 'own-store', h: 'When your own store makes sense', body: [
        { ul: [
          'Customers already order on WhatsApp or Instagram, and you write the orders by hand.',
          'You sell things people buy again: food, hosiery basics, spare parts, uniforms.',
          'You sell to shops and dealers who need their own prices.',
          'Your product needs explaining, and a marketplace listing has no room for it.',
        ] },
      ] },
      { id: 'first-version', h: 'What the first version needs', body: [
        { ol: [
          'Twenty to fifty products with honest photos and sizes, not the whole catalogue.',
          'UPI and cards, and cash on delivery only if you can afford the returns.',
          'Delivery charges shown before checkout.',
          'Order updates on WhatsApp.',
          'A clear returns page and a phone number someone answers.',
        ] },
        `An online store with us **starts from ${inr(PRICING.website)}** and grows with the catalogue and connections. See [e-commerce development](/services/ecommerce-development/) for what is included.`,
      ] },
    ],
    faqs: [
      { q: 'Can I sell in both places at once?', a: 'Yes. Keep stock in one system so the same piece is not sold twice, and check the marketplace’s rules about prices and about inserts in the parcel.' },
      { q: 'Do I need GST registration to sell online?', a: 'In many cases, yes, and the rules differ for goods, services and marketplaces. Ask your accountant about your own case before you list anything.' },
      { q: 'Is an Instagram shop enough?', a: 'It is a good place to show products. Orders, payments and stock in direct messages become hard to manage as you grow, and that is when a store helps.' },
    ],
    cta: 'Thinking about your own store?',
  },
  {
    slug: 'ready-made-or-custom-software',
    title: 'Ready-made or custom software: how to decide',
    metaTitle: 'Ready-Made vs Custom Software for a Small Business: How to Decide',
    description: 'When ready-made software is right, when custom pays for itself, the hidden costs of both, and a five-minute test for factories, shops and institutes.',
    summary: 'Buy what every business does the same way. Build what makes yours different. A simple test, and the hidden costs on both sides.',
    keywords: 'custom software vs ready made, business software for small business India, ERP for small factory, software development Ludhiana',
    date: DATE, section: 'Business software', crumb: 'Ready-made or custom', services: ['custom-software-development', 'crm-development', 'technology-consulting', 'cloud-devops'],
    image: { src: IMG + 'cashier-handing-receipt', alt: 'A cashier handing a receipt to a customer across a shop counter', w: 1600, h: 1126, caption: 'Billing is the same everywhere, so buy it. What happens behind the counter may not be.' },
    parts: [
      { id: 'short-answer', h: 'The short answer', body: [
        '**Buy ready-made** for work every business does the same way: accounts, GST billing, payroll, email. **Build custom** for the part that is yours alone, when the ready-made package makes your staff work around it every day.',
        'You rarely need to replace everything. Often the best answer is Tally for accounts, plus one small custom tool for the part Tally was never meant to do.',
      ] },
      { id: 'test', h: 'A five-minute test', body: [
        'Ask the people who do the work, not the manager. Count the yes answers.',
        { ol: [
          'Is there an Excel sheet beside the software that everyone really trusts?',
          'Is the same information typed in two or more places?',
          'Does one person hold the process in their head?',
          'Do you pay for a package and use only a small part of it?',
          'Have you changed the way you work to suit the software, and regretted it?',
        ] },
        '**None or one:** stay with ready-made. **Two or three:** connect what you have before you build. **Four or five:** a custom tool is worth pricing.',
      ] },
      { id: 'hidden-costs', h: 'The hidden costs on both sides', body: [
        { head: ['Ready-made', 'Custom'], rows: [
          ['Per-user fees that grow with the team', 'A larger payment at the beginning'],
          ['Paid add-ons for basic needs', 'Your time, to explain how you work'],
          ['Hard to take your data out', 'Someone must look after it'],
          ['Training staff on screens they do not need', 'Depends on the developer, if the code is not yours'],
        ] },
        { tip: 'Two questions protect you either way. Can I export all my data today? Who owns the code? Get both answers in writing.' },
      ] },
      { id: 'examples', h: 'What this looks like in practice', body: [
        'These are typical situations, not client stories.',
        { ul: [
          '**A hosiery unit:** accounts stay in Tally. A small custom tool follows each lot through knitting, dyeing, stitching and packing, because job-work rates differ for each contractor.',
          '**A coaching institute:** ready-made fee software is fine. Enquiries and callbacks need something built around how the counsellors work.',
          '**A wholesaler:** billing is bought. Dealer price lists and repeat orders by WhatsApp are custom.',
        ] },
      ] },
      { id: 'lower-risk', h: 'How to lower the risk of custom', body: [
        { ol: [
          '**Start with one department.** Never “the full ERP”.',
          '**See something working early,** with your own data in it.',
          '**Run old and new together** for a few weeks before you switch.',
          '**Keep the code and the server in your name,** so you can change developers.',
        ] },
        `Custom software with us **starts from ${inr(PRICING.software)}**. See [custom software development](/services/custom-software-development/), or read [what a custom CRM costs](/insights/custom-crm-cost-india/) for a worked example.`,
      ] },
    ],
    faqs: [
      { q: 'Is Excel bad?', a: 'No. Excel is excellent for one person working things out. It struggles when five people edit the same file, or when a wrong cell costs you an order.' },
      { q: 'What happens if the developer disappears?', a: 'If the code, server and accounts are in your name and documented, another developer can continue. If not, you may have to start again. That is why ownership belongs in the quotation.' },
      { q: 'Can custom software connect to Tally?', a: 'In most cases, yes. The connection should be small and clear: which entries move, in which direction, and who checks them.' },
    ],
    cta: 'Not sure which side you fall on?',
  },
  ...CITIES, // guides by city: lib/content/cities.ts
];

/** Words in the article, for the reading time and structured data. */
export const wordsIn = (a: Article) => {
  const flat = (b: Block): string => (typeof b === 'string' ? b : 'ul' in b ? b.ul.join(' ') : 'ol' in b ? b.ol.join(' ') : 'tip' in b ? b.tip : [b.head, ...b.rows].flat().join(' '));
  return [...a.parts.flatMap((p) => [p.h, ...p.body.map(flat)]), ...a.faqs.flatMap((f) => [f.q, f.a])].join(' ').replace(/\]\([^)]*\)/g, ' ').split(/\s+/).filter(Boolean).length;
};
