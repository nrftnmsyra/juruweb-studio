'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Outfit } from 'next/font/google';
import { FaWhatsapp } from 'react-icons/fa';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';

import {
  CTA_LINK,
  ADDONS,
  REVIEWS,
  LANGS,
  pick,
  DEFAULT_FEATURES,
  tierFor,
} from '@/lib/landingData';
import { t } from '@/lib/landingCopy';

import OfferBar from './landing/OfferBar';
import HeroShowcase from './landing/HeroShowcase';
import LiveBuild from './landing/LiveBuild';
import ShopStreet from './landing/ShopStreet';
import PackageShops from './landing/PackageShops';
import WhichOne from './landing/WhichOne';
import PackageMatrix from './landing/PackageMatrix';
import BuildTimeline from './landing/BuildTimeline';

// Headings. Body copy is Source Sans 3, already loaded by the root layout.
const outfit = Outfit({ subsets: ['latin'], variable: '--lp-font-display', display: 'swap' });

/** Thin progress line pinned to the top of the viewport. */
function useScrollRail(ref) {
  useEffect(() => {
    let queued = false;
    const paint = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      queued = false;
    };
    const onScroll = () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(paint);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    paint();
    return () => window.removeEventListener('scroll', onScroll);
  }, [ref]);
}

/**
 * Adds `cls` to a section until it scrolls in, for one-off entrances (the roller
 * shutter, the lit windows). Set from here, so everything is visible without it.
 */
function useEntrance(ref, cls, threshold) {
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    el.classList.add(cls);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.remove(cls);
        io.disconnect();
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, cls, threshold]);
}

/** The key swings toward the pointer and settles with the CSS transition's overshoot. */
const swingKey = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  e.currentTarget.style.setProperty('--swing', `${x * -34}deg`);
};

export default function LandingClient() {
  const [lang, setLang] = useState('en');
  const [tradeId, setTradeId] = useState('rental');
  const [feats, setFeats] = useState(DEFAULT_FEATURES);

  const railRef = useRef(null);
  useScrollRail(railRef);
  const ctaRef = useRef(null);
  const facadeRef = useRef(null);
  // The shop's shutter: up once its front passes mid-screen, back down when you scroll away above it.
  useEffect(() => {
    const el = ctaRef.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const io = new IntersectionObserver(([entry]) => el.classList.toggle('is-shut', !entry.isIntersecting), {
      rootMargin: '0px 0px -45% 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEntrance(facadeRef, 'is-dark', 0.15);
  // Juju leans in from the screen edge while the prices are on screen.
  const priceRef = useRef(null);
  const sideRef = useRef(null);
  useEffect(() => {
    const el = priceRef.current;
    const cat = sideRef.current;
    if (!el || !cat) return undefined;
    const io = new IntersectionObserver(([entry]) => cat.classList.toggle('is-on', entry.isIntersecting), {
      rootMargin: '-30% 0px -30% 0px',
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const tier = useMemo(() => tierFor(feats), [feats]);
  const tr = useCallback((key) => t(lang, key), [lang]);

  return (
    <div className={`lp ${outfit.variable}`} lang={lang}>
      <div className="lp-rail" ref={railRef} />
      <OfferBar lang={lang} />

      <header className="lp-nav">
        <div className="lp-wrap lp-nav-in">
          <Link href="/" className="lp-brand">
            <Image
              src="/light-bg-logo.png"
              alt="Juruweb Studio"
              width={132}
              height={38}
              style={{ objectFit: 'contain' }}
              priority
            />
          </Link>

          <nav className="lp-nav-links">
            <a href="#work">{tr('nav.work')}</a>
            <a href="#pricing">{tr('nav.pricing')}</a>
            <a href="#timeline">{tr('nav.timeline')}</a>
            <a href="#reviews">{tr('nav.reviews')}</a>
          </nav>

          <div className="lp-langs" role="group" aria-label={tr('nav.lang')}>
            {LANGS.map(([code, label]) => (
              <button
                key={code}
                id={`lang-${code}`}
                type="button"
                className="lp-lang"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
              >
                {label}
              </button>
            ))}
          </div>

          <a
            className="lp-btn lp-btn--wa lp-btn--sm lp-nav-cta"
            href={CTA_LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp />
            <span>{tr('nav.cta')}</span>
          </a>
        </div>
      </header>

      <main id="top">
        <section className="lp-hero">
          <div className="lp-wrap lp-hero-in">
            <h1 className="lp-hero-title">{tr('hero.title')}</h1>
            <h2 className="lp-hero-sub">{tr('hero.sub')}</h2>
            <div className="lp-hero-acts">
              <a className="lp-btn lp-btn--wa" href={CTA_LINK} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp />
                <span>{tr('hero.cta')}</span>
              </a>
              <a className="lp-btn lp-btn--line" href="#build">
                {tr('hero.try')}
              </a>
            </div>
          </div>
          <HeroShowcase lang={lang} />
          <Image className="lp-juju-hero" src="/brand/juju-tepi-kiri.webp" alt="" width={360} height={839} priority unoptimized />
        </section>

        <section className="lp-sec lp-work" id="work">
          <div className="lp-wrap lp-head">
            <h3>{tr('street.title')}</h3>
            <p>{tr('street.sub')}</p>
          </div>
          <ShopStreet lang={lang} />
        </section>

        <section className="lp-sec lp-build" id="build">
          <div className="lp-wrap">
            <div className="lp-head">
              <h3>{tr('build.title')}</h3>
              <p>{tr('build.sub')}</p>
            </div>
            <LiveBuild
              lang={lang}
              tradeId={tradeId}
              setTradeId={setTradeId}
              feats={feats}
              setFeats={setFeats}
              tier={tier}
            />
          </div>
        </section>

        <section className="lp-sec lp-price" id="pricing" ref={priceRef}>
          <div className="lp-wrap">
            <div className="lp-head">
              <h3>{tr('pk.title')}</h3>
              <p>{tr('pk.sub')}</p>
            </div>
            <PackageShops lang={lang} tier={tier} />

            <details className="lp-more">
              <summary>{tr('pk.all')}</summary>
              <PackageMatrix lang={lang} tier={tier} />
              <div className="lp-addons">
                <h4>{tr('addons.title')}</h4>
                <div className="lp-addon-list">
                  {ADDONS.map((a) => (
                    <div className="lp-addon" key={a.label.en}>
                      <span>{pick(a.label, lang)}</span>
                      <strong>{pick(a.price, lang)}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </details>
            <p className="lp-terms">{tr('terms')}</p>
          </div>
        </section>

        <section className="lp-sec lp-time" id="timeline">
          <div className="lp-wrap">
            <div className="lp-head">
              <h3>{tr('tl.title')}</h3>
              <p>{tr('tl.sub')}</p>
            </div>
            <BuildTimeline lang={lang} tier={tier} />
          </div>
        </section>

        <section className="lp-sec lp-own" onPointerMove={swingKey}>
          <div className="lp-wrap lp-own-in">
            <div className="lp-own-say">
              <h3>{tr('own.title')}</h3>
              <p>{tr('band.sub')}</p>
            </div>
            <div className="lp-keys">
              <Image className="lp-key" src="/street/wkey.webp" alt="" width={460} height={745} sizes="260px" />
              <dl className="lp-tag">
                <dt className="lp-tag-t">{tr('own.deed')}</dt>
                {[
                  ['own.who', 'own.you'],
                  ['Domain', 'own.name'],
                  ['Hosting', 'own.name'],
                  ['own.when', 'own.day'],
                ].map(([a, b]) => (
                  <div key={a}>
                    <dt>{a.includes('.') ? tr(a) : a}</dt>
                    <dd>{tr(b)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="lp-sec lp-ways" id="ways">
          <div className="lp-wrap">
            <div className="lp-head">
              <h3>{tr('ways.title')}</h3>
              <p>{tr('ways.sub')}</p>
            </div>
            <WhichOne lang={lang} />
          </div>
        </section>

        <section className="lp-sec lp-rev" id="reviews">
          <div className="lp-wrap">
            <div className="lp-head">
              <h3>{tr('rev.title')}</h3>
              <div className="lp-rev-ctl">
                {[
                  [-1, 'show.prev', MdChevronLeft],
                  [1, 'show.next', MdChevronRight],
                ].map(([dir, label, Icon]) => (
                  <button
                    key={label}
                    type="button"
                    className="lp-round"
                    aria-label={tr(label)}
                    onClick={() =>
                      facadeRef.current.scrollBy({ left: dir * facadeRef.current.clientWidth * 0.64, behavior: 'smooth' })
                    }
                  >
                    <Icon />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="lp-wrap lp-bldg">
            <div className="lp-roof" aria-hidden="true" />
            <div className="lp-facade" ref={facadeRef} tabIndex={0} role="region" aria-label={tr('rev.title')}>
              {REVIEWS.map((r) => (
                <blockquote className="lp-win" key={r.quoteKey}>
                  <div className="lp-win-in">
                    <p>{tr(r.quoteKey)}</p>
                    <cite>
                      {r.name}, {r.role}
                    </cite>
                  </div>
                  <Image src="/street/wframe.webp" alt="" width={700} height={449} sizes="420px" />
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        {/* Ground floor of the same building: the reviews are its upstairs windows. */}
        <section className="lp-cta" ref={ctaRef}>
          <div className="lp-wrap lp-bldg">
            <Image className="lp-board" src="/street/signboard.webp" alt="Juruweb Studio" width={2000} height={466} unoptimized />
            <div className="lp-ground">
              <Image className="lp-pillar" src="/street/pillar.webp" alt="" width={240} height={1057} unoptimized />
              <div className="lp-bay">
                <div className="lp-invite">
                  <div className="lp-cta-sign" aria-hidden="true">
                    {tr('tl.open')}
                  </div>
                  <h3>{tr('cta.title')}</h3>
                </div>
                <div className="lp-contact">
                  <p>{tr('cta.body')}</p>
                  <a className="lp-btn lp-btn--wa" href={CTA_LINK} target="_blank" rel="noopener noreferrer">
                    <FaWhatsapp />
                    <span>{tr('cta.button')}</span>
                  </a>
                </div>
                <Image className="lp-juju-peek" src="/brand/juju-intai.webp" alt="" width={640} height={263} unoptimized />
                <div className="lp-shutter" aria-hidden="true" />
              </div>
              <Image className="lp-pillar" src="/street/pillar.webp" alt="" width={240} height={1057} unoptimized />
              <Image className="lp-pots" src="/street/pots.webp" alt="" width={520} height={492} unoptimized />
            </div>
            <div className="lp-step" aria-hidden="true" />
          </div>
        </section>
      </main>

      <Image ref={sideRef} className="lp-juju-side" src="/brand/juju-tepi.webp" alt="" width={360} height={839} unoptimized />

      <footer className="lp-foot">
        <div className="lp-wrap lp-foot-in">
          <p>
            <strong>{tr('foot.copy')}</strong>
            {tr('foot.line')}
          </p>
          <nav>
            <a href="#pricing">{tr('nav.pricing')}</a>
            <a href={CTA_LINK} target="_blank" rel="noopener noreferrer">
              {tr('foot.contact')}
            </a>
            <Link href="/login">{tr('foot.admin')}</Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
