'use client';

import { translator } from './languages';

import { useRef } from 'react';
import { MdClose, MdPlayCircle } from 'react-icons/md';

// Plays the preview video of the card the guest has picked.
export default function OpeningVideo({ id, name, poster, lang }) {
  const tr = translator(lang);
  const film = useRef(null);
  const video = useRef(null);
  const title = { ms: `Demo kad ${name}`, en: `${name} card demo`, zh: `${name} 喜帖演示` }[lang] ?? `Demo kad ${name}`;

  return (
    <>
      <button type="button" className="kd-play" onClick={() => {
        film.current.showModal();
        video.current.currentTime = 0;
        video.current.play().catch(() => {});
      }}>
        <MdPlayCircle aria-hidden="true" /> {title}
      </button>
      <dialog ref={film} className="kd-zoom" aria-label={title} onClick={() => film.current.close()} onClose={() => video.current.pause()}>
        <button type="button" onClick={() => film.current.close()} aria-label={tr('Tutup')}><MdClose /></button>
        <video
          key={id}
          ref={video}
          src={`/kad-digital/video/${id}.mp4`}
          poster={poster}
          width={540}
          height={960}
          muted
          loop
          playsInline
          preload="none"
          aria-label={title}
          onClick={(e) => e.stopPropagation()}
        />
      </dialog>
    </>
  );
}
