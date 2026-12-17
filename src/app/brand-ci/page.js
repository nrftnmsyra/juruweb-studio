import Image from 'next/image';
import { Outfit } from 'next/font/google';
import CopyHex from './CopyHex';
import './brand.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--bc-display', display: 'swap' });

export const metadata = {
  title: 'Brand CI, Juruweb Studio',
  description: 'Panduan identiti jenama Juruweb Studio: logo, warna, tipografi, maskot dan gaya bahasa.',
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: '#1b0620' };

const COLOURS = [
  { name: 'Pink Juruweb', hex: '#FF66C4', use: 'Warna utama. Ikon, butang utama, sorotan.', ink: '#1b0620' },
  { name: 'Ungu Malam', hex: '#1B0620', use: 'Latar belakang gelap dan teks atas latar cerah.', ink: '#f6f2f7' },
  { name: 'Plum', hex: '#250B2C', use: 'Kad dan panel atas latar gelap.', ink: '#f6f2f7' },
  { name: 'Pink Lembut', hex: '#FFA8D6', use: 'Teks kecil dan garisan halus atas latar gelap.', ink: '#1b0620' },
  { name: 'Kertas', hex: '#F6F2F7', use: 'Teks atas latar gelap, latar halaman cerah.', ink: '#1b0620' },
  { name: 'Hijau WhatsApp', hex: '#25D366', use: 'Butang WhatsApp sahaja. Jangan guna untuk benda lain.', ink: '#0b2a17' },
];

const ASSETS = [
  { file: '/dark-bg-logo.png', label: 'Logo, latar cerah', note: 'PNG lutsinar' },
  { file: '/light-bg-logo.png', label: 'Logo, latar gelap', note: 'PNG lutsinar' },
  { file: '/brand/juruweb-ikon.png', label: 'Ikon', note: 'PNG 1024px' },
  { file: '/brand/juju-maskot.png', label: 'Maskot Juju', note: 'PNG lutsinar' },
  { file: '/brand/juruweb-ig-profil.png', label: 'Gambar profil media sosial', note: 'PNG 1080px' },
];

export default function BrandCI() {
  return (
    <main className={`bc ${outfit.variable}`}>
      <header className="bc-hero">
        <div className="bc-wrap bc-hero-in">
          <div>
            <Image src="/light-bg-logo.png" alt="Juruweb Studio" width={1597} height={469} className="bc-hero-logo" priority />
            <h1>Brand CI</h1>
            <h2>Cara Juruweb Studio nampak, berbunyi dan dikenali. Rujuk halaman ini setiap kali buat post, banner, website atau apa-apa bahan jenama.</h2>
          </div>
          <Image src="/brand/juju-maskot.webp" alt="Juju, maskot kucing Siam Juruweb Studio" width={445} height={700} className="bc-hero-cat" priority />
        </div>
      </header>

      <nav className="bc-toc bc-wrap" aria-label="Kandungan">
        {['Logo', 'Warna', 'Tipografi', 'Maskot', 'Gaya bahasa', 'Butang', 'Syarikat', 'Muat turun'].map((s) => (
          <a key={s} href={`#${s.toLowerCase().replace(' ', '-')}`}>{s}</a>
        ))}
      </nav>

      <section id="logo" className="bc-sec bc-wrap">
        <h3>Logo</h3>
        <p className="bc-lead">Logo ada dua bahagian: ikon <code>&lt;/&gt;</code> dalam bulatan pink, dan nama Juruweb Studio. Pilih versi ikut warna latar.</p>
        <div className="bc-grid bc-grid-2">
          <figure className="bc-card bc-on-light">
            <Image src="/dark-bg-logo.png" alt="Logo Juruweb Studio untuk latar cerah" width={1597} height={469} />
            <figcaption>Untuk latar cerah</figcaption>
          </figure>
          <figure className="bc-card bc-on-dark">
            <Image src="/light-bg-logo.png" alt="Logo Juruweb Studio untuk latar gelap" width={1597} height={469} />
            <figcaption>Untuk latar gelap</figcaption>
          </figure>
        </div>
        <div className="bc-grid bc-grid-3 bc-gap-top">
          <figure className="bc-card bc-on-dark bc-icon">
            <Image src="/favicon.svg" alt="Ikon Juruweb Studio" width={120} height={120} />
            <figcaption>Ikon sahaja: favicon, ruang kecil</figcaption>
          </figure>
          <figure className="bc-card bc-on-light bc-icon">
            <Image src="/brand/juruweb-ig-profil.webp" alt="Gambar profil media sosial Juruweb Studio" width={400} height={400} className="bc-round" />
            <figcaption>Gambar profil media sosial</figcaption>
          </figure>
          <div className="bc-card bc-rules">
            <h4>Jangan</h4>
            <ul>
              <li>Tukar warna pink atau warna simbol</li>
              <li>Regang, condongkan atau putar logo</li>
              <li>Letak logo atas gambar yang sibuk</li>
              <li>Tambah bayang atau kesan pada logo</li>
            </ul>
            <h4>Ruang kosong</h4>
            <p>Biar ruang kosong sekurang-kurangnya separuh lebar ikon di sekeliling logo.</p>
          </div>
        </div>
      </section>

      <section id="warna" className="bc-sec bc-wrap">
        <h3>Warna</h3>
        <p className="bc-lead">Pink dan ungu malam ialah pasangan utama. Tekan kod warna untuk salin.</p>
        <div className="bc-grid bc-grid-3 bc-swatches">
          {COLOURS.map((c) => (
            <div key={c.hex} className="bc-swatch">
              <div className="bc-chip" style={{ background: c.hex, color: c.ink }}>{c.name}</div>
              <div className="bc-swatch-body">
                <CopyHex hex={c.hex} />
                <p>{c.use}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="bc-ratio" aria-hidden="true">
          <span style={{ flex: 6, background: '#1B0620' }} />
          <span style={{ flex: 2, background: '#250B2C' }} />
          <span style={{ flex: 1.2, background: '#F6F2F7' }} />
          <span style={{ flex: 0.8, background: '#FF66C4' }} />
        </div>
        <p className="bc-note">Kadar biasa: kebanyakan ungu gelap, sedikit kertas untuk teks, pink untuk sorotan sahaja.</p>
      </section>

      <section id="tipografi" className="bc-sec bc-wrap">
        <h3>Tipografi</h3>
        <div className="bc-grid bc-grid-2">
          <div className="bc-card">
            <p className="bc-type-label">Tajuk: Outfit</p>
            <p className="bc-type-big">Website cantik untuk bisnes anda</p>
            <p className="bc-type-meta">Tebal 600 hingga 800. Jarak huruf rapat sedikit.</p>
          </div>
          <div className="bc-card">
            <p className="bc-type-label">Teks: Source Sans 3</p>
            <p className="bc-type-body">Kami bina website yang kemas, laju dan cantik di telefon, supaya pelanggan senang jumpa dan senang hubungi bisnes anda.</p>
            <p className="bc-type-meta">Biasa 400, tebal 600. Saiz minimum 16px di website.</p>
          </div>
        </div>
        <p className="bc-note">Kedua-dua font percuma di Google Fonts. Dalam Canva, cari &quot;Outfit&quot; dan &quot;Source Sans 3&quot;.</p>
      </section>

      <section id="maskot" className="bc-sec bc-wrap">
        <h3>Maskot: Juju</h3>
        <div className="bc-mascot">
          <Image src="/brand/juju-maskot.webp" alt="Juju, kucing Siam berhud pink" width={445} height={700} />
          <div>
            <p className="bc-lead">Juju ialah kucing Siam yang pakai hud pink dengan simbol <code>&lt;/&gt;</code>. Dia suka intai website orang dan tolong bisnes nampak lebih kemas.</p>
            <ul className="bc-list">
              <li><strong>Perwatakan:</strong> mesra, ingin tahu, sedikit nakal, tapi buat kerja dengan teliti.</li>
              <li><strong>Gaya:</strong> 3D lembut, mata biru, bulu krim dengan telinga dan muka coklat.</li>
              <li><strong>Guna untuk:</strong> post media sosial, gambar profil, halaman kosong atau ralat, pengumuman.</li>
              <li><strong>Jangan:</strong> tukar warna hud, tukar baka kucing, atau letak Juju lebih besar daripada logo dalam bahan rasmi.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="gaya-bahasa" className="bc-sec bc-wrap">
        <h3>Gaya bahasa</h3>
        <p className="bc-lead">Santai dan mesra macam kawan yang pandai bab website. Bahasa Malaysia mudah, boleh campur sedikit English. Tak mendesak.</p>
        <div className="bc-grid bc-grid-2">
          <div className="bc-card bc-do">
            <h4>Macam ni</h4>
            <ul>
              <li>&quot;Kami siapkan website, korang fokus bisnes.&quot;</li>
              <li>&quot;Nak tengok contoh dulu? Boleh je.&quot;</li>
              <li>&quot;Siap ikut jadual, cantik di telefon.&quot;</li>
            </ul>
          </div>
          <div className="bc-card bc-dont">
            <h4>Bukan macam ni</h4>
            <ul>
              <li>&quot;BELI SEKARANG!!! TAWARAN TERHAD!!!&quot;</li>
              <li>&quot;Penyelesaian digital holistik bertaraf dunia.&quot;</li>
              <li>Ayat panjang penuh istilah teknikal.</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="butang" className="bc-sec bc-wrap">
        <h3>Butang</h3>
        <p className="bc-lead">Semua butang bentuk bujur (pil). Label paling banyak 3 perkataan.</p>
        <div className="bc-btns">
          <span className="bc-btn bc-btn-pink">Lihat Pakej</span>
          <span className="bc-btn bc-btn-wa">WhatsApp Kami</span>
          <span className="bc-btn bc-btn-ghost">Contoh Kerja</span>
        </div>
      </section>

      <section id="syarikat" className="bc-sec bc-wrap">
        <h3>Maklumat syarikat</h3>
        <dl className="bc-facts">
          <div><dt>Nama</dt><dd>Juruweb Studio</dd></div>
          <div><dt>No. SSM</dt><dd>202603179564 (AS0517931-V)</dd></div>
          <div><dt>Servis</dt><dd>Reka bentuk dan pembangunan website untuk PKS Malaysia</dd></div>
          <div><dt>Tagline</dt><dd>Website bisnes yang kemas, laju dan mampu milik</dd></div>
        </dl>
      </section>

      <section id="muat-turun" className="bc-sec bc-wrap">
        <h3>Muat turun</h3>
        <div className="bc-dls">
          {ASSETS.map((a) => (
            <a key={a.file} href={a.file} download className="bc-dl">
              <strong>{a.label}</strong>
              <span>{a.note}</span>
            </a>
          ))}
        </div>
      </section>

      <footer className="bc-foot">© 2026 Juruweb Studio 202603179564 (AS0517931-V)</footer>
    </main>
  );
}
