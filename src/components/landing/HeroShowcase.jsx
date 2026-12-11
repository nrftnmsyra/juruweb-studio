'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { SITES } from '@/lib/landingData';
import { t } from '@/lib/landingCopy';

const PICKS = ['cateringservice.my', 'sewavanjohor.my', 'motorsewa.com.my', 'coldroomrental.my', 'catboarding.my']
  .map((domain) => SITES.find((s) => s.domain === domain));

/** Client sites on a curved stage that turns by itself. Hover or focus holds it; a swipe turns it by hand. */
export default function HeroShowcase({ lang }) {
  const [active, setActive] = useState(1);
  const n = PICKS.length;
  const hold = useRef(false);
  const swipe = useRef(0);
  const turn = (step) => setActive((a) => (a + step + n) % n);

  // Restarts on every turn, so a swipe always gets its full pause.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => {
      if (!hold.current && !document.hidden) setActive((a) => (a + 1) % n);
    }, 2800);
    return () => clearInterval(id);
  }, [active, n]);

  return (
    <div
      onPointerEnter={(e) => e.pointerType === 'mouse' && (hold.current = true)}
      onPointerLeave={() => (hold.current = false)}
      onFocus={() => (hold.current = true)}
      onBlur={() => (hold.current = false)}
      onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - swipe.current;
        if (Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1);
      }}
      className="lp-show" role="group" aria-label={t(lang, 'work.title')}>
      <div className="lp-show-stage">
        {PICKS.map((site, i) => {
          // Shortest way round, so the set reads as a ring: -2..2
          const raw = (i - active + n) % n;
          const pos = raw > n / 2 ? raw - n : raw;
          return (
            <div key={site.domain} className="lp-show-item" data-pos={pos} aria-hidden={pos !== 0}>
              <Image
                src={`/work/${site.domain}.jpg`}
                alt={`${site.name}, ${site.domain}`}
                width={1120}
                height={700}
                sizes="(max-width: 700px) 78vw, 560px"
                priority={i < 3}
                loading={i < 3 ? undefined : 'eager'}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
