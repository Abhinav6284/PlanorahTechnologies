/* ══════════════════════════════════════════════════════════════
   CITY GUIDES for Punjab and North India, in the same shape as articles.ts and shown under /insights/.
   Each one is written around the trades of that place. Do not add a city by copying a page and changing the name:
   Google treats that as doorway spam. The studio is in Ludhiana only, so never imply an office or clients elsewhere.
   ══════════════════════════════════════════════════════════════ */
import { PRICING, inr } from '@/lib/site';
import type { Article } from './articles';

const DATE = '2026-12-18';
const IMG = '/assets/img/';
const SITE_FROM = inr(PRICING.website);
const SOFT_FROM = inr(PRICING.software);
const GBP_FROM = inr(PRICING.googleBusiness);
export const CITY_SECTION = 'Punjab and North India';

/** `place` is the label used in the footer. */
export const CITIES: (Article & { place: string })[] = [
  {
    place: 'Ludhiana', slug: 'website-development-ludhiana',
    title: 'Website development in Ludhiana: what factories, shops and clinics each need',
    metaTitle: 'Website Development in Ludhiana for Factories, Shops & Clinics | Planorah',
    description: 'What a website should do for a Ludhiana hosiery unit, bicycle parts maker, shop or clinic, what to build first, and what it costs.',
    summary: 'A knitwear exporter and a dental clinic should not buy the same website. What each kind of Ludhiana business should ask for.',
    keywords: 'website development Ludhiana, website designer Ludhiana, web development company Ludhiana, software company Ludhiana',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Ludhiana', services: ['website-development', 'crm-development', 'custom-software-development'],
    image: { src: IMG + 'ludhiana-skyline', alt: 'Rooftops of Ludhiana under a cloudy sky', w: 1600, h: 1096, caption: 'Ludhiana, where our studio is.' },
    parts: [
      { id: 'factories', h: 'Hosiery, bicycle and machine parts makers', body: [
        'Ludhiana sells to people who may never visit it. A buyer in another state, or another country, finds three suppliers online and writes to the one that looks ready to supply. Your website has to answer their questions before they ask.',
        { ul: [
          '**A product list with real details:** sizes, materials, GSM or grade, and minimum order.',
          '**Photos of the machines and the floor,** taken this year. They prove you make the goods yourself.',
          '**Certificates and export details** on one page, easy to forward.',
          '**A short enquiry form** that asks for product, quantity and country, and goes to a person who will reply the same day.',
        ] },
      ] },
      { id: 'shops', h: 'Shops and showrooms', body: [
        'For a shop in Chaura Bazaar or on Ferozepur Road, the first job is Google Maps, not the website. People search nearby, look at photos and reviews, then call. Set up [your Google Business Profile](/insights/google-maps-business-profile-punjab/) first, then build a small website behind it with your range, timings and WhatsApp.',
        'An online store makes sense when customers outside the city already ask you to courier goods. Start with your best 30 to 50 products, not the whole stockroom.',
      ] },
      { id: 'clinics', h: 'Clinics, coaching centres and professionals', body: [
        'Here the customer is choosing a person. Put names, qualifications, timings and fees policy where they can be seen without scrolling far. Add a way to book or ask on WhatsApp, and one page for each treatment or course, because that is how people search.',
      ] },
      { id: 'inside', h: 'When the website is not the real problem', body: [
        'Many Ludhiana units get enough enquiries and lose them inside. Orders sit in three registers, the sales team keeps leads on personal phones, and nobody knows what is ready for dispatch. In that case a [CRM](/services/crm-development/) or [order software](/services/custom-software-development/) will earn more than a new website.',
        { tip: 'Count last month’s enquiries and how many got a reply the same day. If you cannot count them, start there.' },
      ] },
      { id: 'cost', h: 'What it costs', body: [
        { head: ['What you need', 'Starts from'], rows: [
          ['Business website or online store', SITE_FROM],
          ['CRM, order software or an app', SOFT_FROM],
          ['Google Business Profile setup', GBP_FROM],
        ] },
        'We are in Ludhiana, so we can visit the unit or shop before quoting. The final price depends on the work and is fixed in writing before we start. More detail is in [website costs in Ludhiana and Punjab](/insights/website-cost-ludhiana-punjab/).',
      ] },
    ],
    faqs: [
      { q: 'Can you come to our factory or office in Ludhiana?', a: 'Yes. Our studio is in Ludhiana. For software projects especially, seeing how an order moves through the floor saves time later.' },
      { q: 'Can the website be in Punjabi or Hindi?', a: 'Yes. For local customers we usually suggest English with Punjabi or Hindi on the main pages. For export buyers, English is enough.' },
      { q: 'How do I compare you with other companies here?', a: 'Ask everyone the same nine questions. We have listed them in our guide on choosing a website company in Ludhiana, and they are fair to ask us too.' },
    ],
    cta: 'Have a business in Ludhiana?',
  },
  {
    place: 'Amritsar', slug: 'website-development-amritsar',
    title: 'Website development in Amritsar: hotels, food, textiles and exporters',
    metaTitle: 'Website Development in Amritsar for Hotels, Food & Exporters | Planorah',
    description: 'What a website should do for an Amritsar hotel, restaurant, textile shop or rice exporter: direct bookings, courier orders and buyer enquiries.',
    summary: 'Amritsar has a customer most cities do not: the visitor who plans the trip on a phone weeks before arriving. How to be found by them.',
    keywords: 'website development Amritsar, website designer Amritsar, hotel website Amritsar, ecommerce website Amritsar',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Amritsar', services: ['website-development', 'ecommerce-development', 'google-business-profile'],
    image: { src: IMG + 'city-amritsar', alt: 'The Golden Temple in Amritsar seen across the water', w: 1600, h: 1067, caption: 'The Golden Temple, Amritsar.' },
    parts: [
      { id: 'visitor', h: 'Your customer may still be at home', body: [
        'People come to Amritsar from across India and abroad, and they decide a lot before they travel: where to stay, where to eat, what to buy. They do it on a phone, often in English, sometimes from another time zone. A business that answers clearly at that moment wins before the visitor has even packed.',
      ] },
      { id: 'hotels', h: 'Hotels and guest houses', body: [
        'Booking sites bring guests, and they take a commission on each one. Your own website will not replace them, but it can win the guest who saw you there and then searched your name.',
        { ul: [
          '**Distance to the Golden Temple in minutes on foot,** in the first line. It is the first thing guests check.',
          '**Real room photos** with the actual price range, not one photo for every room.',
          '**Parking, lift and early check-in.** Families and older travellers ask about these on every call.',
          '**A direct booking or WhatsApp button** that stays on the screen.',
        ] },
        'See our guide on [stores and marketplaces](/insights/own-online-store-or-marketplace/): the same thinking about commission applies to rooms.',
      ] },
      { id: 'food-and-textiles', h: 'Papad, warian, shawls and phulkari', body: [
        'A visitor buys once at your counter. With an online store, they can order again from home. That repeat order is the real reason for an Amritsar shop to sell online.',
        { ol: [
          'Print a small card or QR code for every bag, leading to your store.',
          'List the things people already ask you to courier.',
          'Show the courier charge and delivery days before checkout.',
          'Say how long food items keep, and show the licence numbers you must display.',
        ] },
      ] },
      { id: 'exporters', h: 'Rice and textile exporters', body: [
        'Overseas buyers look for proof. Give them a page for each grade or fabric, packing sizes, certificates as downloads, and a contact with a name. Leave out the stock photos of handshakes.',
      ] },
      { id: 'cost', h: 'Cost and how we work with Amritsar', body: [
        `Websites and online stores start from **${SITE_FROM}** and a Google Business Profile from **${GBP_FROM}**. Our studio is in Ludhiana. Most of the work happens on calls and WhatsApp, and we can meet in Amritsar when a project needs it.`,
        { tip: 'Before paying for a website, search your own business name with the word Amritsar. Fix wrong timings, phone numbers and the map pin first. It is free.' },
      ] },
    ],
    faqs: [
      { q: 'Do you have an office in Amritsar?', a: 'No. Our studio is in Ludhiana. We work remotely and meet in person in Amritsar when it helps the project.' },
      { q: 'Can my hotel website take payments?', a: 'Yes, through a payment gateway opened in your hotel’s name. You can also start with enquiries on WhatsApp and add payments later.' },
      { q: 'Can a shop sell to customers abroad?', a: 'Yes, but check three things first: whether your gateway accepts foreign cards, what the courier charges by weight, and whether the product is allowed in that country. Food often has rules.' },
    ],
    cta: 'Run a hotel, shop or export business in Amritsar?',
  },
  {
    place: 'Jalandhar', slug: 'website-development-jalandhar',
    title: 'Website development in Jalandhar: sports goods, tools and study-abroad centres',
    metaTitle: 'Website Development in Jalandhar: Sports Goods, Tools & Education | Planorah',
    description: 'Website and software advice for Jalandhar sports goods makers, hand tool exporters, hospitals and study-abroad centres, with starting prices.',
    summary: 'Two very different Jalandhar businesses, the maker who exports and the centre that advises students, and what each needs online.',
    keywords: 'website development Jalandhar, website designer Jalandhar, software company Jalandhar, sports goods website',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Jalandhar', services: ['website-development', 'ecommerce-development', 'crm-development'],
    image: { src: IMG + 'city-jalandhar', alt: 'A train beside the yellow Jalandhar City station sign in Punjabi, Hindi and English', w: 1600, h: 1067, caption: 'Jalandhar City station.' },
    parts: [
      { id: 'sports', h: 'Sports goods: sell to clubs and to players', body: [
        'A Jalandhar maker of bats, balls or protective gear usually has two customers, and they need different pages.',
        { head: ['', 'Clubs, schools and dealers', 'Single players'], rows: [
          ['What they want', 'Price for a quantity, own logo, delivery date', 'The right size, reviews, quick delivery'],
          ['What the page needs', 'Catalogue, minimum order, a quote form', 'Size guide, clear photos, cart and payment'],
          ['How it ends', 'A call or an email', 'A payment online'],
        ] },
        'Trying to serve both with one product page confuses both. One website can hold the two paths if they split early.',
      ] },
      { id: 'tools', h: 'Hand tools, valves and fittings', body: [
        'Buyers search by product name, size and standard, such as a pipe wrench with a length or a valve with a pressure rating. Write the pages in those words. A table of sizes that people can read on the page does more for Google than a PDF catalogue alone, so offer both.',
      ] },
      { id: 'education', h: 'IELTS and study-abroad centres', body: [
        'The trouble here is rarely too few enquiries. It is follow-up. A student asks five centres in one evening and joins the one that answers well and calls back.',
        { ul: [
          '**One page per country and per course,** with dates you keep up to date.',
          '**Every enquiry in one list,** whether it came from Instagram, the phone or a walk-in.',
          '**A reminder for each counsellor** so that no student waits three days.',
          '**No promises about visas.** Nobody can guarantee one, and careful parents notice.',
        ] },
        `This is a job for a simple [CRM](/services/crm-development/), which starts from ${SOFT_FROM}. Read [what a custom CRM costs](/insights/custom-crm-cost-india/) before you decide.`,
      ] },
      { id: 'family-abroad', h: 'Customers whose family lives abroad', body: [
        'Many families around Jalandhar have someone in Canada, the UK or elsewhere. Property dealers, hospitals, jewellers and event venues often deal with a decision maker overseas. Show your number with the +91 code, reply on WhatsApp, and state your hours in Indian time.',
      ] },
      { id: 'cost', h: 'Cost and meetings', body: [
        `A website or online store starts from **${SITE_FROM}**; apps and business software from **${SOFT_FROM}**. We are based in Ludhiana and can meet in Jalandhar when a project needs it.`,
      ] },
    ],
    faqs: [
      { q: 'Should a sports goods maker sell on Amazon or on its own site?', a: 'Many do both. Marketplaces bring strangers; your own site keeps the customer and the margin. Start where your orders already come from.' },
      { q: 'Can you connect enquiries from Facebook and Instagram to a CRM?', a: 'Yes. Lead forms can be sent into the CRM so that a counsellor or salesperson gets the name straight away.' },
      { q: 'Do you have an office in Jalandhar?', a: 'No, our studio is in Ludhiana. We can come to Jalandhar for meetings when the project needs it.' },
    ],
    cta: 'Have a business in Jalandhar?',
  },
  {
    place: 'Patiala', slug: 'website-development-patiala',
    title: 'Website development in Patiala: institutes, juttis and farm machinery',
    metaTitle: 'Website Development in Patiala, Rajpura and Nabha | Planorah',
    description: 'What Patiala institutes, jutti and phulkari sellers, and Nabha and Rajpura manufacturers should put on a website, with starting prices.',
    summary: 'A university city with a famous shoe and machinery makers next door. What works online for each, and what to leave out.',
    keywords: 'website development Patiala, website designer Patiala, school website Patiala, website company Rajpura Nabha',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Patiala', services: ['website-development', 'ecommerce-development', 'custom-software-development'],
    image: { src: IMG + 'city-patiala', alt: 'The carved gateway of Qila Mubarak in Patiala', w: 1600, h: 1067, caption: 'The gateway of Qila Mubarak, Patiala.' },
    parts: [
      { id: 'institutes', h: 'Schools, colleges and coaching', body: [
        'Patiala is full of students, and admissions follow a calendar. A website that is updated in June for an April decision is too late. Plan backwards from the month parents start looking.',
        { ol: [
          '**Three months before:** fees, dates and eligibility for the new session are online.',
          '**Two months before:** the enquiry form works and one person owns the replies.',
          '**During admissions:** a notice on the home page says what is still open.',
          '**After:** results, events and photos go up, so the site looks alive next year.',
        ] },
        'Let the office update notices without calling a developer. Ask for this in the quotation. If fees and attendance are still on paper, see our page for [educational institutions](/industries/education/).',
      ] },
      { id: 'juttis', h: 'Juttis, phulkari and parandas', body: [
        'These sell well in photos and come back because of size. Fix the size problem and an online store becomes much easier.',
        { ul: [
          'Give the foot length in centimetres beside each size.',
          'Say whether the leather stretches and how the pair should fit on day one.',
          'Show the sole and the inside, not only the embroidery.',
          'Write the exchange rule in two lines, above the payment button.',
        ] },
      ] },
      { id: 'machinery', h: 'Farm machinery and factories in Nabha and Rajpura', body: [
        'A farmer or dealer comparing machines wants the working width, the horsepower needed, the price range and the nearest service point. Put a short video of the machine working in a field on each product page. Spare parts deserve their own page, because people search for them by part name long after the sale.',
      ] },
      { id: 'first', h: 'What to build first', body: [
        { head: ['Business', 'Build first', 'Add later'], rows: [
          ['School or institute', 'Admissions page and enquiry form', 'Fee and attendance software'],
          ['Jutti or phulkari shop', 'Small online store with a size guide', 'Designs made to order'],
          ['Machinery maker', 'Product pages with video', 'Dealer login and spare parts orders'],
          ['Clinic or professional', 'Google profile and a five-page site', 'Online booking'],
        ] },
        `Websites start from **${SITE_FROM}** and software from **${SOFT_FROM}**. Our studio is in Ludhiana; with Patiala we mostly work by call, screen sharing and WhatsApp.`,
      ] },
    ],
    faqs: [
      { q: 'Can our staff update the website?', a: 'Yes. Notices, dates, photos and products can be edited from a simple login, and we show your staff how.' },
      { q: 'Can parents pay fees online?', a: 'Yes, through a payment gateway in the institute’s name. Check the gateway’s charges first and decide who bears them.' },
      { q: 'Do you work with businesses in Rajpura, Nabha and Samana?', a: 'Yes. The work is done remotely, so the town makes no difference to the price.' },
    ],
    cta: 'Planning a website in Patiala?',
  },
  {
    place: 'Chandigarh and Mohali', slug: 'website-development-chandigarh-mohali',
    title: 'Website development in Chandigarh and Mohali: standing out in a crowded city',
    metaTitle: 'Website Development in Chandigarh, Mohali & Panchkula | Planorah',
    description: 'How clinics, property dealers, startups and agencies in Chandigarh, Mohali, Panchkula and Zirakpur can stand out online, with starting prices.',
    summary: 'In the Tricity your customer has ten open tabs. What makes them stay on yours, for clinics, property businesses and startups.',
    keywords: 'website development Chandigarh, website development Mohali, web design company Chandigarh, app development Mohali, Panchkula, Zirakpur',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Chandigarh and Mohali', services: ['website-development', 'mobile-app-development', 'digital-marketing'],
    image: { src: IMG + 'city-chandigarh', alt: 'Boats tied up on Sukhna Lake in Chandigarh in the evening', w: 1600, h: 1067, caption: 'Sukhna Lake, Chandigarh.' },
    parts: [
      { id: 'compare', h: 'Everyone is being compared', body: [
        'Chandigarh, Mohali, Panchkula and Zirakpur work as one market. Customers travel between them easily, so a clinic in Sector 35 competes with one in Phase 7. Being online is not an advantage here, because everyone is. Being clear and quick is.',
        'Open your website on a phone beside two competitors. Ask someone outside the business which one they would call, and why. That answer is your brief.',
      ] },
      { id: 'clinics', h: 'Clinics and hospitals', body: [
        { ul: [
          '**One page per treatment,** saying who it is for, how long it takes and what happens after.',
          '**Doctors with names and qualifications,** and the days they sit.',
          '**No before-and-after claims you cannot support,** and no patient photos without written consent.',
          '**Booking that respects privacy.** Ask for a name, number and time, not a medical history.',
        ] },
      ] },
      { id: 'property', h: 'Property and construction', body: [
        'Buyers are tired of old listings. Show only what is available, put the date on it, and remove it when it sells. Display the RERA number where the project needs one. A map, the real floor plan and the price range bring fewer calls and better ones.',
      ] },
      { id: 'startups', h: 'Startups and IT firms', body: [
        'You may be able to build it yourselves, and still should not spend your developers’ month on it. For a first product, agree on the one thing a user must be able to do and build only that. We describe the choice in [website or mobile app](/insights/website-or-mobile-app/) and [what an app costs](/insights/mobile-app-cost-india/).',
        { tip: 'If you collect personal data from users in India, plan for the DPDP Act from the first version. Our security team explains it at [Planorah Security](https://www.planorahtechnologies.com/security/).' },
      ] },
      { id: 'search', h: 'Getting found when the first page is full', body: [
        'Broad searches such as “dentist Chandigarh” are hard for a new site. Narrow ones are open: the treatment plus the sector, the property type plus the road, the service plus the problem. Write a useful page for each of those that you truly offer. For fast results while those pages grow, a small Google Ads budget on the same narrow words can help. See [SEO or Google Ads](/insights/seo-or-google-ads-local-business/).',
      ] },
      { id: 'cost', h: 'What it costs', body: [
        `Websites start from **${SITE_FROM}**, and apps, CRM and custom software from **${SOFT_FROM}**. We are in Ludhiana, not in the Tricity, and run these projects on video calls with a written plan and regular demos.`,
      ] },
    ],
    faqs: [
      { q: 'Why hire a Ludhiana studio for a Chandigarh business?', a: 'Only if the work and the terms suit you. Compare the written scope, the fixed price and who owns the code. The distance matters less, because most of the work is done on calls either way.' },
      { q: 'Can you improve our present website instead of starting again?', a: 'Often, yes. We look at speed, pages and enquiries first. If the base is sound we say so and fix only what is weak.' },
      { q: 'Can you promise the first page of Google?', a: 'No, and nobody honestly can. We can promise the work: clear pages, a fast site and correct setup in Search Console.' },
    ],
    cta: 'Competing in the Tricity?',
  },
  {
    place: 'Bathinda', slug: 'website-development-bathinda',
    title: 'Website development in Bathinda: farm dealers, hospitals and coaching',
    metaTitle: 'Website Development in Bathinda and the Malwa Region | Planorah',
    description: 'Simple, phone-first websites and WhatsApp tools for Bathinda farm suppliers, hospitals and coaching centres, also useful in Mansa, Moga and Barnala.',
    summary: 'In the cotton belt the customer may be standing in a field with one hand on the phone. Websites and WhatsApp that suit them.',
    keywords: 'website development Bathinda, website designer Bathinda, software company Bathinda, Mansa, Moga, Barnala website',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Bathinda', services: ['website-development', 'whatsapp-automation', 'google-business-profile'],
    image: { src: IMG + 'city-bathinda', alt: 'The brick walls and gate of Bathinda fort behind a garden', w: 1600, h: 1067, caption: 'Qila Mubarak, the fort in Bathinda.' },
    parts: [
      { id: 'phone', h: 'Build for the phone, in Punjabi too', body: [
        'A Bathinda business serves the city and the villages around it. Many customers will see you only on a phone, often in bright sun and with a weak signal. Large text, few images, a call button and Punjabi on the main pages matter more than any animation.',
        { tip: 'Stand outside your shop with mobile data on and open your website. If it takes longer than making a phone call, customers will make the call, or go elsewhere.' },
      ] },
      { id: 'farm', h: 'Seed, pesticide and tractor dealers', body: [
        'Your busy weeks are fixed by the crop. Use them.',
        { ul: [
          '**Before sowing:** a page or WhatsApp message with what is in stock.',
          '**During the season:** quick answers to the same ten questions about dose, timing and price.',
          '**After harvest:** reminders for dues and service, sent politely and only to people who agreed.',
        ] },
        'The free WhatsApp Business app covers a small shop. A dealer with several branches may need the paid API. Our guide on [WhatsApp app or API](/insights/whatsapp-business-app-or-api/) shows where the line is.',
      ] },
      { id: 'health', h: 'Hospitals, labs and pharmacies', body: [
        'Patients come to Bathinda from Mansa, Muktsar, Barnala and across the Haryana and Rajasthan borders. They need to know before leaving home whether the doctor is in today. A page with today’s OPD list, kept correct by the front desk, is worth more than a long history of the hospital.',
        'Add the bus stand or a known landmark to your directions. Most visitors do not know the road names.',
      ] },
      { id: 'coaching', h: 'Coaching and IELTS centres', body: [
        'Put batch timings, fees and a free demo class on one page. Students share links, so make that page look right when it is sent on WhatsApp: a clear title, a picture and the right phone number.',
      ] },
      { id: 'budget', h: 'A sensible order for a small budget', body: [
        { ol: [
          `**Google Business Profile** (from ${GBP_FROM} if we set it up, free if you do it yourself with [our guide](/insights/google-maps-business-profile-punjab/)).`,
          `**A small website** of four or five pages, from ${SITE_FROM}.`,
          '**WhatsApp replies** for the questions you answer every day.',
          `**Billing, stock or dues software** from ${SOFT_FROM}, only when the registers cannot keep up.`,
        ] },
        'We work from Ludhiana by phone and WhatsApp, in Punjabi, Hindi or English.',
      ] },
    ],
    faqs: [
      { q: 'Can the whole website be in Punjabi?', a: 'Yes. We can build it in Gurmukhi, in English, or with a button to switch.' },
      { q: 'Do I need a website if I am on Facebook?', a: 'Facebook is good for keeping in touch. A website helps when someone searches Google for what you sell. Keep both, and link them.' },
      { q: 'Do you work with Mansa, Moga, Barnala and Muktsar?', a: 'Yes. The work is remote, so the price does not change with the town.' },
    ],
    cta: 'Run a business in Bathinda or nearby?',
  },
  {
    place: 'Haryana', slug: 'website-development-haryana',
    title: 'Website development in Haryana: Panipat, Karnal, Ambala and Yamunanagar',
    metaTitle: 'Website Development in Haryana: Panipat, Karnal, Ambala | Planorah',
    description: 'Websites and software for Haryana’s trade towns: Panipat home textiles, Karnal rice, Ambala instruments and Yamunanagar plywood.',
    summary: 'Each town on the highway is known for one trade. What buyers of that trade look for online, town by town.',
    keywords: 'website development Haryana, website designer Panipat, website company Karnal, web development Ambala, Yamunanagar, Kurukshetra',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Haryana', services: ['website-development', 'custom-software-development', 'ecommerce-development'],
    image: { src: IMG + 'city-haryana', alt: 'The Brahma Sarovar water tank in Kurukshetra with a temple at its edge', w: 1600, h: 1067, caption: 'Brahma Sarovar, Kurukshetra.' },
    parts: [
      { id: 'panipat', h: 'Panipat: home textiles', body: [
        'Blankets, rugs, bath mats and furnishings go from Panipat to shops all over the world. Wholesale buyers choose by photo first and by specification second.',
        { ul: [
          'Shoot every design the same way, so a buyer can compare a whole collection.',
          'Give GSM, size, backing, wash care and pieces per carton.',
          'Offer a private catalogue link for serious buyers, so that new designs are not open to everyone.',
        ] },
      ] },
      { id: 'karnal', h: 'Karnal and Kurukshetra: rice and farming', body: [
        'A rice mill’s website is read by brokers, exporters and packaged-food brands. They want varieties, grain length, packing, capacity and test reports. If you also sell your own brand to homes, give it a separate, warmer page with recipes and a buy button.',
      ] },
      { id: 'ambala', h: 'Ambala: scientific instruments', body: [
        'Ambala supplies laboratories, schools and hospitals. Much of this is bought by tender or from a list, so the website should work like a good catalogue: item codes, clear names, a photo, and a way to pick twenty items and ask for one quotation.',
        'That last feature, a quote basket, is worth asking for. It replaces a long email and cuts mistakes.',
      ] },
      { id: 'yamunanagar', h: 'Yamunanagar: plywood and boards', body: [
        'Dealers and architects check grade, thickness, the ISI mark and stock. A simple dealer login that shows price list and stock saves both sides many calls a day.',
      ] },
      { id: 'software', h: 'Behind the website: orders and stock', body: [
        'In all four towns the same thing happens as a business grows: orders arrive by phone, WhatsApp, email and agents, and nobody sees the whole list. Before buying software, read [ready-made or custom software](/insights/ready-made-or-custom-software/). If a ready-made package fits, take it. If your process is unusual, build only the part that is.',
        { head: ['What you need', 'Starts from'], rows: [
          ['Catalogue website or online store', SITE_FROM],
          ['Dealer login, quote basket, order or stock software', SOFT_FROM],
        ] },
        'Our studio is in Ludhiana, up the same highway. Projects run mainly on calls and screen sharing.',
      ] },
    ],
    faqs: [
      { q: 'Can you put hundreds of products on the site?', a: 'Yes. If you have them in Excel with photos named by item code, they can be loaded together. Preparing that sheet is usually the longest part.' },
      { q: 'Can dealers see different prices?', a: 'Yes, with a login. Each dealer sees the list you set. This is software work, so it is quoted separately from a simple website.' },
      { q: 'Which other towns do you work with?', a: 'Any of them, including Hisar, Rohtak, Sirsa and Sonipat. The work is remote and the starting price is the same.' },
    ],
    cta: 'Manufacture or trade in Haryana?',
  },
  {
    place: 'Delhi NCR', slug: 'website-development-delhi-ncr',
    title: 'Website development in Delhi NCR: for wholesalers, brands and service firms',
    metaTitle: 'Website Development in Delhi NCR, Noida & Gurugram | Planorah',
    description: 'How Delhi wholesalers, Noida and Gurugram firms and new brands should plan a website: what to pay for, what to skip, and how to work remotely.',
    summary: 'Quotations in Delhi NCR for the same website can differ ten times over. How to tell what you are paying for.',
    keywords: 'website development Delhi, website development Noida, website company Gurugram, ecommerce website Delhi NCR',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Delhi NCR', services: ['ecommerce-development', 'website-development', 'custom-software-development'],
    image: { src: IMG + 'city-delhi', alt: 'Traders and sacks of dry fruit in the Khari Baoli wholesale market in Old Delhi', w: 1600, h: 1067, caption: 'Khari Baoli, a wholesale market in Old Delhi.' },
    parts: [
      { id: 'quotes', h: 'Why the quotations differ so much', body: [
        'Ask ten companies in Delhi NCR and you will hear ten very different prices. They are usually pricing different things under the same word.',
        { head: ['You are paying for', 'Worth it when'], rows: [
          ['A template with your logo', 'You need a simple page this week'],
          ['Design and words made for you', 'Customers compare you with others before calling'],
          ['Online store with stock and courier links', 'You already ship orders'],
          ['Software with logins', 'Dealers, staff or branches must use it daily'],
          ['A large agency’s account team', 'Many departments must approve the work'],
        ] },
        'Decide which row you are in before you ask for a price. Then every quotation can be compared.',
      ] },
      { id: 'wholesale', h: 'Wholesalers in the old markets', body: [
        'A shop in Chandni Chowk, Karol Bagh or Gandhi Nagar may supply retailers in fifty towns. Those retailers now want to see new stock without taking a train. Give them a login with photos, the set or lot size, and the wholesale rate. Keep that rate hidden from everyone else.',
        'You can begin with a WhatsApp catalogue and move to a [proper store](/services/ecommerce-development/) when sending photos one by one takes up the day.',
      ] },
      { id: 'brands', h: 'New brands selling online', body: [
        { ol: [
          'Sell ten pieces by hand first, and write down every question buyers ask.',
          'Put those answers on the product page.',
          'Launch with few products, prepaid and cash on delivery both tested.',
          'Spend on ads only after the page sells to visitors who come on their own.',
        ] },
      ] },
      { id: 'services', h: 'Consultants, CAs, lawyers and service firms', body: [
        'People check you after someone recommends you. The site must confirm the recommendation: who you are, what you handle, where you sit and how to reach you. Some professions have rules about advertising, so check your own council’s rules before publishing claims or client names.',
      ] },
      { id: 'remote', h: 'Working with a studio outside Delhi', body: [
        `We are in Ludhiana and have no office in NCR. You get a fixed price in writing, work you can open and test as it grows, and the code and accounts in your name. Websites and stores start from **${SITE_FROM}**, software and apps from **${SOFT_FROM}**. If you want a team that can sit in your office every week, a local company will suit you better.`,
      ] },
    ],
    faqs: [
      { q: 'Is it risky to hire a company in another city?', a: 'The risk is the same as with a local one: an unclear scope and accounts in someone else’s name. Settle both in writing and pay by stages.' },
      { q: 'Can the store show wholesale and retail prices?', a: 'Yes. Retail visitors see one price, and approved dealers see theirs after logging in.' },
      { q: 'Can you work with our Delhi marketing agency?', a: 'Yes. We can build the site and give them the access they need for ads and tracking, while the accounts stay in your name.' },
    ],
    cta: 'Comparing quotations in Delhi NCR?',
  },
  {
    place: 'Himachal Pradesh', slug: 'website-development-himachal',
    title: 'Website development in Himachal: hotels, homestays and Baddi manufacturers',
    metaTitle: 'Website Development in Himachal: Shimla, Manali & Baddi | Planorah',
    description: 'Websites for Himachal hotels, homestays, tour operators and Baddi manufacturers: direct bookings, honest travel details and seasonal pages.',
    summary: 'Guests in the hills worry about roads, snow and parking. The place that answers those first gets the booking.',
    keywords: 'website development Himachal, hotel website Shimla, website designer Manali, homestay website, website company Baddi Solan',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Himachal', services: ['website-development', 'google-business-profile', 'whatsapp-automation'],
    image: { src: IMG + 'city-himachal', alt: 'The stone Town Hall in Shimla under a blue sky', w: 1600, h: 1067, caption: 'The Town Hall, Shimla.' },
    parts: [
      { id: 'questions', h: 'Answer the five questions every guest has', body: [
        { ol: [
          '**Can my car reach the door?** If the last 300 metres are on foot, say so. A surprised guest writes a bad review.',
          '**Where do I park?**',
          '**Is there heating and hot water,** and is it included in the price?',
          '**Will I see snow?** Nobody can promise it. Say which months are usual and show photos with dates.',
          '**What if the road is closed?** Put your cancellation rule in plain words.',
        ] },
        'These five answers on one page will save you the same phone call twenty times a day in season.',
      ] },
      { id: 'season', h: 'Plan the site around the season', body: [
        'A hotel in Shimla, Manali or Dharamshala does not sell the same thing in May, August and January. Change the home page photo and offer with the season. Get the summer page ready by March, because families plan around school holidays.',
        { tip: 'Keep a list of past guests who agreed to hear from you. One message before the season usually costs less than an advertisement.' },
      ] },
      { id: 'homestays', h: 'Homestays: start small', body: [
        `A homestay with four rooms does not need a booking engine. A [Google Business Profile](/services/google-business-profile/), a one-page website with real photos and a WhatsApp button are enough to begin. Choose somebody in the family to answer within the hour. Websites start from **${SITE_FROM}**.`,
      ] },
      { id: 'operators', h: 'Tour and taxi operators', body: [
        'Write one page for each route, with the hours it really takes, the stops, what the fare includes and the kind of car. People search for routes, not for company names. Show your registration and a working phone number, since travellers are careful about paying an advance to a stranger.',
      ] },
      { id: 'baddi', h: 'Baddi, Barotiwala and Nalagarh: manufacturers', body: [
        'Pharma and packaging units here are judged on paperwork. A buyer wants to see the licences and certificates you hold, the dosage forms or products you make, capacity, and a technical contact. Keep it factual and current. An expired certificate on the website does harm.',
        `Inside the plant, batch records and dispatch are common reasons to ask for [custom software](/services/custom-software-development/), from ${SOFT_FROM}.`,
      ] },
    ],
    faqs: [
      { q: 'Will the website work where the signal is weak?', a: 'It can be built light, with compressed photos and little code, so it opens on a slow connection. Ask any developer to show you this on mobile data.' },
      { q: 'Can I take an advance online?', a: 'Yes, through a payment gateway in your business name. Show the refund rule before the guest pays.' },
      { q: 'Do you travel to Himachal?', a: 'We work remotely from Ludhiana. You send photos and details, and we review the pages together on a call.' },
    ],
    cta: 'Run a hotel, homestay or factory in Himachal?',
  },
  {
    place: 'Jammu', slug: 'website-development-jammu',
    title: 'Website development in Jammu: pilgrims, dry fruit and local services',
    metaTitle: 'Website Development in Jammu and Katra | Planorah',
    description: 'Websites for Jammu and Katra hotels, travel operators, dry fruit and handicraft sellers, with advice on trust, courier orders and cost.',
    summary: 'From Katra hotels to walnut and saffron sellers: how Jammu businesses can win the trust of a buyer who has never met them.',
    keywords: 'website development Jammu, website designer Jammu, hotel website Katra, dry fruit online store, website company Jammu',
    date: DATE, section: CITY_SECTION, crumb: 'Websites in Jammu', services: ['website-development', 'ecommerce-development', 'google-business-profile'],
    image: { src: IMG + 'city-jammu', alt: 'Jammu from the air, with bridges over the Tawi river', w: 1600, h: 1067, caption: 'Jammu and the Tawi river from the air.' },
    parts: [
      { id: 'katra', h: 'Katra: hotels for pilgrims', body: [
        'A family going to Vaishno Devi arrives at odd hours, tired, often with grandparents. Their questions are not about luxury.',
        { ul: [
          'How far is it from the railway station and from the start of the walk?',
          'Can we check in late at night, or leave our bags after checking out?',
          'Is the food vegetarian, and how early is breakfast?',
          'Is there a lift, or a room on the ground floor?',
        ] },
        'Answer these on the home page with a call button beside them. For official yatra registration, send people to the shrine board’s own website and never make yours look like it.',
      ] },
      { id: 'dry-fruit', h: 'Walnuts, almonds, saffron and rajma', body: [
        'Buyers in other states want these from the source, and they are afraid of fakes. Trust is the product.',
        { ol: [
          '**Say where each item comes from** and the year of the crop.',
          '**Show the test report or the GI tag** if you have one. Do not mention one if you do not.',
          '**Offer a small pack** so that a new customer can try it.',
          '**Display your FSSAI number** and a real address.',
          '**Tell the customer the delivery days honestly,** including winter delays.',
        ] },
        'Our guide to [your own store or a marketplace](/insights/own-online-store-or-marketplace/) compares the costs.',
      ] },
      { id: 'crafts', h: 'Shawls and handicrafts', body: [
        'A handmade shawl and a machine-made one look alike in a small photo. Show the weave close up, name the material correctly, and explain the price. Buyers pay for handwork when they can see it.',
      ] },
      { id: 'local', h: 'Clinics, schools and contractors in the city', body: [
        'For local services, Google Maps comes first. Correct the pin, timings and phone number, add ten real photos and answer every review. Then add a small website that shows your work. If the site is up but does not appear in search, run our [ten-minute check](/insights/website-not-showing-on-google/).',
      ] },
      { id: 'cost', h: 'Cost and working together', body: [
        `Websites and online stores start from **${SITE_FROM}**, a Google Business Profile from **${GBP_FROM}**, and software or apps from **${SOFT_FROM}**. We work from Ludhiana by phone, WhatsApp and video call, in Hindi, Punjabi or English.`,
      ] },
    ],
    faqs: [
      { q: 'Can an online store deliver all over India from Jammu?', a: 'Usually, yes. Check two couriers for your pin code, their charge by weight, and how they handle delays when the highway is closed.' },
      { q: 'Can you write the product descriptions?', a: 'Yes, from the facts you give us. We do not write claims about purity, health or origin that you cannot prove.' },
      { q: 'Do you have an office in Jammu?', a: 'No. Our studio is in Ludhiana, and projects in Jammu are done remotely.' },
    ],
    cta: 'Sell or host in Jammu?',
  },
];
