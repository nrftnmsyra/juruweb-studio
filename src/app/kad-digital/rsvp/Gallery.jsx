import { useRef, useState } from 'react';
import Image from 'next/image';
import { PiCaretLeftBold, PiCaretRightBold, PiXBold } from 'react-icons/pi';

const photos = ['Potret Irdina dan Naim di taman', 'Irdina bersama bunga daisi', 'Naim dengan kamera', 'Berjalan di taman'];

// Die-cut paper. Plaque and tag hold their right half only; the left half is the same path mirrored.
const shapes = {
  plaque: {
    box: [200, 280], half: true,
    path: 'M99 5C108 5 110 15 122 15C134 15 138 11 148 15C160 20 158 33 170 37C184 41 197 45 192 63C189 75 184 79 184 93V187C184 201 189 205 192 217C197 235 184 239 170 243C158 247 160 260 148 265C138 269 134 265 122 265C110 265 108 275 99 275',
  },
  tag: {
    box: [160, 100], half: true,
    path: 'M79 4C100 4 104 12 120 12C138 12 146 22 146 34C159 38 159 62 146 66C146 78 138 88 120 88C104 88 100 96 79 96',
  },
  note: {
    box: [150, 180],
    path: 'M16 2H134A14 14 0 0 0 148 16V164A14 14 0 0 0 134 178H16A14 14 0 0 0 2 164V16A14 14 0 0 0 16 2Z',
  },
};

function Paper({ shape, className, children }) {
  const { box: [w, h], path, half } = shapes[shape];
  const inset = `translate(${w / 2} ${h / 2}) scale(${1 - 12 / w} ${1 - 12 / h}) translate(${-w / 2} ${-h / 2})`;
  const mirror = `translate(${w} 0) scale(-1 1)`;
  return (
    <div className={`keepsake ${className}`}>
      <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
        <path d={path} />{half && <path d={path} transform={mirror} />}
        <g transform={inset} className="keepsake-line">
          <path d={path} />{half && <path d={path} transform={mirror} />}
        </g>
      </svg>
      <div>{children}</div>
    </div>
  );
}

export default function Gallery({ tr }) {
  const [photo, setPhoto] = useState(0);
  const modal = useRef(null);
  function move(step) { setPhoto((photo + step + photos.length) % photos.length); }
  function onKeyDown(event) {
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  }
  return (
    <section id="galeri" className="invite-panel invite-gallery">
      <div className="keepsakes">
        <div className="keepsake keep-envelope" aria-hidden="true"><i /><i /><i /></div>
        {photos.map((caption, i) => (
          <button key={caption} type="button" className={`keepsake keep-photo keep-photo-${i}`}
            onClick={() => { setPhoto(i); modal.current.showModal(); modal.current.focus(); }}>
            <Image src={`/kad-digital/irdina-naim-${i}.webp`} width={623} height={623} alt={tr(caption)} unoptimized />
          </button>
        ))}
        <Paper shape="note" className="keep-note"><p>{tr('Kasih bersemi indah terpuji, dua hati termeterai janji.')}</p></Paper>
        <Paper shape="plaque" className="keep-card">
          <h2>{tr('Galeri kami')}</h2>
          <p className="keep-script">Irdina<span>&amp;</span>Naim</p>
          <p>27 · 03 · 2027</p>
        </Paper>
        <Paper shape="tag" className="keep-tag keep-tag-bride"><p className="keep-script">Irdina</p></Paper>
        <Paper shape="tag" className="keep-tag keep-tag-groom"><p className="keep-script">Naim</p></Paper>
        <Image className="keepsake keep-seal" src="/kad-digital/lace-seal.webp" alt="" width={300} height={300} unoptimized />
        {[1, 2, 3].map(i => (
          <Image key={i} className={`keepsake keep-petal keep-petal-${i}`} src={`/kad-digital/kelopak-${i}.webp`} alt="" width={96} height={88} unoptimized />
        ))}
      </div>
      <dialog ref={modal} tabIndex={-1} className="invite-lightbox" aria-label={tr('Galeri kami')} onKeyDown={onKeyDown}
        onClick={event => { if (event.target === modal.current) modal.current.close(); }}>
        <Image src={`/kad-digital/irdina-naim-${photo}.webp`} width={623} height={623} alt={tr(photos[photo])} unoptimized />
        <div className="invite-controls">
          <button type="button" aria-label={tr('Foto sebelumnya')} onClick={() => move(-1)}><PiCaretLeftBold /></button>
          <span aria-live="polite">{photo + 1} / {photos.length}</span>
          <button type="button" aria-label={tr('Foto seterusnya')} onClick={() => move(1)}><PiCaretRightBold /></button>
          <button type="button" aria-label={tr('Tutup')} onClick={() => modal.current.close()}><PiXBold /></button>
        </div>
      </dialog>
    </section>
  );
}
