'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import { SITES, TRADES, pick } from '@/lib/landingData';
import { t } from '@/lib/landingCopy';

// One block of the street per trade, so neighbours sell related things.
const STREET = TRADES.flatMap((tr) => SITES.filter((s) => s.trade === tr.id));

// Neighbours are painted differently, like a real row of kedai: [facade, its height at 700 wide, lightbox, lettering].
const FACADES = [
  ['n-a', 981, '#e0137f', '#ffffff'],
  ['n-b', 990, '#ffd60a', '#b3001b'],
  ['n-c', 1015, '#d3121f', '#ffffff'],
  ['n-d', 999, '#ffffff', '#12329c'],
];

/**
 * The portfolio as a row of Malaysian shoplots at night. Each facade has real holes
 * for its window and signboard; the client's site shows through the window.
 */
export default function ShopStreet({ lang }) {
  const ref = useRef(null);
  const torchRef = useRef(null);
  const drag = useRef(null);

  const walk = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.7, behavior: 'smooth' });
  const goTo = (id) => {
    const el = ref.current;
    const shop = el?.querySelector(`[data-trade="${id}"]`);
    if (shop) el.scrollTo({ left: shop.offsetLeft - 24, behavior: 'smooth' });
  };

  // Warm torchlight follows the mouse, and the mouse can drag the street along.
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    torchRef.current.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px)`;
    const d = drag.current;
    if (!d?.down) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 6) d.moved = true;
    if (d.moved) ref.current.scrollLeft = d.left - dx;
  };

  return (
    <>
      <div className="lp-wrap lp-street-bar">
        <div className="lp-chips">
          {TRADES.map((tr) => (
            <button key={tr.id} type="button" className="lp-chip" onClick={() => goTo(tr.id)}>
              {pick(tr.label, lang)}
            </button>
          ))}
        </div>
        <div className="lp-street-ctl">
          <button type="button" className="lp-round" onClick={() => walk(-1)} aria-label={t(lang, 'show.prev')}>
            <MdChevronLeft />
          </button>
          <button type="button" className="lp-round" onClick={() => walk(1)} aria-label={t(lang, 'show.next')}>
            <MdChevronRight />
          </button>
        </div>
      </div>

      <div className="lp-scene" onPointerMove={onMove} onPointerUp={() => drag.current && (drag.current.down = false)} onPointerLeave={() => drag.current && (drag.current.down = false)}>
        <div className="lp-sky" aria-hidden="true" />
        <div
          className="lp-street"
          ref={ref}
          tabIndex={0}
          role="region"
          aria-label={t(lang, 'street.title')}
          onDragStart={(e) => e.preventDefault()}
          onPointerDown={(e) => {
            if (e.pointerType === 'mouse' && e.button === 0)
              drag.current = { x: e.clientX, left: ref.current.scrollLeft, down: true, moved: false };
          }}
          onClickCapture={(e) => {
            if (!drag.current?.moved) return;
            e.preventDefault(); // it was a drag, not a visit
            drag.current = null;
          }}
        >
          <div className="lp-street-row">
            <span className="lp-road" />
            {STREET.map((site, i) => {
              const [facade, h, board, ink] = FACADES[i % FACADES.length];
              return (
                <a
                  key={site.domain}
                  className="lp-shop"
                  data-trade={site.trade}
                  style={{ '--board': board, '--ink': ink }}
                  href={`https://${site.domain}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="lp-shop-in">
                    <span className="lp-shop-win">
                      <Image
                        src={`/work/s/${site.domain}.webp`}
                        alt={`${site.name} website`}
                        width={1120}
                        height={700}
                        loading="eager"
                        fetchPriority="low"
                        unoptimized
                      />
                    </span>
                    <span className="lp-shop-sign">{site.name}</span>
                    <Image
                      className="lp-shop-face"
                      src={`/street/${facade}.webp`}
                      alt=""
                      width={700}
                      height={h}
                      loading="eager"
                      fetchPriority="low"
                      unoptimized
                    />
                  </span>
                  <span className="lp-shop-dom">{site.domain}</span>
                </a>
              );
            })}
          </div>
        </div>
        <div className="lp-torch" ref={torchRef} aria-hidden="true" />
      </div>
    </>
  );
}
