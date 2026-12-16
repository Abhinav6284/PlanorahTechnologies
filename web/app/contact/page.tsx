import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import InquiryForm from '@/components/InquiryForm';
import Crumbs from '@/components/Crumbs';
import LoopFilm from '@/components/home/LoopFilm';
import { Words } from '@/components/Blocks';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { FAQ } from '@/lib/content/home';
import { EMAIL, PHONE, PHONE_HREF, WA_DISCUSS, ADDRESS, MAP_LINK } from '@/lib/site';

const info: PageInfo = {
  path: '/contact/',
  title: 'Contact Planorah Technologies: Start a Project',
  description: 'Tell us about your business and what needs to change. Send an inquiry, message us on WhatsApp, call or email Planorah Technologies in Ludhiana, Punjab.',
};
export const metadata: Metadata = pageMeta(info);

export default function Contact() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="phead hx-top hx-contact">
        <LoopFilm src="/assets/video/dusk-loop.mp4" poster="/assets/video/dusk-poster.webp" />
        <div className="wrap">
          <Crumbs items={[{ label: 'Home', href: '/' }]} current="Contact" path={info.path} />
          <div className="close-grid">
            <div className="close-head">
              <h1><Words text="Tell us what you need." /></h1>
              <p className="lead muted">Send a few details and we will reply with questions or a written quote. You can also call or message us directly.</p>
              <ul className="contact-lines" role="list" data-zone="contact_lines">
                <li><a href={WA_DISCUSS} target="_blank" rel="noopener"><b>WhatsApp</b><span>Start a conversation</span></a></li>
                <li><a href={PHONE_HREF}><b>Phone</b><span>{PHONE}</span></a></li>
                <li><a href={`mailto:${EMAIL}`}><b>Email</b><span>{EMAIL}</span></a></li>
                <li><a href={MAP_LINK} target="_blank" rel="noopener"><b>Studio</b><span style={{ fontSize: '1rem' }}>{ADDRESS}</span></a></li>
              </ul>
            </div>
            <div className="close-form" data-zone="contact_form">
              <h2 style={{ fontSize: 'var(--t-h3)', marginBottom: 8 }}>Project inquiry</h2>
              <p>Five fields. Budget and timeline are optional.</p>
              <InquiryForm zone="contact_page" />
            </div>
          </div>
        </div>
      </section>
      <section className="section tone-grey" id="faq" aria-labelledby="faq-h">
        <div className="wrap split">
          <h2 id="faq-h" className="l">Before you write</h2>
          <div className="r"><Faq items={FAQ} /></div>
        </div>
      </section>
    </>
  );
}
