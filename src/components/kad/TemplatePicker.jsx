'use client';

import { translator } from './languages';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa';
import { MdArrowForward, MdCheck, MdClose, MdInfo, MdZoomIn } from 'react-icons/md';
import OpeningVideo from './OpeningVideo';
import { TEMPLATES, PACKAGES, BOARD_PRICE, orderLink } from '@/lib/kadDigital';

const src = (t, c) => `/kad-digital/${t.id}-${c.id}.webp`;

export default function TemplatePicker({ children, lang }) {
  const tr = translator(lang);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState({});
  const [plan, setPlan] = useState(PACKAGES[0]);
  const [board, setBoard] = useState(false);
  const [custom, setCustom] = useState(false);
  const dialog = useRef(null);
  const [zoom, setZoom] = useState(false);   // the card's video only loads while the zoom is open
  const touch = useRef(null);
  const tpl = TEMPLATES[index];
  const colourOf = (t) => t.colours[picked[t.id] ?? 0];
  const colour = colourOf(tpl);
  const move = (step) => setIndex((i) => (i + step + TEMPLATES.length) % TEMPLATES.length);

  // Fetch the other colours of the card in the middle while the guest looks, so a colour tap shows at once.
  useEffect(() => {
    const t = TEMPLATES[index];
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 300));
    idle(() => t.colours.forEach((c) => { new window.Image().src = src(t, c); }));
  }, [index]);
  const included = plan.id === 'penuh';
  const extra = custom && plan.custom;
  const total = plan.price + (board && !included ? BOARD_PRICE : 0) + (extra || 0);
  const choice = `${tpl.name} · ${tr(colour.name)}`;
  const message = lang === 'zh' ? [
    `你好！我想订购 Aksara 电子喜帖（${plan.name}）。`,
    included ? '专属设计，含迎宾牌。' : `款式和颜色：${choice}。`,
    !included && board && '加购迎宾牌设计。',
    extra && '需要调整设计。',
    `总计 RM${total}。`,
  ].filter(Boolean).join('') : lang === 'en' ? [
    `Hi Juruweb! I’d like to order an Aksara invitation, ${plan.name}.`,
    included ? 'Bespoke design with welcome sign.' : `Design and colour: ${choice}.`,
    !included && board && 'Add a welcome sign design.',
    extra && 'Include customisation.',
    `Total RM${total}.`,
  ].filter(Boolean).join(' ') : [
    `Hi Juruweb! Saya nak tempah kad Aksara, ${plan.name}.`,
    included ? 'Rekaan khas termasuk welcome board.' : `Template ${tpl.name} warna ${tr(colour.name)}.`,
    !included && board && 'Tambah design welcome board.',
    extra && 'Tambah custom.',
    `Jumlah RM${total}.`,
  ].filter(Boolean).join(' ');

  return (
    <>
      <section className="kd-pick" id="template" style={{ '--tint': colour.bg }}>
        <div className="kd-wrap kd-gallery-head">
          <div>
            <h2>{tr('Koleksi jemputan')}</h2>
            <p className="kd-lead">{tr('Leret untuk tengok design lain. Tekan kad tengah untuk melihat butirannya.')}</p>
          </div>
        </div>
        <div className="kd-stage"
          onTouchStart={(e) => { touch.current = e.touches[0]; }}
          onTouchEnd={(e) => {
            if (!touch.current) return;
            const dx = e.changedTouches[0].clientX - touch.current.clientX;
            const dy = e.changedTouches[0].clientY - touch.current.clientY;
            if (Math.abs(dx) > Math.max(42, Math.abs(dy))) move(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          {TEMPLATES.map((t, i) => {
            const n = TEMPLATES.length;
            const offset = (i - index + n + 2) % n - 2;
            if (offset > 2) return null;
            return (
              <button type="button" key={t.id} className="kd-card"
                style={{ '--offset': offset, '--depth': Math.abs(offset) }}
                aria-label={offset ? `${tr('Pilih')} ${t.name}` : `${tr('Besarkan')} ${choice}`}
                onClick={() => { if (offset) setIndex(i); else { setZoom(true); dialog.current.showModal(); } }}>
                <Image src={src(t, colourOf(t))} alt="" width={720} height={1280} unoptimized draggable={false} />
                {!offset && <MdZoomIn />}
              </button>
            );
          })}
        </div>
        <div className="kd-wrap kd-tools">
          <h3 aria-live="polite">{tpl.name} <span>{tr(colour.name)}</span></h3>
          {tpl.colours.length > 1 && <fieldset className="kd-cols" aria-label={tr('Warna')}>
            {tpl.colours.map((c, i) => (
              <label key={c.id} className="kd-col" style={{ '--dot': c.dot }}>
                <input type="radio" name="warna" aria-label={tr(c.name)} checked={c === colour}
                  onChange={() => setPicked((p) => ({ ...p, [tpl.id]: i }))} />
                <MdCheck aria-hidden="true" />
              </label>
            ))}
          </fieldset>}
          <a className="kd-btn kd-btn--wa" href="#pakej">{tr('Pilih pakej')}<MdArrowForward /></a>
        </div>
        <dialog ref={dialog} className="kd-zoom" aria-label={choice} onClick={() => dialog.current.close()} onClose={() => setZoom(false)}>
          <button type="button" aria-label={tr('Tutup')}><MdClose /></button>
          {zoom
            ? <video key={tpl.id} src={`/kad-digital/video/${tpl.id}.mp4`} poster={src(tpl, colour)} autoPlay muted loop playsInline
                aria-label={choice} onClick={(e) => e.stopPropagation()} />
            : <Image src={src(tpl, colour)} alt={choice} width={720} height={1280} unoptimized />}
        </dialog>
      </section>

      <section className="kd-sec kd-wrap kd-order" id="pakej">
        <div className="kd-product">
          {/* All three pictures load together, so tapping another package swaps at once. */}
          {PACKAGES.map((p) => (
            <Image key={p.id} src={p.img} alt={p === plan ? tr(p.alt) : ''} aria-hidden={p !== plan} data-on={p === plan}
              width={1122} height={1402} sizes="(max-width: 760px) 95vw, 530px" />
          ))}
        </div>
        <div className="kd-options">
          <h2>{tr('Sesuaikan pakej anda')}</h2>
          <p className="kd-lead">{included ? tr('Rekaan khas mengikut tema majlis anda.') : <>{choice} <a href="#template">{tr('Tukar rekaan')}</a></>}</p>
          {PACKAGES.map((p) => (
            <div key={p.id} className="kd-plan">
              <button type="button" aria-expanded={plan === p} onClick={() => setPlan(p)}>
                <span>{p.name}</span> RM{p.price}
              </button>
              {plan === p && <ul>{p.items.map((item) => <li key={item}><MdCheck />{tr(item)}</li>)}</ul>}
            </div>
          ))}
          <div className="kd-extras" id="welcome-board">
            {plan.custom && <label><input type="checkbox" checked={custom} onChange={(e) => setCustom(e.target.checked)} />{tr('Ubah suai rekaan')}<b>+RM{plan.custom}</b></label>}
            <label><input type="checkbox" disabled={included} checked={included || board} onChange={(e) => setBoard(e.target.checked)} />{tr('Rekaan welcome board')}<b>{included ? tr('Termasuk') : `+RM${BOARD_PRICE}`}</b></label>
            <details>
              <summary>{tr('Lihat contoh welcome board')}</summary>
              <Image src="/kad-digital/aksara-board.webp" alt={tr('Welcome board magnolia di hadapan pelamin')} width={1536} height={1024} sizes="520px" />
            </details>
            <small className="kd-note"><MdInfo aria-hidden="true" />{tr('Kos cetakan tidak termasuk.')}</small>
          </div>
          <a className="kd-btn kd-btn--wa" href={orderLink(message, lang)} target="_blank" rel="noopener noreferrer">
            <FaWhatsapp /> {tr('Tempah di WhatsApp')}<span aria-live="polite">RM{total}</span>
          </a>
        </div>
      </section>

      {children}

      <section className="kd-end" id="contoh">
        <div className="kd-wrap kd-end-in">
          <div className="kd-envelope" aria-hidden="true">
            <Image src={src(tpl, colour)} alt="" width={360} height={640} unoptimized />
            <div className="kd-pocket" />
            <div className="kd-seal" />
          </div>
          <div className="kd-confirm">
            <h2>{tr('Sedia untuk menjemput?')}</h2>
            <div className="kd-summary">
              <div>
                <strong>{plan.name}</strong>
                <p>{included ? tr('Rekaan khas') : choice}{extra ? tr(' + ubah suai') : ''}</p>
                {(board || included) && <p>{tr('Termasuk rekaan welcome board')}</p>}
              </div>
              <b>RM{total}</b>
            </div>
            <a className="kd-btn kd-send" href={orderLink(message, lang)} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" /> {tr('Tempah di WhatsApp')}<MdArrowForward aria-hidden="true" />
            </a>
            <div className="kd-links">
              <a href="#pakej">{tr('Ubah pilihan')}</a>
              <OpeningVideo id={tpl.id} name={tpl.name} poster={src(tpl, colour)} lang={lang} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
