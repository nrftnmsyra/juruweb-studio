'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  PiPhoneFill, PiCalendarBlankFill, PiCalendarCheckFill, PiMapPinFill, PiGiftFill,
  PiUsersThreeFill, PiHeartFill, PiCameraFill, PiHandWavingFill,
  PiCaretDownBold, PiArrowUpBold, PiWhatsappLogoFill, PiXBold,
} from 'react-icons/pi';
import { SiWaze } from 'react-icons/si';
import { translator } from '@/components/kad/languages';
import { orderLink } from '@/lib/kadDigital';
import Opening from './Opening';
import LanguageLinks from '@/components/kad/LanguageLinks';
import Countdown, { PenRing } from './Countdown';
import Gallery from './Gallery';
import Guestbook from './Guestbook';
import Wishlist from './Wishlist';
import { calmScroll, glideTo } from './scroll';
import WishPopup from './WishPopup';
import Music, { readyMusic, startMusic } from './Music';
import Petals from './Petals';

const song = '/kad-digital/lagu.mp3';

const links = [
  ['Hubungi', PiPhoneFill], ['Kalendar', PiCalendarBlankFill], ['RSVP', PiCalendarCheckFill],
  ['Lokasi', PiMapPinFill], ['Wishlist', PiGiftFill],
];
const schedule = [
  ['11:00', '11.00 pagi', 'Ketibaan tetamu', PiUsersThreeFill],
  ['12:30', '12.30 tengah hari', 'Ketibaan pengantin', PiHeartFill],
  ['14:00', '2.00 petang', 'Sesi bergambar', PiCameraFill],
  ['16:00', '4.00 petang', 'Majlis berakhir', PiHandWavingFill],
];
const samples = [
  ['aina', 'Aina & Faiz', 'Semoga rumah tangga kalian sentiasa dilimpahi kasih sayang.'],
  ['farah', 'Farah', 'Selamat pengantin baru! Jumpa nanti di majlis.'],
  ['hafiz', 'Hafiz', 'Tahniah! Semoga berkekalan hingga ke Jannah.'],
  ['maklong', 'Mak Long', 'Alhamdulillah, Mak Long doakan kalian bahagia selalu.'],
];

// Everything that floats in as it is scrolled to. Marked by script, so without it nothing stays hidden.
const revealed = '.invite-panel > :not(.keepsakes, .invite-schedule, dialog), .invite-schedule > li, .bingo > li';

// The keepsakes gather as one: each slides in from beyond the edge it is nearest to.
function gather(table) {
  const { offsetWidth: w, offsetHeight: h } = table;
  [...table.children].forEach((item, i) => {
    const x = item.offsetLeft - w / 2;
    const y = item.offsetTop - h / 2;
    const reach = Math.hypot(x, y);
    const push = reach > w * .1 ? Math.hypot(w, h) * .8 / reach : 0;
    item.style.setProperty('--from-x', `${x * push}px`);
    item.style.setProperty('--from-y', `${y * push}px`);
    item.style.setProperty('--spin', `${x < 0 ? -28 : 28}deg`);
    item.style.setProperty('--turn', i);
  });
  table.dataset.reveal = 'in';
}

function Attendance({ tr, name, reply, onSave }) {
  const [status, setStatus] = useState(reply?.status ?? 0);
  return (
    <form onSubmit={e => {
      e.preventDefault();
      const data = new FormData(e.currentTarget);
      onSave({
        name: data.get('guest').trim(), status, count: status ? 0 : Number(data.get('count')),
        side: data.get('side'), note: data.get('note').trim(),
      });
      e.currentTarget.closest('dialog').close();
      glideTo('rsvp');
    }}>
      <p>{tr('Sila jawab sebelum 13 Mac 2027.')}</p>
      <label>{tr('Nama tetamu')}
        <input name="guest" required pattern=".*\S.*" maxLength={60} defaultValue={name} />
      </label>
      <fieldset>
        <legend>{tr('Status kehadiran')}</legend>
        {['Hadir', 'Tak hadir'].map((text, i) => (
          <label key={text}>
            <input type="radio" name="status" checked={status === i} onChange={() => setStatus(i)} />
            {tr(text)}{status === i && <PenRing />}
          </label>
        ))}
      </fieldset>
      <div className="letter-row">
        <label>{tr('Pihak pengantin')}
          <select name="side" defaultValue={reply?.side ?? 'Kedua-duanya'}>
            {['Kedua-duanya', 'Pengantin perempuan', 'Pengantin lelaki'].map(s => <option key={s} value={s}>{tr(s)}</option>)}
          </select>
        </label>
        {!status && <label>{tr('Bilangan')}
          <input name="count" type="number" min="1" max="999" aria-label={tr('Bilangan tetamu termasuk anda')} defaultValue={reply?.count || 1} required />
        </label>}
      </div>
      <label>{tr('Ucapan (pilihan)')}<textarea name="note" rows="2" maxLength={500} defaultValue={reply?.note} /></label>
      <button className="invite-action">{tr('Hantar RSVP')}</button>
    </form>
  );
}

export default function RsvpDemo({ lang }) {
  const tr = translator(lang);
  const [name, setName] = useState('');
  const [reply, setReply] = useState(null);
  const [entries, setEntries] = useState([]);
  const [panel, setPanel] = useState('');
  const [opened, setOpened] = useState(false);
  const [section, setSection] = useState('majlis');
  const [leaving, setLeaving] = useState(false);
  const [asked, setAsked] = useState(false);
  const scroller = useRef(null);
  const modal = useRef(null);
  const audio = useRef(null);

  // The section crossing the middle of the screen decides the backdrop and whether the bar shows.
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      const current = entries.find(entry => entry.isIntersecting);
      if (current) setSection(current.target.id);
    }, { rootMargin: '-50% 0px -50% 0px' });
    scroller.current.querySelectorAll('section').forEach(section => observer.observe(section));
    // The cover's hands reach the bottom edge, so the bar waits until the next section rises past it.
    const next = new IntersectionObserver(([entry]) => setLeaving(entry.isIntersecting), { rootMargin: '0px 0px -12% 0px' });
    next.observe(scroller.current.querySelector('#butiran'));
    return () => { observer.disconnect(); next.disconnect(); };
  }, []);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach(({ target }, i) => {
        target.style.setProperty('--turn', i);
        target.dataset.reveal = 'in';
        observer.unobserve(target);
      });
    }, { rootMargin: '0px 0px -14% 0px' });
    const items = scroller.current.querySelectorAll(revealed);
    items.forEach(item => { item.dataset.reveal = 'wait'; observer.observe(item); });
    const table = scroller.current.querySelector('.keepsakes');
    const tableObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      gather(table);
      tableObserver.disconnect();
    }, { threshold: .45 });
    table.dataset.reveal = 'wait';
    tableObserver.observe(table);
    return () => {
      observer.disconnect();
      tableObserver.disconnect();
      [...items, table].forEach(item => { delete item.dataset.reveal; });
    };
  }, []);

  useEffect(() => calmScroll(scroller.current), []);

  // The page scrolls inside this element, so it needs focus for the arrow keys to work.
  useEffect(() => {
    if (!opened) return;
    scroller.current.scrollTo({ top: 0, behavior: 'instant' });
    scroller.current.focus({ preventScroll: true });
  }, [opened]);
  const scene = section === 'majlis' && leaving ? 'butiran' : section;

  // The reply card opens by itself the first time a guest settles on its page, unless they have replied.
  // The short wait keeps it shut while a jump to a later page only passes by.
  useEffect(() => {
    if (!opened || reply || asked) return;
    let timer;
    const observer = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (!entry.isIntersecting) return;
      timer = setTimeout(() => {
        if (document.querySelector('dialog[open]')) return;
        setAsked(true);
        setPanel('RSVP');
        modal.current.showModal();
        modal.current.focus();
      }, 600);
    }, { threshold: .55 });
    observer.observe(scroller.current.querySelector('#rsvp'));
    return () => { clearTimeout(timer); observer.disconnect(); };
  }, [opened, reply, asked]);

  const wishes = [
    ...entries,
    ...(reply?.note ? [{ id: 'rsvp', author: reply.name, note: reply.note }] : []),
    ...samples.map(([id, author, note]) => ({ id, author, note: tr(note), photo: `/kad-digital/tetamu-${id}.webp` })),
  ];

  function open(label) {
    if (label === 'Wishlist') glideTo('wishlist');
    else if (label === 'Kalendar') glideTo('kira-detik');
    else if (label === 'RSVP' && reply) glideTo('rsvp');
    else openPanel(label);
  }

  function openPanel(label) {
    setPanel(label);
    modal.current.showModal();
    modal.current.focus(); // not the close button, or phones draw a focus box around it
  }

  return (
    <>
      {!opened && <Opening tr={tr} onStart={() => readyMusic(audio.current)} onOpened={() => { setOpened(true); startMusic(audio.current); }} />}
      <Music tr={tr} src={song} audio={audio} hidden={!opened} />
      <div className="invite-stage" data-scene={scene} aria-hidden="true"><i className="stage-frame" /><i className="stage-silk" /></div>
      <div className="invite-stage invite-edges" data-scene={scene} aria-hidden="true">
        <div><i className="stage-frame" /></div><div><i className="stage-frame" /></div>
      </div>
      <Petals hidden={!opened} />
      <div className="invite-scroll" ref={scroller} tabIndex={-1} inert={!opened}>
      <div className="invite-paper">
        <section id="majlis" className="invite-cover" data-opened={opened}>
          <Image className="cover-text" src="/kad-digital/magnolia-cover-text.webp" alt={tr('Undangan perkahwinan Irdina dan Naim')} width={720} height={710} unoptimized preload />
          <Image className="cover-hands" src="/kad-digital/lace-hands.webp" alt="" width={960} height={720} unoptimized preload />
          <a href="#butiran" className="invite-next" aria-label={tr('Butiran majlis')}><span>{tr('Scroll')}</span><PiCaretDownBold /></a>
        </section>
        <section className="invite-panel" id="butiran">
          <p className="invite-salam" lang="ar" dir="rtl">السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ</p>
          <p>Assalamualaikum W.B.T.</p>
          <p className="invite-host">Ahmad bin Hj. Ismail<br />&amp;<br />Rosnah binti Mat Yusof</p>
          <p className="invite-hand">{tr('Dengan penuh kesyukuran, kami ingin menjemput Dato’ | Datin | Tuan | Puan | Encik | Cik serta seisi keluarga ke Majlis Raja Sehari puteri kami')}</p>
          <h1 className="invite-names">
            Irdina Sofea <small>binti Ahmad</small>
            <span>&amp;</span>
            Naim Hakimi <small>bin Razak</small>
          </h1>
          <div className="invite-when">
            <time dateTime="2027-03-27">{tr('Sabtu, 27 Mac 2027')}</time>
            <p className="invite-hand">{tr('Bersamaan 18 Syawal 1448H')}</p>
            <p>{tr('11.00 pagi – 4.00 petang')}</p>
          </div>
          <address>
            <strong>Dewan Seri Bahagia</strong>
            Jalan Bahagia 1, Taman Bahagia,<br />12345 Bandar Bahagia
          </address>
        </section>
        <section className="invite-panel" id="atur-cara">
          <h2>{tr('Atur cara majlis')}</h2>
          <ol className="invite-schedule">
            {schedule.map(([hour, label, event, Icon]) => (
              <li key={hour}><Icon aria-hidden="true" /><div><time dateTime={hour}>{tr(label)}</time><p>{tr(event)}</p></div></li>
            ))}
          </ol>
        </section>
        <Countdown tr={tr} />
        <Gallery tr={tr} />
        <section className="invite-panel" id="doa">
          <Image className="invite-bismillah" src="/kad-digital/bismillah.svg" alt="Bismillahirrahmanirrahim" width={1787} height={399} unoptimized />
          <p className="invite-hand">{tr('Ya Allah, Ya Rahman, Ya Rahim, berkatilah perkahwinan dua hati ini, permudahkanlah segala urusan majlis dan rumah tangga mereka, satukanlah dengan niat yang suci, dan kurniakanlah kesabaran, keikhlasan serta kasih sayang. Peliharalah ikatan ini dalam rahmat-Mu hingga ke syurga-Mu.')}</p>
          <p className="invite-amin">Aamiin Ya Rabbal ‘Alamin.</p>
        </section>
        <section className="invite-panel" id="rsvp">
          <h2>{tr('Kehadiran')}</h2>
          <div className="letter"><div>
            {reply ? <>
              <em className="ink-stamp">{tr('Dah RSVP')}</em>
              <div role="status">
                <p className="letter-name">{reply.name}</p>
                <p>{tr(reply.status ? 'Tak hadir' : 'Hadir')}{!reply.status && ` · ${reply.count} ${tr('orang')}`}</p>
                <p>{tr('Terima kasih, jawapan anda dah kami terima.')}</p>
              </div>
            </> : <p>{tr('Sila jawab sebelum 13 Mac 2027.')}</p>}
            <button className="invite-action" onClick={() => openPanel('RSVP')}>{tr(reply ? 'Ubah jawapan' : 'Sahkan kehadiran')}</button>
          </div></div>
        </section>
        <Guestbook tr={tr} name={name} wishes={wishes} onPost={wish => setEntries(list => [{ ...wish, id: list.length }, ...list])} />
        <Wishlist tr={tr} />
        <footer>
          <p>{tr('Demo sahaja. Semua maklumat kekal pada halaman ini dan hilang apabila dimuat semula.')}</p>
          <a href="#majlis"><PiArrowUpBold aria-hidden="true" />{tr('Kembali ke jemputan')}</a>
          <LanguageLinks lang={lang} path="/kad-digital/rsvp" target="_top" />
        </footer>
      </div>
      </div>
      <WishPopup tr={tr} wishes={wishes} active={opened && !['majlis', 'butiran', 'kira-detik', 'ucapan', 'tetamu'].includes(scene)} />
      <nav className="invite-bar" inert={!opened || scene === 'majlis'} aria-label={tr('Halaman')}>
        {links.map(([label, Icon]) => (
          <button type="button" key={label} className={label === 'RSVP' ? 'invite-rsvp' : undefined} onClick={() => open(label)}>
            <Icon aria-hidden="true" />{tr(label)}
          </button>
        ))}
      </nav>
      <dialog className={panel === 'RSVP' ? 'invite-dialog letter-dialog' : 'invite-dialog'} ref={modal} tabIndex={-1} aria-label={tr(panel)}
        onClick={event => { if (event.target === modal.current) modal.current.close(); }}>
        <div>
          <button className="invite-close" aria-label={tr('Tutup')} onClick={() => modal.current.close()}><PiXBold /></button>
          <h2>{tr(panel)}</h2>
          {panel === 'RSVP' && <Attendance tr={tr} reply={reply} name={name} onSave={value => {
            setReply(value);
            setName(value.name);
          }} />}
          {panel === 'Hubungi' && <>
            <p>{tr('Hubungi studio tentang kad ini. Maklumat keluarga tidak dipaparkan dalam demo.')}</p>
            <a href={orderLink(tr('Hi Juruweb! Saya nak tanya pasal kad kahwin digital Aksara.'), lang)} target="_blank" rel="noreferrer"><PiWhatsappLogoFill aria-hidden="true" />WhatsApp · Juruweb Studio</a>
          </>}
          {panel === 'Lokasi' && <>
            <p>Dewan Seri Bahagia</p>
            <small>{tr('Contoh majlis untuk demo Aksara')}</small>
            <a className="invite-maps" href="https://www.google.com/maps/search/?api=1&query=Dewan+Seri+Bahagia" target="_blank" rel="noreferrer">
              <Image src="/kad-digital/google-maps.svg" width={14} height={20} alt="" unoptimized />{tr('Cari di Google Maps')}
            </a>
            <a className="invite-waze" href="https://waze.com/ul?q=Dewan%20Seri%20Bahagia&navigate=yes" target="_blank" rel="noreferrer">
              <SiWaze aria-hidden="true" />{tr('Buka di Waze')}
            </a>
          </>}
        </div>
      </dialog>
    </>
  );
}
