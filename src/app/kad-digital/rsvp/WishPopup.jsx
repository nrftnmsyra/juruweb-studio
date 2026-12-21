import { useState } from 'react';
import Image from 'next/image';

export function Avatar({ wish }) {
  return wish.photo
    ? <Image className="wish-avatar" src={wish.photo} width={96} height={96} alt="" unoptimized />
    : <span className="wish-avatar" aria-hidden="true">{wish.author.slice(0, 1).toUpperCase()}</span>;
}

// A wish rises, rests, then leaves; the end of that animation brings this corner's next one.
function Bubble({ tr, wishes, corner }) {
  const [turn, setTurn] = useState(0);
  const wish = wishes[(turn * 2 + corner) % wishes.length];
  return (
    <div key={turn} className="wish-bubble" data-first={turn === 0}
      onAnimationEnd={event => { if (event.target === event.currentTarget) setTurn(turn + 1); }}>
      <Avatar wish={wish} />
      <p><strong>{wish.author}</strong><span>{wish.note || tr('Ucapan suara')}</span></p>
    </div>
  );
}

// Two corners above the bar, half a turn apart: upper left, then lower right. Only for show: touches pass
// through, and screen readers get the same wishes in their own section.
export default function WishPopup({ tr, wishes, active }) {
  return (
    <div className="wish-popup" data-active={active} aria-hidden="true">
      {[0, 1].map(corner => <div key={corner}><Bubble tr={tr} wishes={wishes} corner={corner} /></div>)}
    </div>
  );
}
