import { language, translator } from '@/components/kad/languages';
import { waLink } from '@/lib/kadDigital';
import AksaraLogo from '@/components/kad/AksaraLogo';
import Handoff from './Handoff';
import '../kad.css';
import './redirect.css';

// Every WhatsApp button on Aksara lands here first (see orderLink). The number is chosen on the
// server and written into the page as a real wa.me link, so the handoff works even without script.
export const dynamic = 'force-dynamic';
export const preferredRegion = 'sin1';
export const metadata = { title: 'Aksara | WhatsApp', robots: { index: false, follow: false } };

export default async function RedirectWhatsapp1({ searchParams }) {
  const { text, lang: asked } = await searchParams;
  const lang = language(asked);
  const tr = translator(lang);
  const url = waLink(typeof text === 'string' ? text.slice(0, 1500) : '');
  return (
    <main className="kd kd-redirect" lang={lang === 'zh' ? 'zh-Hans' : lang}>
      <div className="kd-redirect-in">
        <AksaraLogo />
        <i className="kd-redirect-spin" aria-hidden="true" />
        <h1>{tr('Membuka WhatsApp…')}</h1>
        <p>{tr('Sekejap ya, kami bawa anda ke WhatsApp Aksara.')}</p>
        <Handoff url={url} label={tr('Tak terbuka? Tekan sini')} />
      </div>
    </main>
  );
}
