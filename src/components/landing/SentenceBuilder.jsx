'use client';

import { Fragment, useEffect, useLayoutEffect, useRef } from 'react';
import { MdAdd, MdClose } from 'react-icons/md';
import { TRADES, FEATURES, pick } from '@/lib/landingData';
import { t } from '@/lib/landingCopy';

const TILT = [-3, 2, -1.5, 3, -2.5, 1.5, -2, 2.5];

/** Labels are written as headings; inside a sentence they drop their capital, brand names aside. */
const inline = (label) =>
  label.replace(/\p{Lu}\p{L}*/gu, (w) => (/^(Google|Maps|WhatsApp|Ads)$/.test(w) ? w : w.toLowerCase()));

/**
 * A sentence with loose words, like fridge magnets. Tap a word (or drag it with
 * a mouse) to drop it into the sentence; tap it again to take it out.
 */
export default function SentenceBuilder({ lang, tradeId, setTradeId, feats, setFeats }) {
  const rootRef = useRef(null);
  const lineRef = useRef(null);
  const before = useRef(null); // tile positions just before a change, so each can fly to its new place
  const trayRef = useRef(null);
  const moved = useRef('');
  const drag = useRef(null);

  const remember = (id) => {
    before.current = new Map(
      [...rootRef.current.querySelectorAll('[data-w]')].map((el) => [el.dataset.w, el.getBoundingClientRect()])
    );
    moved.current = id;
  };

  useLayoutEffect(() => {
    const old = before.current;
    if (!old) return;
    before.current = null;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = [...rootRef.current.querySelectorAll('[data-w]')];
    const now = els.map((el) => el.getBoundingClientRect());
    els.forEach((el, i) => {
      const a = old.get(el.dataset.w);
      const dx = a ? a.left - now[i].left : 0;
      const dy = a ? a.top - now[i].top : 0;
      if (calm || (!dx && !dy)) return;
      const hero = el.dataset.w === moved.current;
      el.animate([{ transform: `translate(${dx}px, ${dy}px)${hero ? ' scale(1.12)' : ''}` }, { transform: 'none' }], {
        duration: hero ? 520 : 320,
        easing: 'cubic-bezier(0.2, 0.9, 0.25, 1.1)',
      });
    });
    els.find((el) => el.dataset.w === moved.current)?.focus({ preventScroll: true });
  }, [tradeId, feats]);

  // The loose words hop: once when they first come into view, and whenever the empty slot is tapped.
  const hop = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    trayRef.current.querySelectorAll('[data-w]').forEach((el, i) => {
      el.animate([{ translate: '0 0' }, { translate: '0 -14px' }, { translate: '0 0' }], {
        duration: 420,
        delay: i * 70,
        easing: 'ease-out',
      });
    });
  };

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        hop();
        io.disconnect();
      },
      { threshold: 0.6 }
    );
    io.observe(trayRef.current);
    return () => io.disconnect();
  }, []);

  const act = (kind, id) => {
    if (kind === 'trade' && id === tradeId) return;
    remember(`${kind}-${id}`);
    if (kind === 'trade') setTradeId(id);
    else setFeats((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const word = (kind, item, inLine, i = 0) => {
    const id = `${kind}-${item.id}`;
    const label = pick(item.label, lang);
    return (
      <button
        key={id}
        id={kind === 'feat' ? id : `trade-${item.id}`}
        data-w={id}
        type="button"
        className={`lp-mag lp-mag--${kind} ${inLine ? 'is-in' : ''}`}
        style={inLine ? undefined : { rotate: `${TILT[i % TILT.length]}deg` }}
        aria-pressed={inLine}
        onClick={() => {
          if (drag.current?.done) {
            drag.current = null;
            return;
          }
          act(kind, item.id);
        }}
        onPointerDown={(e) => {
          drag.current = null;
          if (inLine || e.pointerType !== 'mouse' || e.button !== 0) return;
          drag.current = { x: e.clientX, y: e.clientY, done: false };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
          const dx = e.clientX - d.x;
          const dy = e.clientY - d.y;
          if (!d.done && Math.hypot(dx, dy) < 6) return;
          d.done = true;
          e.currentTarget.classList.add('is-drag');
          e.currentTarget.style.translate = `${dx}px ${dy}px`;
          const r = lineRef.current.getBoundingClientRect();
          lineRef.current.classList.toggle(
            'is-over',
            e.clientX > r.left && e.clientX < r.right + 10 && e.clientY > r.top - 30 && e.clientY < r.bottom + 30
          );
        }}
        onPointerUp={(e) => {
          const el = e.currentTarget;
          if (!drag.current?.done) return;
          const over = lineRef.current.classList.contains('is-over');
          if (over) act(kind, item.id);
          else {
            el.animate([{ translate: el.style.translate }, { translate: '0 0' }], { duration: 250, easing: 'ease-out' });
          }
          lineRef.current.classList.remove('is-over');
          el.classList.remove('is-drag');
          el.style.translate = '';
        }}
      >
        {!inLine && kind === 'feat' && <MdAdd />}
        {inLine ? inline(label) : label}
        {inLine && kind === 'feat' && <MdClose />}
      </button>
    );
  };

  const picked = FEATURES.filter((f) => feats[f.id]);
  const loose = FEATURES.filter((f) => !feats[f.id]);
  const trade = TRADES.find((x) => x.id === tradeId) || TRADES[0];

  return (
    <div className="lp-poem" ref={rootRef}>
      <div className="lp-line" ref={lineRef}>
        {t(lang, 'say.1')} {word('trade', trade, true)}
        {t(lang, 'say.mid')}{' '}
        {picked.map((f, i) => (
          <Fragment key={f.id}>
            {/* The comma stays glued to its word, never alone at a line start. */}
            <span className="lp-glue">
              {word('feat', f, true)}
              {i === picked.length - 1 ? t(lang, 'say.end') : i < picked.length - 2 && t(lang, 'say.sep')}
            </span>
            {i === picked.length - 2 ? ` ${t(lang, 'say.and')} ` : ' '}
          </Fragment>
        ))}
        {loose.length > 0 && (
          <button
            type="button"
            className="lp-slot"
            onClick={() => {
              trayRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
              hop();
            }}
          >
            <MdAdd />
            {t(lang, 'say.add')}
          </button>
        )}
      </div>

      <div className="lp-tray" ref={trayRef}>
        <div role="group" aria-label={t(lang, 'say.trades')}>
          <strong>{t(lang, 'say.trades')}</strong>
          {TRADES.filter((x) => x.id !== tradeId).map((x, i) => word('trade', x, false, i))}
        </div>
        {loose.length > 0 && (
          <div role="group" aria-label={t(lang, 'say.feats')}>
            <strong>{t(lang, 'say.feats')}</strong>
            {loose.map((f, i) => word('feat', f, false, i + 3))}
          </div>
        )}
      </div>
    </div>
  );
}
