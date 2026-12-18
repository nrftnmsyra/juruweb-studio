'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const REPLIES = [
  ['Acik Rosnah', '3 orang, insyaAllah sampai!'],
  ['Geng sekolah Dina', '10 orang. Tak sabar!'],
  ['Wan & Siti', '2 orang, tahniah korang'],
];
const TOTAL = 286;

/** The guest list phone. Replies pop in and the headcount runs up once it scrolls into view. */
export default function RsvpLive() {
  const ref = useRef(null);
  const [count, setCount] = useState(TOTAL);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    el.classList.add('is-waiting');
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        el.classList.remove('is-waiting');
        const start = performance.now();
        const tick = (now) => {
          const k = Math.min(1, (now - start) / 1800);
          setCount(Math.round(TOTAL * (1 - (1 - k) ** 3)));
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="kd-live" ref={ref}>
      <div className="kd-phone kd-phone--list">
        <Image
          src="/kad-digital/rsvp-senarai.webp"
          alt="Contoh senarai tetamu yang dah jawab RSVP"
          width={780}
          height={1688}
          sizes="300px"
        />
      </div>
      <p className="kd-count" role="img" aria-label={`Contoh: ${TOTAL} orang akan hadir`}>
        <strong>{count}</strong> orang hadir
      </p>
      <ul>
        {REPLIES.map(([name, text]) => (
          <li key={name}>
            <strong>{name}</strong>
            {text}
          </li>
        ))}
      </ul>
    </div>
  );
}
