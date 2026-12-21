'use client';

import { translator } from './languages';

import { useRef } from 'react';
import { MdClose, MdPlayCircle } from 'react-icons/md';

export default function OpeningVideo({ label, lang }) {
  const tr = translator(lang);
  const film = useRef(null);
  const video = useRef(null);

  return (
    <>
      <button type="button" className="kd-play" onClick={() => {
        film.current.showModal();
        video.current.play().catch(() => {});
      }}>
        <MdPlayCircle aria-hidden="true" /> {label ?? tr('Demo kad Loket')}
      </button>
      <dialog ref={film} className="kd-zoom" aria-label={tr('Demo kad Loket')} onClose={() => video.current.pause()}>
        <button type="button" onClick={() => film.current.close()} aria-label={tr('Tutup')}><MdClose /></button>
        <video
          ref={video}
          controls
          src="/kad-digital/buka-reben.mp4"
          poster="/kad-digital/buka-reben.webp"
          width={720}
          height={1280}
          muted
          loop
          playsInline
          preload="none"
          aria-label={tr('Reben dibuka dan kad jemputan Sofea & Haris keluar')}
        />
      </dialog>
    </>
  );
}
