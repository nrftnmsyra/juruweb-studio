'use client';

import { useState } from 'react';
import { MdCheck } from 'react-icons/md';
import { t } from '@/lib/landingCopy';

const WAYS = ['w1', 'w2', 'w3'];

/** Three honest answers: the visitor picks the sentence that sounds like them. */
export default function WhichOne({ lang }) {
  const [open, setOpen] = useState(2);
  const key = WAYS[open];

  return (
    <div className="lp-which">
      <div className="lp-which-qs">
        {WAYS.map((w, i) => (
          <button key={w} type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>
            <i aria-hidden="true">
              <MdCheck />
            </i>
            {t(lang, `${w}.q`)}
          </button>
        ))}
      </div>
      <div className="lp-which-a" key={key} aria-live="polite">
        <h4>{t(lang, `${key}.t`)}</h4>
        <p>{t(lang, `${key}.d`)}</p>
        <dl>
          <div>
            <dt>{t(lang, 'w.cost')}</dt>
            <dd>{open === 2 ? 'RM 699 – 1,499' : t(lang, `${key}.cost`)}</dd>
          </div>
          <div>
            <dt>{t(lang, 'w.time')}</dt>
            <dd>{t(lang, `${key}.time`)}</dd>
          </div>
          <div>
            <dt>{t(lang, 'w.own')}</dt>
            <dd>{t(lang, `${key}.own`)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
