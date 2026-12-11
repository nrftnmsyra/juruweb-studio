'use client';

import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa';
import { MdCheck } from 'react-icons/md';
import { CTA_LINK, FEATURES, MATRIX, PACKAGES, pick } from '@/lib/landingData';
import { t } from '@/lib/landingCopy';

const ART = [
  ['k-stall', 700, 730],
  ['k-shop', 700, 1006],
  ['k-tower', 820, 957],
];

// The building turns a little toward the pointer. Mouse only; touch leaves it square.
const tilt = (e) => {
  if (e.pointerType !== 'mouse') return;
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 22}deg`);
  e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -10}deg`);
};
const untilt = (e) => {
  e.currentTarget.style.removeProperty('--ry');
  e.currentTarget.style.removeProperty('--rx');
};

/** Packages as three shops standing on one pavement: the bigger the package, the bigger the shop. */
export default function PackageShops({ lang, tier }) {
  return (
    <div className="lp-lots">
      {PACKAGES.map((p, i) => (
        <article className={`lp-lot ${i === tier ? 'is-pick' : ''}`} key={p.name}>
          <div className={`lp-lot-art lp-lot-art--${i}`} onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="lp-lot-b">
              <Image src={`/street/${ART[i][0]}.webp`} alt="" width={ART[i][1]} height={ART[i][2]} sizes="400px" />
              {i > 0 && <span aria-hidden="true">{t(lang, 'pk.sign')}</span>}
            </div>
          </div>
          <div className="lp-lot-body">
            {i === tier && <span className="lp-mx-flag">{t(lang, 'price.yourBuild')}</span>}
            <h4>
              {t(lang, `pk.${i}`)} <small>{p.name}</small>
            </h4>
            <div className="lp-lot-price">{p.price}</div>
            <p>{pick(p.sub, lang)}</p>
            <ul>
              {i > 0 && (
                <li className="lp-lot-plus">
                  {t(lang, 'pk.plus')} {PACKAGES[i - 1].name}
                </li>
              )}
              {[
                // Standard's page type is already in its feature list.
                ...(i === 1 ? [] : [pick(MATRIX[0].cells[i], lang)]),
                ...FEATURES.filter((f) => f.tier === i).map((f) => pick(f.label, lang)),
                pick(p.revisions, lang),
                pick(p.timeline, lang),
              ].map((x) => (
                <li key={x}>
                  <MdCheck />
                  {x}
                </li>
              ))}
            </ul>
            <a className="lp-btn lp-btn--wa" href={CTA_LINK} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp />
              <span>
                {t(lang, 'price.choose')} {p.name}
              </span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
