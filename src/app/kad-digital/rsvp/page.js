import Link from 'next/link';
import { preload } from 'react-dom';
import { PiCaretLeftBold } from 'react-icons/pi';
import { language, localPath, translator } from '@/components/kad/languages';
import LanguageLinks from '@/components/kad/LanguageLinks';
import Phone from './Phone';
import '../kad.css';
import './phone.css';

export const metadata = { title: 'Aksara | RSVP Demo', robots: { index: false } };

export default async function DemoPage({ searchParams }) {
  const lang = language((await searchParams).lang);
  const tr = translator(lang);
  // Start on the envelope's pictures while the phone's own page is still on its way.
  ['lace-silk', 'lace-envelope', 'lace-seal'].forEach((name) => preload(`/kad-digital/${name}.webp`, { as: 'image' }));
  return (
    <main className="kd kd-phone-demo" lang={lang === 'zh' ? 'zh-Hans' : lang}>
      <header>
        <Link href={localPath('/kad-digital', lang) + '#rsvp'}>
          <PiCaretLeftBold /> {tr('Kembali ke Aksara')}
        </Link>
        <LanguageLinks lang={lang} path="/kad-digital/rsvp" />
      </header>
      <Phone key={lang} src={localPath('/kad-digital/rsvp/jemputan', lang)} title={tr('Undangan perkahwinan Irdina dan Naim')} />
      <p className="phone-hint">{tr('Tekan sampul untuk buka jemputan')}</p>
    </main>
  );
}
