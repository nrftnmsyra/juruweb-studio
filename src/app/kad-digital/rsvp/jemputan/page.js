import { preload } from 'react-dom';
import { language } from '@/components/kad/languages';
import RsvpDemo from '../RsvpDemo';
import '../../kad.css';
import '../demo.css';

export const metadata = { title: 'Aksara | RSVP Demo', robots: { index: false } };

// The invitation on its own, as a guest would get it. /kad-digital/rsvp shows it inside a phone.
export default async function InvitePage({ searchParams }) {
  const lang = language((await searchParams).lang);
  // The sealed envelope's pictures are CSS backgrounds; ask for them with the page instead of after the CSS.
  ['lace-silk', 'lace-envelope'].forEach((name) => preload(`/kad-digital/${name}.webp`, { as: 'image', fetchPriority: 'high' }));
  return (
    <main className="kd kd-demo" lang={lang === 'zh' ? 'zh-Hans' : lang}>
      <RsvpDemo lang={lang} />
    </main>
  );
}
