import Link from 'next/link';
import { ADDRESS, EMAIL, FOOTER_SERVICES, FOOTER_STUDIO, INSTAGRAM, PHONE_PRETTY, WA_DISCUSS, WA_ENQUIRY } from '@/lib/site';
import { WaIcon } from './Icons';
import LudhianaNow from './LudhianaNow';
import Credits from './Credits';

export default function Footer() {
  const col = (items: { href: string; label: string }[]) => (
    <ul>{items.map((i) => <li key={i.href}>{i.href.startsWith('/security/') ? <a href={i.href}>{i.label}</a> : <Link href={i.href}>{i.label}</Link>}</li>)}</ul>
  );
  return (
    <>
      <footer className="ft">
        <div className="ft-top">
          <div className="ft-say">
            <p className="ft-big">Have something to build? <Link href="/contact/">Send your requirement</Link></p>
            <div className="ft-places">
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={WA_DISCUSS} target="_blank" rel="noopener">WhatsApp <span>{PHONE_PRETTY}</span></a>
              <a href={INSTAGRAM} target="_blank" rel="noopener">@planorahtechnologies</a>
              <address>{ADDRESS}</address>
            </div>
          </div>
          <div className="ft-cols">
            <nav aria-label="Services"><p className="ft-h">Services</p>{col(FOOTER_SERVICES)}</nav>
            <nav aria-label="Studio"><p className="ft-h">Studio</p>{col(FOOTER_STUDIO)}</nav>
            <div><p className="ft-h">Ludhiana now</p><LudhianaNow /></div>
          </div>
        </div>
        <div className="ft-name" aria-hidden="true"><sup>+</sup></div>
        <div className="ft-legal">
          <span>© {new Date().getFullYear()} Planorah Technologies · <Link href="/privacy/">Privacy</Link> · <Link href="/terms/">Terms</Link></span>
          <a href="#main">Back to top</a>
        </div>
        <Credits />
      </footer>
      <a className="fab" href={WA_ENQUIRY} target="_blank" rel="noopener" aria-label="Chat with Planorah on WhatsApp"><WaIcon /></a>
    </>
  );
}
