import Link from 'next/link';
import { PiCaretLeftBold } from 'react-icons/pi';
import { language, localPath, translator } from '@/components/kad/languages';
import LanguageLinks from '@/components/kad/LanguageLinks';
import RsvpDemo from './RsvpDemo';
import '../kad.css';
import './demo.css';

export const metadata = { title: 'Aksara | RSVP Demo', robots: { index: false } };

export default async function DemoPage({ searchParams }) {
  const lang = language((await searchParams).lang);
  const tr = translator(lang);
  return (
    <main className="kd kd-demo" lang={lang === 'zh' ? 'zh-Hans' : lang}>
      <header className="kd-wrap">
        <Link href={localPath('/kad-digital', lang) + '#rsvp'}>
          <PiCaretLeftBold /> {tr('Kembali ke Aksara')}
        </Link>
        <LanguageLinks lang={lang} path="/kad-digital/rsvp" />
      </header>
      <RsvpDemo lang={lang} />
    </main>
  );
}
