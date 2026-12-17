'use client';

import { useEffect, useRef } from 'react';

/** The envelope opening on loop. Stays on the still poster when motion is turned off. */
export default function OpeningVideo() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ref.current?.play().catch(() => {}); // blocked autoplay (e.g. low power mode) keeps the poster
  }, []);
  return (
    <video
      ref={ref}
      src="/kad-digital/buka-sampul.mp4"
      poster="/kad-digital/buka-sampul.webp"
      width={720}
      height={1280}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="Contoh kad digital: sampul dibuka dan kad jemputan Irdina & Naim keluar"
    />
  );
}
