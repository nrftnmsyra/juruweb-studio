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
// All from the Content Hub designs she approved (Dec 2026). One colour each for now; the colour
// still changes per order ("Tukar warna ikut tema majlis"). The colour row shows once a template has 2+.
export const TEMPLATES = [
  { id: 'pelangi', name: 'Pelangi', colours: [{ id: 'warna', name: 'Warna-warni', dot: '#f0b2a6', bg: '#f6ece6' }] },
  { id: 'kasturi', name: 'Kasturi', colours: [{ id: 'ungu', name: 'Ungu', dot: '#c6a8d5', bg: '#ece3f2' }] },
  { id: 'loket', name: 'Loket', colours: [{ id: 'biru', name: 'Biru gingham', dot: '#a9c5ea', bg: '#dce8f6' }] },
  { id: 'cindai', name: 'Cindai', colours: [{ id: 'merah', name: 'Merah', dot: '#e2a39a', bg: '#f6e1dc' }] },
  { id: 'langit', name: 'Langit', colours: [{ id: 'pink', name: 'Pink', dot: '#efb5c3', bg: '#dceaf6' }] },
  { id: 'orkid', name: 'Orkid', colours: [{ id: 'pink', name: 'Pink', dot: '#e8b9c6', bg: '#f6e7eb' }] },
  { id: 'bakawali', name: 'Bakawali', colours: [{ id: 'hijau', name: 'Hijau zaitun', dot: '#c3c59a', bg: '#ecebdc' }] },
  { id: 'kayangan', name: 'Kayangan', colours: [{ id: 'pink', name: 'Pink', dot: '#eeb8c4', bg: '#f8e3e8' }] },
  { id: 'tasik', name: 'Tasik', colours: [{ id: 'biru', name: 'Biru lembut', dot: '#a9c8e0', bg: '#e1edf5' }] },
  { id: 'batik', name: 'Batik', colours: [{ id: 'biru', name: 'Biru', dot: '#a3b9db', bg: '#dce3ee' }] },
];
