'use client';

import { translator } from './languages';

import { useState } from 'react';
import { MdKeyboardArrowDown, MdPeople, MdSignalCellularAlt, MdWifi, MdBatteryFull } from 'react-icons/md';

const samples = [
  {
    label: 'Hadir',
    guests: [
      ['Acik Rosnah', 3, 'Insya-Allah sampai!'],
      ['Geng sekolah Dina', 10, 'Tak sabar nak jumpa semua!'],
      ['Wan & Siti', 2, 'Tahniah, semoga berbahagia.'],
      ['Mak Ngah Salmah', 4, 'Kami datang sekeluarga.'],
      ['Farah', 1, 'Jumpa di majlis nanti!'],
    ],
  },
  {
    label: 'Tak hadir',
    guests: [
      ['Aina & Faiz', 2, 'Maaf tak dapat hadir. Selamat pengantin baru!'],
      ['Cikgu Zainab', 1, 'Semoga kekal bahagia hingga ke syurga.'],
      ['Pak Long', 1, 'Ada urusan di luar daerah. Salam buat semua.'],
    ],
  },
];

export default function RsvpLive({ lang, reply }) {
  const tr = translator(lang);
  const groups = samples.map(({ label, guests }, i) => ({
    label: tr(label),
    guests: [
      ...(reply?.status === i ? [[reply.name, reply.count, reply.message || tr('Tiada ucapan')]] : []),
      ...guests.map(([name, count, note]) => [tr(name), count, tr(note)]),
    ],
  }));
  const [active, setActive] = useState(reply?.status ?? 0);
  const [opened, setOpened] = useState(0);

  return (
    <div className="kd-phone kd-phone--list" role="group" aria-label={tr('Demo RSVP Irdina dan Naim')}>
      <div className="kd-screen">
        <div className="kd-status" aria-hidden="true">
          <b>9:41</b><MdSignalCellularAlt /><MdWifi /><MdBatteryFull />
        </div>
        <div className="kd-event">
          <span>Irdina &amp; Naim</span>
          <h3>{tr('Senarai tetamu')}</h3>
        </div>
        <div className="kd-tabs">
          {groups.map(({ label, guests }, i) => (
            <button type="button" key={label} aria-pressed={active === i}
              onClick={() => { setActive(i); setOpened(0); }}>
              <strong>{guests.reduce((sum, [, count]) => sum + count, 0)}</strong>
              {label}
            </button>
          ))}
        </div>
        <ul aria-label={groups[active].label}>
          {groups[active].guests.map(([name, count, message], i) => (
            <li key={i}>
              <button type="button" aria-expanded={opened === i} onClick={() => setOpened(opened === i ? -1 : i)}>
                <span className="kd-avatar" aria-hidden="true">{name[0]}</span>
                <strong>{name}</strong>
                <span>{count} <MdPeople aria-label={tr('orang')} /></span>
                <MdKeyboardArrowDown aria-hidden="true" />
              </button>
              {opened === i && <p>{message}</p>}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
