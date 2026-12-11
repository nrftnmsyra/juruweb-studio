'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import { SITES } from '@/lib/landingData';
import { t } from '@/lib/landingCopy';

const PICKS = ['cateringservice.my', 'sewavanjohor.my', 'motorsewa.com.my', 'coldroomrental.my', 'catboarding.my']
  .map((domain) => SITES.find((s) => s.domain === domain));

/** Client sites on a curved stage. The visitor turns it; it never moves by itself. */
export default function HeroShowcase({ lang }) {
  const [active, setActive] = useState(1);
  const n = PICKS.length;
  const turn = (step) => setActive((a) => (a + step + n) % n);

  return (
    <div className="lp-show" role="group" aria-label={t(lang, 'work.title')}>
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
                priority={Math.abs(pos) < 2}
              />
            </div>
          );
        })}
      </div>
      <div className="lp-show-ctl">
        <button type="button" onClick={() => turn(-1)} aria-label={t(lang, 'show.prev')}>
          <MdChevronLeft />
        </button>
        <a href={`https://${PICKS[active].domain}`} target="_blank" rel="noopener noreferrer" aria-live="polite">
          {PICKS[active].domain}
        </a>
        <button type="button" onClick={() => turn(1)} aria-label={t(lang, 'show.next')}>
          <MdChevronRight />
        </button>
      </div>
    </div>
  );
}
