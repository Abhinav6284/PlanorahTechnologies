import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import InquiryForm from '@/components/InquiryForm';
import Crumbs from '@/components/Crumbs';
import { Words } from '@/components/Blocks';
import { pageMeta, pageGraph, type PageInfo } from '@/lib/seo';
import { FAQ } from '@/lib/content/home';
import { EMAIL, PHONE, PHONE_HREF, WA_DISCUSS, ADDRESS, MAP_LINK } from '@/lib/site';

const info: PageInfo = {
  path: '/contact/',
  title: 'Contact Planorah Technologies: Start a Project',
  description: 'Tell us about your business and what needs to change. Send an inquiry, message us on WhatsApp, call or email Planorah Technologies. We work with businesses anywhere in the world.',
};
export const metadata: Metadata = pageMeta(info);

export default function Contact() {
  return (
    <>
      <JsonLd graph={pageGraph(info)} />
      <section className="street" data-view>
        <div className="wrap">
          <div className="card">
            <Crumbs items={[{ label: 'Home', href: '/' }]} current="Contact" path={info.path} />
            <h1><Words text="Tell us what you need." /></h1>
            <ul className="contact-lines" role="list" data-zone="contact_lines">
              <li><a href={WA_DISCUSS} target="_blank" rel="noopener"><b>WhatsApp</b><span>Start a conversation</span></a></li>
              <li><a href={PHONE_HREF}><b>Phone</b><span>{PHONE}</span></a></li>
              <li><a href={`mailto:${EMAIL}`}><b>Email</b><span>{EMAIL}</span></a></li>
              <li><a href={MAP_LINK} target="_blank" rel="noopener"><b>Studio</b><span style={{ fontSize: '1rem' }}>{ADDRESS}</span></a></li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section tone-white" aria-labelledby="form-h">
        <div className="wrap split">
          <div className="l">
            <h2 id="form-h" data-rv>Or write to us here</h2>
            <p className="lead muted" style={{ marginTop: 20 }}>Five fields. Budget and timeline are optional. We reply with questions or a written quote.</p>
          </div>
          <div className="r" data-zone="contact_form"><InquiryForm zone="contact_page" /></div>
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
