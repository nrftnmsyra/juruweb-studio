import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const LENGTH = 2800; // matches the last keyframe in demo.css

// The sealed envelope covers the page until the guest taps or scrolls. The card that grows out of it
// ends exactly on top of the page's fixed frame, so removing this layer is invisible.
export default function Opening({ tr, onStart, onOpened }) {
  const [opening, setOpening] = useState(false);
  const done = useRef(onOpened);
  const begin = useRef(onStart);
  useEffect(() => { done.current = onOpened; begin.current = onStart; });

  useEffect(() => {
    if (opening) {
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const timer = setTimeout(() => done.current(), still ? 0 : LENGTH);
      return () => clearTimeout(timer);
    }
    let from = 0;
    const start = () => { begin.current(); setOpening(true); };
    const onWheel = event => { if (event.deltaY > 0) start(); };
    const onTouchStart = event => { from = event.touches[0].clientY; };
    const onTouchMove = event => { if (from - event.touches[0].clientY > 12) start(); };
    const onKey = event => { if (['ArrowDown', 'PageDown', 'End'].includes(event.key)) start(); };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
    };
  }, [opening]);

  return (
    <button type="button" className="invite-stage invite-opening" aria-label={tr('Buka jemputan')}
      data-opening={opening} onClick={() => { if (!opening) onStart(); setOpening(true); }}>
      <span className="envelope-back" />
      <span className="envelope-clip"><span className="envelope-card"><i className="stage-frame" /></span></span>
      <span className="envelope-front"><i /><i /><i /></span>
      <span className="envelope-flap"><i /></span>
      <Image className="envelope-seal" src="/kad-digital/lace-seal.webp" alt="" width={300} height={300} unoptimized preload />
    </button>
  );
}
