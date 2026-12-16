/* The "Get a quote" popup: what each service might include. Offer only things we do (lib/content/services.ts).
   Every service in SERVICE_OPTIONS needs an entry (checked in tests/inquiry.test.mjs). */
export const NEEDS: Record<string, string[]> = {
  'Website development': ['Show our products or services', 'Take enquiries', 'Online booking', 'Edit it ourselves', 'More than one language', 'Be found on Google'],
  'E-commerce development': ['UPI and card payments', 'Stock shared with our shop', 'Dealer or bulk prices', 'Order updates for customers', 'Offers and discounts', 'Move from an existing store'],
  'CRM development': ['Leads from WhatsApp and our website', 'Follow-up reminders', 'Sales reports', 'Different access for each role', 'Import our Excel data', 'Connect to our billing software'],
  'Custom software': ['Stock and inventory', 'Orders and dispatch', 'Billing and payments', 'Production', 'Approvals', 'Live reports for the owner'],
  'Mobile app development': ['For our customers', 'For our own staff', 'Android', 'iPhone', 'Works with poor signal', 'Connect to our current software'],
  'TV app development': ['Android TV', 'Apple TV', 'LG webOS', 'We already have a phone app', 'Streaming service', 'Digital signage'],
  'AI and workflow automation': ['Read invoices and documents', 'Move data between systems', 'Send follow-ups', 'Reports made automatically', 'Approvals', 'Help us find what to automate'],
  'AI voice agents': ['Answer routine calls', 'Take bookings', 'Record new enquiries', 'Hindi or Punjabi', 'Calls after hours', 'Send details to our CRM'],
  'WhatsApp automation': ['Instant first replies', 'Order or booking updates', 'Reminders', 'Lead capture', 'Keep our current number', 'Connect to our CRM'],
  'AI agents and chatbots': ['Answer customer questions', 'Help our own staff', 'On our website', 'On WhatsApp', 'Answer from our documents', 'Take actions in our systems'],
  'Google Business Profile': ['Create a new profile', 'Help with verification', 'Fix wrong details', 'More than one branch', 'Photos and posts', 'Ask real customers for reviews'],
  'SEO and digital marketing': ['Search on Google', 'Google Maps', 'Social media posts', 'Google or Meta ads', 'Reels and videos', 'Branding'],
  'Cloud and DevOps': ['Move to the cloud', 'Backups we can trust', 'Monitoring and alerts', 'Automatic releases', 'Take over an old server', 'Monthly management'],
  'Technology consulting': ['What to build first', 'Using AI in the business', 'Replacing old software', 'First version of an idea (MVP)', 'Choosing tools or vendors', 'Ongoing technical support'],
  'Cybersecurity and data privacy': ['DPDP readiness', 'Data privacy assessment', 'Policies and consent', 'Security risk assessment', 'Check our website or app', 'AI governance'],
  'Not sure yet': ['Get more customers', 'Save staff time', 'Stop losing leads', 'See what is going on in the business', 'Replace spreadsheets or registers', 'Something else'],
};

export const TODAY = ['Starting fresh', 'Improving what we have', 'Replacing what we have', 'Not sure'];
