// Packages and templates for /kad-digital. Change a price here and it updates
// everywhere on the page.

// Orders for the cards go to this WhatsApp. Digits only, with the country code.
const KAD_WHATSAPP = '60174287801';

/**
 * Every WhatsApp button goes through /kad-digital/redirect-whatsapp-1, never straight to wa.me,
 * so the number is chosen in one place and every lead passes through one page.
 */
export const orderLink = (text, lang = 'ms') => {
  const query = new URLSearchParams({ text });
  if (lang !== 'ms') query.set('lang', lang);
  return `/kad-digital/redirect-whatsapp-1?${query}`;
};

/** The real wa.me link. Only the redirect page may build it. */
export const waLink = (text) => `https://wa.me/${KAD_WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

// `name` is the set's own name; `kind` says what's in it.
export const PACKAGES = [
  {
    id: 'kad',
    name: 'Set Seri',
    kind: 'Kad Digital',
    price: 15,
    line: 'Pilih template, tukar warna, siap.',
    // Optional upgrade shown on the card: changes beyond the colour, for a little extra.
    custom: 5,
    img: '/kad-digital/aksara-seri.webp',
    alt: 'Kad digital magnolia pink pada telefon di atas linen gading bersama dahan magnolia dan cincin emas',
    items: [
      'Pilih satu template yang korang suka',
      'Tukar warna ikut tema majlis',
      'Initial nama korang, kami buatkan',
      'Nama, tarikh, masa dan tempat majlis',
      'Lokasi majlis dan nombor untuk dihubungi',
    ],
  },
  {
    id: 'rsvp',
    name: 'Set Sanding',
    kind: 'Kad Digital & RSVP',
    price: 45,
    line: 'Tetamu jawab terus dalam kad.',
    img: '/kad-digital/aksara-sanding.webp',
    alt: 'Dua telefon, satu tunjuk kad kahwin magnolia dan satu lagi borang RSVP',
    items: [
      'Semua dalam Set Seri',
      'Borang RSVP ikut warna kad korang',
      'Tetamu isi nama, bilangan orang dan ucapan',
      'Senarai siapa datang dan siapa tak dapat',
    ],
  },
  {
    id: 'penuh',
    name: 'Set Raja Sehari',
    kind: 'Fully customize design',
    price: 85,
    line: 'Kad, RSVP dan welcome board, semua sepadan.',
    img: '/kad-digital/aksara-raja.webp',
    alt: 'Welcome board magnolia pink pada easel emas dengan dahan magnolia',
    items: [
      'Kad digital dan RSVP sekali',
      'Fully customize design ikut tema korang, bukan template',
      'Design welcome board yang sepadan dengan kad',
      'Fail welcome board siap untuk print',
    ],
  },
];

export const BOARD_PRICE = 20;

// `bg` tints the picker section, `dot` is the swatch. Images: /kad-digital/<id>-<colour>.webp
export const TEMPLATES = [
  {
    id: 'loket',
    name: 'Loket',
    colours: [
      { id: 'biru', name: 'Biru gingham', dot: '#a9c5ea', bg: '#dce8f6' },
      { id: 'pink', name: 'Pink gingham', dot: '#eeb3c4', bg: '#f8dee6' },
      { id: 'sage', name: 'Sage gingham', dot: '#bcd0a8', bg: '#e1ead6' },
      { id: 'ungu', name: 'Ungu gingham', dot: '#c7b4ec', bg: '#e8e0f8' },
    ],
  },
  {
    id: 'langit',
    name: 'Langit',
    colours: [
      { id: 'pink', name: 'Pink', dot: '#efb5c3', bg: '#dceaf6' },
      { id: 'peach', name: 'Peach', dot: '#efd0a8', bg: '#e1ecf4' },
      { id: 'ungu', name: 'Ungu', dot: '#d4b1e6', bg: '#e3e6f6' },
      { id: 'putih', name: 'Putih', dot: '#ece5dc', bg: '#e0eaf2' },
    ],
  },
  {
    id: 'jendela',
    name: 'Jendela',
    colours: [
      { id: 'peach', name: 'Peach', dot: '#efc3ae', bg: '#f6ece0' },
      { id: 'pink', name: 'Pink', dot: '#efb2c6', bg: '#f7e6ea' },
      { id: 'ungu', name: 'Ungu', dot: '#cdb8ea', bg: '#ece6f4' },
      { id: 'sage', name: 'Sage', dot: '#b9d8a8', bg: '#e8eedd' },
    ],
  },
  {
    id: 'lace',
    name: 'Lace',
    colours: [
      { id: 'krim', name: 'Krim', dot: '#e4ddcd', bg: '#ebe3d1' },
      { id: 'pink', name: 'Dusty pink', dot: '#f0d0d0', bg: '#f6dcdc' },
      { id: 'sage', name: 'Sage', dot: '#ccd7bd', bg: '#dbe5cf' },
      { id: 'biru', name: 'Biru lembut', dot: '#c4d4e4', bg: '#d3e0ec' },
    ],
  },
  {
    id: 'taman',
    name: 'Taman',
    colours: [
      { id: 'hijau', name: 'Hijau zaitun', dot: '#b7b79b', bg: '#d9d9c4' },
      { id: 'pink', name: 'Dusty pink', dot: '#d6aaac', bg: '#efd3d4' },
      { id: 'biru', name: 'Biru', dot: '#9eb2c2', bg: '#cbd8e2' },
      { id: 'krim', name: 'Krim', dot: '#d6c4a6', bg: '#ecdfc8' },
    ],
  },
  {
    id: 'reben',
    name: 'Reben',
    colours: [
      { id: 'pink', name: 'Pink', dot: '#f9cdd6', bg: '#fbd9e0' },
      { id: 'ungu', name: 'Ungu', dot: '#dccbf5', bg: '#e7dbfa' },
      { id: 'biru', name: 'Biru', dot: '#bddcf2', bg: '#cfe6f6' },
      { id: 'hijau', name: 'Hijau', dot: '#c6dfbd', bg: '#d5e8ce' },
    ],
  },
];
