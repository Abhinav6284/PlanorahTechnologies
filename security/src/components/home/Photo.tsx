/* Plain <img> tags do not get the /security base path automatically. */
const BASE = "/security";

export const photos = {
  rack: { src: "/img/rack.webp", w: 1000, h: 1505, alt: "The back of a server rack, its cables bundled and labelled" },
  exchange: { src: "/img/exchange.webp", w: 1400, h: 1313, alt: "A 1940s telephone exchange cabinet with its switches and labels" },
  fibre: { src: "/img/fibre.webp", w: 1400, h: 933, alt: "Strands of fibre-optic cable carrying light" },
  catalogue: { src: "/img/catalogue.webp", w: 1024, h: 678, alt: "Rows of wooden card-catalogue drawers" },
  keys: { src: "/img/keys.webp", w: 1200, h: 1600, alt: "A heavy ring of old keys in a tray" },
  mail: { src: "/img/mail.webp", w: 1200, h: 1550, alt: "A woman in 1936 sorting a desk covered in letters" },
  ludhiana: { src: "/img/ludhiana.webp", w: 1280, h: 877, alt: "Rooftops of Ludhiana under a wide sky" },
} as const;

export type PhotoName = keyof typeof photos;

export function Photo({
  name,
  className = "",
  eager = false,
}: {
  name: PhotoName;
  className?: string;
  eager?: boolean;
}) {
  const p = photos[name];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={BASE + p.src}
      width={p.w}
      height={p.h}
      alt={p.alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`mono-photo h-full w-full object-cover ${className}`}
    />
  );
}

/** Credits for the found photographs, shown small in the home page's closing section. */
export const photoCredits = [
  { what: "Server rack", who: "Derrick Coetzee", lic: "CC0", href: "https://commons.wikimedia.org/w/index.php?curid=17460421" },
  { what: "1940s telephone exchange", who: "Rodhullandemu", lic: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/w/index.php?curid=66686359" },
  { what: "Fibre-optic cable", who: "chaitawat", lic: "CC0", href: "https://commons.wikimedia.org/w/index.php?curid=79709434" },
  { what: "Card catalogue", who: "rawpixel", lic: "CC0", href: "https://www.rawpixel.com/image/6067832/free-public-domain-cc0-photo" },
  { what: "Old keys", who: "Dominik Schilling", lic: "CC0", href: "https://wordpress.org/photos/photo/48665b5132/" },
  { what: "Sorting fan mail, 1936", who: "Los Angeles Times", lic: "CC BY 4.0", href: "https://commons.wikimedia.org/w/index.php?curid=139605829" },
  { what: "Ludhiana skyline", who: "Benison P Baby", lic: "CC BY-SA 4.0", href: "https://commons.wikimedia.org/w/index.php?curid=135140599" },
];
