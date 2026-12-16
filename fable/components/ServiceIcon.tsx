/** Product-style tiles for services: one line glyph per service, one brand colour per capability. */
const G: Record<string, string> = {
  'website-development': 'M3 6h18v12H3zM3 10h18M6 8h.01M8.5 8h.01',
  'ecommerce-development': 'M4 5h2l2 10h9l2-7H7M9 19h.01M16 19h.01',
  'crm-development': 'M8 11a3 3 0 100-6 3 3 0 000 6zM3 19c0-3 2-5 5-5s5 2 5 5M15 7h6M15 11h6M17 15h4',
  'custom-software-development': 'M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14',
  'mobile-app-development': 'M7 3h10v18H7zM11 18h2',
  'tv-app-development': 'M3 5h18v11H3zM8 20h8M10.5 8.5v4l3.5-2z',
  'ai-automation': 'M5 5h5v5H5zM14 14h5v5h-5zM10 7.5h6.5V14M7.5 10v6.5H14',
  'ai-voice-agents': 'M9 4h6v9H9zM5 11c0 4 3 6 7 6s7-2 7-6M12 17v4',
  'whatsapp-automation': 'M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5',
  'google-business-profile': 'M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z',
  'ai-agents': 'M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8zM18 15l.9 2.1L21 18l-2.1.9L18 21l-.9-2.1L15 18l2.1-.9z',
  'cloud-devops': 'M7 18a4 4 0 01-.6-7.96A6 6 0 0118 9a4.5 4.5 0 01-.5 9zM9.5 14.5l2-2 2 2',
  'digital-marketing': 'M4 19V9M10 19V5M16 19v-7M21 19H3',
  'technology-consulting': 'M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.3.3.5.7.5 1.1v.5h6V15c0-.4.2-.8.5-1.1A6 6 0 0012 3z',
};
const TONE: Record<number, string> = { 1: 'teal', 2: 'orange', 3: 'rose', 4: 'marigold', 5: 'mint', 6: 'teal', 7: 'orange', 8: 'rose' };

export default function ServiceIcon({ slug, capability }: { slug: string; capability: number }) {
  return (
    <span className={`sico sico--${TONE[capability]}`} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={G[slug]} /></svg>
    </span>
  );
}
