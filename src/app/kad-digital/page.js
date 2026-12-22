import Image from 'next/image';
import Link from 'next/link';
import { FaWhatsapp } from 'react-icons/fa';
import { MdArrowForward, MdArrowUpward, MdPlayCircle } from 'react-icons/md';
import { PACKAGES, orderLink } from '@/lib/kadDigital';
import AksaraLogo from '@/components/kad/AksaraLogo';
import TemplatePicker from '@/components/kad/TemplatePicker';
import RsvpLive from '@/components/kad/RsvpLive';
import { language, localPath, translator } from '@/components/kad/languages';
import LanguageLinks from '@/components/kad/LanguageLinks';
import './kad.css';

const SITE = 'https://' + (process.env.VERCEL_PROJECT_PRODUCTION_URL || 'juruweb-studio.vercel.app');
const LOCALES = { ms: 'ms_MY', en: 'en_MY', zh: 'zh_MY' };

export async function generateMetadata({ searchParams }) {
  const lang = language((await searchParams).lang);
  const tr = translator(lang);
  const price = PACKAGES[0].price;
  const heading = {
    ms: `Kad Kahwin Digital dari RM${price}`,
    en: `Digital Wedding Invitations from RM${price}`,
    zh: `电子喜帖 RM${price} 起`,
  }[lang];
  const title = `${heading} | Aksara by Juruweb Studio`;
  const description = tr('Kad kahwin digital Aksara.') + ' ' + tr('Padankan kad dengan warna majlis anda, kongsi di WhatsApp dan terima RSVP terus daripada tetamu.');
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: {
      canonical: localPath('/kad-digital', lang),
      languages: {
        ms: '/kad-digital',
        en: '/kad-digital?lang=en',
        'zh-Hans': '/kad-digital?lang=zh',
        'x-default': '/kad-digital',
      },
    },
    openGraph: {
      title, description, type: 'website', url: localPath('/kad-digital', lang),
      locale: LOCALES[lang], alternateLocale: Object.values(LOCALES).filter((l) => l !== LOCALES[lang]),
      siteName: 'Aksara by Juruweb Studio',
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

function structuredData(lang) {
  const tr = translator(lang);
  const url = SITE + localPath('/kad-digital', lang);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': SITE + '/#juruweb', name: 'Juruweb Studio', url: SITE,
        logo: SITE + '/light-bg-logo.png',
      },
      {
        '@type': 'Product', '@id': SITE + '/kad-digital#aksara',
        name: 'Aksara ' + tr('Kad Kahwin Digital'),
        description: tr('Padankan kad dengan warna majlis anda, kongsi di WhatsApp dan terima RSVP terus daripada tetamu.'),
        brand: { '@type': 'Brand', name: 'Aksara' },
        image: SITE + '/kad-digital/opengraph-image.jpg',
        url,
        offers: {
          '@type': 'AggregateOffer', priceCurrency: 'MYR', offerCount: PACKAGES.length,
          lowPrice: Math.min(...PACKAGES.map((p) => p.price)),
          highPrice: Math.max(...PACKAGES.map((p) => p.price)),
          availability: 'https://schema.org/InStock',
          seller: { '@id': SITE + '/#juruweb' },
          offers: PACKAGES.map((p) => ({
            '@type': 'Offer', name: p.name, price: p.price, priceCurrency: 'MYR',
            availability: 'https://schema.org/InStock', url: url + '#pakej',
          })),
        },
      },
    ],
  };
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export const viewport = { themeColor: '#00382c' };

const STEPS = [
  ['Pilih pakej', 'Pilih kad, warna dan pakej. Hantar pilihan anda melalui WhatsApp.'],
  ['Lengkapkan butiran', 'Berikan nama pengantin, tarikh, masa dan lokasi majlis.'],
  ['Semak dan kongsi', 'Semak draf kad sebelum berkongsi pautan dengan tetamu.'],
];

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default async function KadDigitalPage({ searchParams }) {
  const lang = language((await searchParams).lang);
  const tr = translator(lang);
  const ask = orderLink(tr('Hi Juruweb! Saya nak tanya pasal kad kahwin digital Aksara.'), lang);

  return (
    <div className="kd" id="atas" lang={lang === 'zh' ? 'zh-Hans' : lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData(lang) }} />
      <header className="kd-nav">
        <div className="kd-nav-in">
          <nav aria-label={tr('Halaman')}>
            <a href="#template">{tr('Koleksi')}</a>
            <a href="#pakej">{tr('Pakej')}</a>
            <a href="#rsvp">RSVP</a>
            <a href="#cara">{tr('Cara tempah')}</a>
          </nav>
          <LanguageLinks lang={lang} path="/kad-digital" />
          <a className="kd-btn kd-btn--wa kd-btn--sm" href={ask} {...ext}>
            <FaWhatsapp aria-hidden="true" />
            {tr('WhatsApp sekarang')}
          </a>
        </div>
      </header>

      <main>
        <section className="kd-hero">
          <div className="kd-window">
            <Image className="kd-portrait" src="/kad-digital/majlis.webp" alt="" fill sizes="100vw" preload unoptimized />
          </div>
          <div className="kd-wrap kd-hero-in">
            <div className="kd-hero-say">
              <AksaraLogo onDark />
              <h1>{tr('Jemputan untuk')}<br /><em>{tr('Hari bahagia anda.')}</em></h1>
              <p className="kd-lead">{tr('Padan warna majlis, kongsi di WhatsApp, terima RSVP terus.')}</p>
              <div className="kd-acts">
                <a className="kd-btn kd-pearl" href="#template">{tr('Pilih rekaan')}<MdArrowForward aria-hidden="true" /></a>
                <Link className="kd-play" href={localPath('/kad-digital/rsvp', lang)}>
                  <MdPlayCircle aria-hidden="true" /> {tr('Lihat demo')}
                </Link>
              </div>
            </div>
            <a href="#template" className="kd-sample" aria-label={tr('Terokai koleksi kad')}>
              <Image src="/kad-digital/aksara-demo.webp" alt={tr('Kad digital magnolia pink')} width={720} height={1280} unoptimized />
            </a>
          </div>
        </section>

        <TemplatePicker lang={lang}>
          <section className="kd-sec kd-rsvp" id="rsvp">
            <div className="kd-wrap kd-rsvp-in">
              <div>
                <h2>{tr('Siapa yang akan hadir?')}</h2>
                <p className="kd-lead">
                  {tr('Setiap jawapan terus masuk ke senarai tetamu. Semak jumlah kehadiran dan baca ucapan mereka di satu tempat.')}
                </p>
                <p className="kd-lead">
                  {tr('RSVP tersedia dalam Set Sanding dan Set Raja Sehari.')}
                </p>
                <p className="kd-hint">{tr('Cuba pilih status kehadiran dan tekan nama tetamu pada skrin telefon.')}</p>
                <Link className="kd-btn kd-btn--wa kd-demo-link" href={localPath('/kad-digital/rsvp', lang)}>
                  {tr('Cuba demo RSVP')} <MdArrowForward aria-hidden="true" />
                </Link>
              </div>
              <RsvpLive lang={lang} />
            </div>
          </section>

          <section className="kd-sec kd-how" id="cara">
            <div className="kd-wrap">
              <h2 className="kd-head">{tr('Cara tempah')}</h2>
              <ol>
                {STEPS.map(([h, p]) => (
                  <li key={h}>
                    <h3>{tr(h)}</h3>
                    <p>{tr(p)}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        </TemplatePicker>
      </main>

      <footer className="kd-foot">
        <div className="kd-wrap">
          <a href="#atas" className="kd-top" aria-label={tr('Kembali ke atas')}><MdArrowUpward aria-hidden="true" /></a>
          <div className="kd-foot-main">
            <AksaraLogo />
            <nav aria-label={tr('Pautan kad digital')}>
              <a href="#template">{tr('Koleksi')}</a>
              <a href="#pakej">{tr('Pakej')}</a>
              <a href="#rsvp">RSVP</a>
              <a href="#cara">{tr('Cara tempah')}</a>
            </nav>
          </div>
          <div className="kd-foot-base">
            <p>© 2026 Juruweb Studio <span>(AS0517931&#8209;V)</span></p>
            <Link href="/">{tr('Website untuk bisnes')}<MdArrowForward aria-hidden="true" /></Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
