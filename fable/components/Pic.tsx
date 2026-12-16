/* Pictures with explicit dimensions, AVIF/WebP sources and lazy loading by default. */
import type { Shot } from '@/lib/content/products';

type Base = { alt: string; className?: string; sizes?: string };

/** A real screenshot of one of our products: AVIF + WebP at fixed widths. */
export function Screen({ shot, sizes, className, priority }: { shot: Shot; sizes: string; className?: string; priority?: boolean }) {
  const set = (ext: string) => shot.widths.map((x) => `${shot.src}-${x}.${ext} ${x}w`).join(', ');
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img src={`${shot.src}-${shot.widths[shot.widths.length - 1]}.webp`} srcSet={set('webp')} sizes={sizes}
        width={shot.w} height={shot.h} alt={shot.alt} loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : undefined} />
    </picture>
  );
}

/** Photographs carried over from the previous site: 480/800/1200 WebP plus the original JPEG. */
export function Photo({ src, w, h, alt, className, sizes = '(max-width: 900px) 100vw, 50vw' }: Base & { src: string; w: number; h: number }) {
  return (
    <img className={className} src={`${src}.jpg`} width={w} height={h} alt={alt} loading="lazy" decoding="async" sizes={sizes}
      srcSet={`${src}-480.webp 480w, ${src}-800.webp 800w, ${src}-1200.webp 1200w, ${src}.jpg ${w}w`} />
  );
}

/** Generated photographs of a desk, a factory office and a bakery, with real screens of our own products on the devices (HIGGSFIELD_ASSETS.md). */
export type SceneName = 'office' | 'factory' | 'bakery';
export const SCENES: Record<SceneName, { alt: string; caption: string }> = {
  office: { alt: 'A laptop on a desk showing the Planorah Security website', caption: 'On screen: Planorah Security, our own website. Illustrative setting.' },
  factory: { alt: 'A monitor in a factory office showing the Planorah Attendance dashboard', caption: 'On screen: Planorah Attendance, our own product, with sample data. Illustrative setting.' },
  bakery: { alt: 'A phone in a bakery showing the Review QR review page', caption: 'On screen: Review QR, our own app, with sample data. Illustrative setting.' },
};
export function Scene({ name, sizes, priority }: { name: SceneName; sizes: string; priority?: boolean }) {
  const set = (ext: string) => [800, 1400, 2048].map((w) => `/assets/scene/${name}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <img src={`/assets/scene/${name}-1400.webp`} srcSet={set('webp')} sizes={sizes} width={2048} height={1360} alt={SCENES[name].alt}
        loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : undefined} />
    </picture>
  );
}
