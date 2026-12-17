'use client';

import { useEffect, useRef } from 'react';

/** The ribbon-and-doors opening on loop. Stays on the still poster when motion is turned off. */
export default function OpeningVideo() {
  const ref = useRef(null);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    ref.current?.play().catch(() => {}); // blocked autoplay (e.g. low power mode) keeps the poster
  }, []);
  return (
    <video
      ref={ref}
      src="/kad-digital/buka-reben.mp4"
      poster="/kad-digital/buka-reben.webp"
      width={720}
      height={1280}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label="Contoh kad digital: reben dibuka, pintu gingham terbuka dan kad jemputan Sofea & Haris keluar"
    />
  );
}
