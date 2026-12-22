'use client';

import { useState } from 'react';
import Image from 'next/image';
import { MdNorthEast, MdCheck } from 'react-icons/md';
import { FaWhatsapp } from 'react-icons/fa';
import { SITES, SITE_DESC, TRADES, CTA_LINK, pick } from '@/lib/landingData';
import { t } from '@/lib/landingCopy';

const CHECKS = ['show.c1', 'show.c2', 'show.c3', 'show.c4'];

// The showroom: one design on a laptop and a phone, the rest of its trade on a rail.
export default function ShopStreet({ lang }) {
  const [trade, setTrade] = useState('food');
  const [pickId, setPickId] = useState(null);
  const sites = SITES.filter((site) => site.trade === trade);
  const site = sites.find((s) => s.id === pickId) || sites[0];
  const label = pick(TRADES.find((tr) => tr.id === trade).label, lang);

  return (
    <div className="lp-wrap lp-show">
      <div className="lp-chips lp-show-chips">
        {TRADES.map((tr) => (
          <button
            key={tr.id}
            type="button"
            className="lp-chip"
            aria-pressed={trade === tr.id}
            onClick={() => { setTrade(tr.id); setPickId(null); }}
          >
            {pick(tr.label, lang)}
          </button>
        ))}
      </div>

      <div className="lp-show-main" aria-live="polite">
        <div className="lp-show-info" key={`i-${site.id}`}>
          <span className="lp-show-cat">{label}</span>
          <h4>{site.name}</h4>
          <p>{pick(SITE_DESC[site.id], lang)}</p>
          <ul>
            {CHECKS.map((k) => (
              <li key={k}><MdCheck aria-hidden="true" />{t(lang, k)}</li>
            ))}
          </ul>
          <div className="lp-show-acts">
            <a className="lp-show-btn lp-show-btn--visit" href={`https://${site.domain}/`} target="_blank" rel="noopener noreferrer">
              {t(lang, 'show.visit')} <MdNorthEast aria-hidden="true" />
            </a>
            <a className="lp-show-btn lp-show-btn--wa" href={CTA_LINK} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" /> {t(lang, 'show.want')}
            </a>
          </div>
          <span className="lp-show-dom">{site.domain}</span>
        </div>

        <div className="lp-show-stage" key={`s-${site.id}`} aria-hidden="true">
          <div className="lp-show-laptop">
            <div className="lp-show-screen">
              <Image src={`/work/lab/full/${site.id}-d.webp`} alt="" width={720} height={2925} unoptimized priority={trade === 'food' && site === sites[0]} />
            </div>
          </div>
          <div className="lp-show-phone">
            <div className="lp-show-screen">
              <Image src={`/work/lab/full/${site.id}-m.webp`} alt="" width={240} height={2400} unoptimized />
            </div>
          </div>
        </div>
      </div>

      <div className="lp-show-rail" role="group" aria-label={t(lang, 'show.rail')}>
        {sites.map((s) => (
          <button
            key={s.id}
            type="button"
            className="lp-show-thumb"
            aria-pressed={s.id === site.id}
            onClick={() => setPickId(s.id)}
          >
            <Image src={`/work/lab/${s.id}.webp`} alt="" width={1200} height={750} unoptimized />
            <span>{s.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
