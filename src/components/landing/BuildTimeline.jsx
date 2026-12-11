'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PACKAGES, pick } from '@/lib/landingData';
import { t } from '@/lib/landingCopy';

const STAGES = ['c1', 'c2', 'c3', 'c4'];
const CONFETTI = Array.from({ length: 26 }, (_, i) => i);

/** Drag through the working days and watch the shop go from empty lot to open. */
export default function BuildTimeline({ lang, tier }) {
  const [own, setOwn] = useState(null);
  const [day, setDay] = useState(4);
  const chosen = own ?? tier;
  const pkg = PACKAGES[chosen];
  const d = Math.min(day, pkg.days);
  const [plan, build] = pkg.split;
  const done = d >= pkg.days;
  const progress = (d - plan) / build;
  const stage = done ? 3 : progress <= 0 ? 0 : progress <= 0.5 ? 1 : 2;
  const phase = d <= plan ? 1 : d <= plan + build ? 2 : 3;

  return (
    <div className="lp-lot14">
      <div className="lp-lot14-art">
        {STAGES.map((name, i) => (
          <Image
            key={name}
            src={`/street/${name}.webp`}
            alt=""
            width={900}
            height={900}
            sizes="(max-width: 900px) 92vw, 580px"
            className={i === stage ? 'is-on' : undefined}
          />
        ))}
        {done &&
          CONFETTI.map((i) => (
            <i
              key={i}
              className="lp-conf"
              style={{
                '--x': `${((i * 37) % 100) - 50}`,
                '--y': `${-30 - ((i * 53) % 60)}`,
                '--r': `${(i * 97) % 720}deg`,
                '--c': ['#ff66c4', '#ffd58a', '#4fe3d0', '#fff'][i % 4],
                animationDelay: `${(i % 6) * 40}ms`,
              }}
            />
          ))}
      </div>
      <div className="lp-lot14-ctl">
        <div className="lp-chips">
          {PACKAGES.map((p, i) => (
            <button key={p.name} type="button" className="lp-chip" aria-pressed={i === chosen} onClick={() => setOwn(i)}>
              {p.name}
            </button>
          ))}
        </div>
        <div className="lp-day" aria-live="polite">
          <strong>{t(lang, 'tl.day').replace('#', d)}</strong>
          <h4>{t(lang, `proc.${phase}.t`)}</h4>
          <p>{t(lang, `tl.${phase}`)}</p>
        </div>
        <input
          type="range"
          className="lp-range"
          min="0"
          max={pkg.days}
          value={d}
          onChange={(e) => setDay(Number(e.target.value))}
          style={{ '--p': `${(d / pkg.days) * 100}%` }}
          aria-label={t(lang, 'tl.sub')}
        />
        <div className="lp-range-ends">
          <span>{t(lang, 'tl.day').replace('#', 0)}</span>
          <span>{pick(pkg.timeline, lang)}</span>
        </div>
        <p className="lp-note">{t(lang, 'g.note')}</p>
      </div>
    </div>
  );
}
