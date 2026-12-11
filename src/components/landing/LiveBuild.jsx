'use client';

import { useEffect, useRef, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { CTA_LINK, WHATSAPP_NUMBER, TRADES, FEATURES, PACKAGES, pick } from '@/lib/landingData';
import { t } from '@/lib/landingCopy';
import SentenceBuilder from './SentenceBuilder';
import SitePreview from './SitePreview';

/** The message the visitor sends us, their whole build in a few lines. */
export function buildSpec({ trade, feats, pkg, lang }) {
  const picked = FEATURES.filter((f) => feats[f.id]).map((f) => pick(f.label, lang));
  return [
    t(lang, 'spec.head'),
    `${t(lang, 'spec.business')}: ${pick(trade.label, lang)}`,
    `${t(lang, 'spec.package')}: ${pkg.name} (${pkg.price})`,
    `${t(lang, 'spec.timeline')}: ${pick(pkg.timeline, lang)}`,
    `${t(lang, 'spec.needs')}: ${picked.length ? picked.join(', ') : '-'}`,
  ].join('\n');
}

/**
 * The visitor finishes a sentence about their business; the preview draws the
 * site and a paper receipt adds it up. State lives in LandingClient so the
 * packages and timeline follow the same choices.
 */
export default function LiveBuild({ lang, tradeId, setTradeId, feats, setFeats, tier }) {
  const trade = TRADES.find((x) => x.id === tradeId) || TRADES[0];
  const pkg = PACKAGES[tier];
  const picked = FEATURES.filter((f) => feats[f.id]);
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const flash = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2200);
  };

  const spec = buildSpec({ trade, feats, pkg, lang });
  const sendHref = WHATSAPP_NUMBER
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(spec)}`
    : CTA_LINK;

  const copySpec = async () => {
    try {
      await navigator.clipboard.writeText(spec);
      flash(t(lang, 'ro.copied'));
    } catch {
      flash(t(lang, 'ro.copyFail'));
    }
  };

  return (
    <>
      <SentenceBuilder
        lang={lang}
        tradeId={tradeId}
        setTradeId={setTradeId}
        feats={feats}
        setFeats={setFeats}
      />

      <div className="lp-bench">
        <SitePreview trade={trade} feats={feats} lang={lang} />

        <div className="lp-slip">
          <div className="lp-receipt" aria-live="polite">
            <div className="lp-rc-head">
              <b>Juruweb Studio</b>
              <span>{pick(trade.label, lang)}</span>
            </div>
            <ul>
              {picked.map((f) => (
                <li key={f.id}>{pick(f.label, lang)}</li>
              ))}
            </ul>
            <dl>
              <div>
                <dt>{t(lang, 'spec.package')}</dt>
                <dd>{pkg.name}</dd>
              </div>
              <div>
                <dt>{t(lang, 'ro.time')}</dt>
                <dd>{pick(pkg.timeline, lang)}</dd>
              </div>
              <div>
                <dt>{t(lang, 'ro.rev')}</dt>
                <dd>{pick(pkg.revisions, lang)}</dd>
              </div>
            </dl>
            <div className="lp-rc-total">
              <span>{t(lang, 'rc.total')}</span>
              <strong className="lp-ro-price" key={tier}>
                {pkg.price}
              </strong>
            </div>
          </div>
          <div className="lp-ro-acts">
            <a className="lp-btn lp-btn--wa" href={sendHref} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp />
              <span>{t(lang, 'ro.send')}</span>
            </a>
            <button className="lp-btn lp-btn--line" type="button" onClick={copySpec}>
              {t(lang, 'ro.copy')}
            </button>
          </div>
        </div>
      </div>

      <div className={`lp-toast ${toast ? 'is-on' : ''}`} role="status">
        {toast}
      </div>
    </>
  );
}
