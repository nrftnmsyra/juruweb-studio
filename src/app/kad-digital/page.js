import Image from 'next/image';
import Link from 'next/link';
import { Outfit } from 'next/font/google';
import { FaWhatsapp } from 'react-icons/fa';
import { MdAutoAwesome, MdCheckCircle, MdLocalOffer, MdPalette } from 'react-icons/md';
import { BOARD_PRICE, PACKAGES, orderLink } from '@/lib/kadDigital';
import TemplatePicker from '@/components/kad/TemplatePicker';
import OpeningVideo from '@/components/kad/OpeningVideo';
import Petals from '@/components/kad/Petals';
import RsvpLive from '@/components/kad/RsvpLive';
import './kad.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--kd-display', display: 'swap' });

const title = `Kad Kahwin Digital dari RM${PACKAGES[0].price}, Juruweb Studio`;
const description =
  'Kad kahwin digital yang boleh share kat WhatsApp. Pilih template dan warna, tambah RSVP online, atau ambil set penuh dengan design welcome board.';

export const metadata = {
  title,
  description,
  openGraph: { title, description, type: 'website', locale: 'ms_MY', siteName: 'Juruweb Studio' },
  twitter: { card: 'summary_large_image', title, description },
};

export const viewport = { themeColor: '#ffffff' };

const STEPS = [
  ['Pilih pakej', 'WhatsApp kami pakej dan design yang korang nak.'],
  ['Bagi maklumat', 'Nama pengantin, tarikh, masa dan tempat majlis.'],
  ['Check dan share', 'Kami tunjuk kad dulu. Dah okay, share je kat family dan kawan-kawan.'],
];

const ext = { target: '_blank', rel: 'noopener noreferrer' };

export default function KadDigitalPage() {
  const [kad, rsvp, penuh] = PACKAGES;
  const ask = orderLink('Hi Juruweb! Saya nak tanya pasal kad kahwin digital.');

  return (
    <div className={`kd ${outfit.variable}`} lang="ms">
      <header className="kd-nav">
        <div className="kd-wrap kd-nav-in">
          <Link href="/" className="kd-logo">
            <Image src="/dark-bg-logo.png" alt="Juruweb Studio" width={1597} height={469} sizes="140px" loading="eager" />
          </Link>
          <nav aria-label="Halaman">
            <a href="#template">Template</a>
            <a href="#pakej">Pakej</a>
            <a href="#cara">Cara tempah</a>
          </nav>
          <a className="kd-btn kd-btn--wa kd-btn--sm" href={ask} {...ext}>
            <FaWhatsapp aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </header>

      <main>
        <section className="kd-hero">
          <picture>
            <source media="(max-width: 859px)" srcSet="/kad-digital/gerbang-tegak.webp" width={1024} height={1536} />
            {/* Plain <img>: next/image can't switch to a different crop by screen size. */}
            <img className="kd-arch" src="/kad-digital/gerbang.webp" alt="" width={1792} height={1024} fetchPriority="high" />
          </picture>
          <Petals />
          <div className="kd-hero-in">
            <div className="kd-hero-say">
              <h1>Kad kahwin digital dari RM{kad.price}</h1>
              <p className="kd-lead">
                Pilih design, tukar warna, letak nama korang. Dah siap, share je kat group WhatsApp family.
              </p>
              <div className="kd-acts">
                <a className="kd-btn kd-btn--pink" href="#pakej">
                  <MdLocalOffer aria-hidden="true" />
                  Lihat Pakej
                </a>
                <a className="kd-btn kd-btn--line" href="#template">
                  <MdPalette aria-hidden="true" />
                  Cuba Template
                </a>
              </div>
            </div>
            <div className="kd-phone">
              <OpeningVideo />
            </div>
          </div>
        </section>

        <TemplatePicker />

        <section className="kd-pkgs" id="pakej">
          <div className="kd-wrap">
          <h2>Pilih pakej korang</h2>
          <div className="kd-pkg-grid">
          {PACKAGES.map((p) => (
            <article className="kd-pkg" key={p.id} style={{ '--tint': p.tint }}>
              <Image src={p.img} alt={p.alt} width={1536} height={1920} sizes="(max-width: 959px) min(92vw, 520px), 400px" />
              <div className="kd-pkg-top">
                <p className="kd-pkg-kind">{p.kind}</p>
                <h3>{p.name}</h3>
                <p className="kd-price">RM{p.price}</p>
                <p className="kd-pkg-line">{p.line}</p>
              </div>
                <ul>
                  {p.items.map((i) => (
                    <li key={i}>
                      <MdCheckCircle aria-hidden="true" />
                      {i}
                    </li>
                  ))}
                </ul>
                {p.custom ? (
                  <p className="kd-extra">
                    <MdAutoAwesome aria-hidden="true" />
                    <span>
                      Nak ubah lebih dari tukar warna? <strong>Customize tambah RM{p.custom} je.</strong>
                    </span>
                  </p>
                ) : (
                  <span aria-hidden="true" />
                )}
                <a
                  className="kd-btn kd-btn--wa"
                  href={orderLink(`Hi Juruweb! Saya berminat dengan ${p.name} (${p.kind}) RM${p.price}.`)}
                  aria-label={`Tempah ${p.name}, RM${p.price}`}
                  {...ext}
                >
                  <FaWhatsapp aria-hidden="true" />
                  Tempah RM{p.price}
                </a>
            </article>
          ))}
          </div>
          </div>
        </section>

        <section className="kd-board" id="welcome-board">
          <Image
            src="/kad-digital/board-pelamin.webp"
            alt="Welcome board pink atas easel emas depan pelamin, dengan bunga ros dan lilin"
            width={2304}
            height={1536}
            sizes="(max-width: 859px) 160vw, 100vw"
          />
          <div className="kd-board-say">
            <h2>Tambah welcome board, RM{BOARD_PRICE} je</h2>
            <p className="kd-lead">Design yang sama dengan kad korang, untuk sambut tetamu kat pintu masuk dewan.</p>
            <dl className="kd-sums">
              {[kad, rsvp].map((p) => (
                <div key={p.id}>
                  <dt>{p.name} &amp; welcome board</dt>
                  <dd>RM{p.price + BOARD_PRICE}</dd>
                </div>
              ))}
              <div>
                <dt>{penuh.name}</dt>
                <dd>Dah termasuk</dd>
              </div>
            </dl>
            <p className="kd-note">Harga ni untuk design. Kos print tak termasuk.</p>
          </div>
        </section>

        <section className="kd-rsvp" id="rsvp">
          <div className="kd-wrap kd-rsvp-in">
            <div>
              <h2>Tak payah kira tetamu satu-satu</h2>
              <p className="kd-lead">
                Tetamu jawab RSVP dalam kad, nama terus masuk senarai. Senang nak bagitahu catering berapa orang datang.
              </p>
              <p className="kd-lead">
                Ada dalam pakej {rsvp.name} dan {penuh.name}.
              </p>
            </div>
            <RsvpLive />
          </div>
        </section>

        <section className="kd-how" id="cara">
          <Image className="kd-bloom" src="/kad-digital/bunga.webp" alt="" width={768} height={688} sizes="420px" />
          <Image className="kd-bloom kd-bloom--r" src="/kad-digital/bunga.webp" alt="" width={768} height={688} sizes="420px" />
          <div className="kd-wrap">
            <h2>Cara tempah</h2>
            <ol>
              {STEPS.map(([h, p]) => (
                <li key={h}>
                  <h3>{h}</h3>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="kd-end">
          <div className="kd-wrap">
            <h2>Korang fokus majlis, bab kad biar kami settle</h2>
            <p className="kd-lead">Nak tengok contoh lain dulu? Boleh je, tanya kami.</p>
            <a className="kd-btn kd-btn--wa" href={ask} {...ext}>
              <FaWhatsapp aria-hidden="true" />
              WhatsApp Kami
            </a>
          </div>
          <Image className="kd-juju" src="/brand/juju-intai.webp" alt="" width={640} height={263} sizes="320px" />
        </section>
      </main>

      <footer className="kd-foot">
        <div className="kd-wrap">
          <p>© 2026 Juruweb Studio 202603179564 (AS0517931&#8209;V)</p>
          <Link href="/">Nak website untuk bisnes?</Link>
        </div>
      </footer>
    </div>
  );
}
