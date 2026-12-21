import { useEffect, useState } from 'react';
import { PiCalendarPlusFill } from 'react-icons/pi';

// 1 March 2027 is a Monday, so the month needs no leading blanks in a Monday-first week.
const days = Array.from({ length: 31 }, (_, i) => i + 1);

const calendar = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=%5BDemo%5D+Irdina+%26+Naim&dates=20270327T030000Z/20270327T080000Z&location=Dewan+Seri+Bahagia';

// One pen stroke that goes round nearly twice and trails off, as a hand would draw it.
export function PenRing() {
  return (
    <svg className="pen-ring" viewBox="0 0 46 38" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" vectorEffect="non-scaling-stroke" d="M37 3C25 -1 9 3 4 13C-1 24 8 34 22 35C36 36 46 27 43 16C40 5 24 1 12 6C2 11 -1 22 6 30C12 37 27 39 38 32C42 29 46 25 48 20" />
    </svg>
  );
}

// A split-flap digit. When it changes, the old top half falls and the new bottom half lands under it.
function Flip({ digit }) {
  const [shown, setShown] = useState({ now: digit, was: digit });
  if (digit !== shown.now) setShown({ now: digit, was: shown.now });
  const { now, was } = shown;
  return (
    <span className="flip" key={now} data-turning={now !== was} aria-hidden="true">
      <i>{now}</i><i>{was}</i><i>{was}</i><i>{now}</i>
    </span>
  );
}

export default function Countdown({ tr }) {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const start = Date.parse('2027-03-27T11:00:00+08:00');
    function tick() { setLeft(Math.max(0, Math.floor((start - Date.now()) / 1000))); }
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);
  const values = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
  return (
    <section className="invite-panel" id="kira-detik">
      <h2>{tr('Menghitung hari')}</h2>
      <div className="invite-month" role="img" aria-label={tr('Sabtu, 27 Mac 2027')}>
        <strong>{tr('Mac 2027')}</strong>
        <div>
          {tr('I S R K J S A').split(' ').map((day, i) => <b key={i}>{day}</b>)}
          {days.map(day => <span key={day} className={day === 27 ? 'is-day' : undefined}>
              {day}
              {day === 27 && <PenRing />}
            </span>)}
        </div>
      </div>
      {left !== 0 && (
        <div className="invite-count">
          {['Hari', 'Jam', 'Minit', 'Saat'].map((unit, i) => (
            <div key={unit}>
              <div role="img" aria-label={left === null ? undefined : `${values[i]} ${tr(unit)}`}>
                {(left === null ? '--' : String(values[i]).padStart(2, '0')).split('').map((digit, place, all) => (
                  <Flip key={all.length - place} digit={digit} />
                ))}
              </div>
              {tr(unit)}
            </div>
          ))}
        </div>
      )}
      <a className="invite-action" href={calendar} target="_blank" rel="noreferrer">
        <PiCalendarPlusFill aria-hidden="true" />{tr('Tambah ke kalendar')}
      </a>
    </section>
  );
}
