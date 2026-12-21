import { useState } from 'react';
import Image from 'next/image';

// Eight gifts around a free centre square, like a bingo card. A third entry means another guest took it.
const gifts = [
  ['Pengisar', 'pengisar'], ['Set pinggan', 'pinggan'], ['Mesin kopi', 'kopi', true],
  ['Set cadar', 'cadar'], null, ['Periuk nasi', 'periuk'],
  ['Air fryer', 'airfryer'], ['Seterika', 'seterika'], ['Vakum', 'vakum'],
];

export default function Wishlist({ tr }) {
  const [picked, setPicked] = useState([]);
  function toggle(id) {
    setPicked(list => list.includes(id) ? list.filter(other => other !== id) : [...list, id]);
  }
  return (
    <section id="wishlist" className="invite-panel">
      <h2>{tr('Wishlist Kami')}</h2>
      <p className="invite-hand">{tr('Pilih hadiah yang anda ingin berikan.')}</p>
      <ul className="bingo">
        {gifts.map(gift => {
          if (!gift) return <li key="free" className="bingo-free"><p className="invite-hand">{tr('Doa anda hadiah terindah')}</p></li>;
          const [name, id, taken] = gift;
          const mine = picked.includes(id);
          return (
            <li key={id}>
              <button type="button" className="bingo-gift" aria-pressed={Boolean(taken || mine)} disabled={taken} onClick={() => toggle(id)}>
                <strong>{tr(name)}</strong>
                <span className="bingo-photo">
                  <Image src={`/kad-digital/hadiah-${id}.webp`} width={320} height={320} alt="" unoptimized />
                  {(taken || mine) && <em>{tr('Dipilih')}</em>}
                </span>
                <span className="bingo-pick">{tr(taken ? 'Diambil' : mine ? 'Batal' : 'Pilih')}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
