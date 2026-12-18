'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa';
import { MdCheck } from 'react-icons/md';
import { TEMPLATES, PACKAGES, orderLink } from '@/lib/kadDigital';

const src = (t, c) => `/kad-digital/${t.id}-${c.id}.webp`;

/** Choose a template and a colour; the cards and the glow behind them change with it. */
export default function TemplatePicker() {
  const [tplId, setTplId] = useState(TEMPLATES[0].id);
  // Each template remembers its own colour, so flicking between them loses nothing.
  const [picked, setPicked] = useState(() => Object.fromEntries(TEMPLATES.map((t) => [t.id, t.colours[0].id])));

  const colourOf = (t) => t.colours.find((c) => c.id === picked[t.id]);
  const tpl = TEMPLATES.find((t) => t.id === tplId);
  const colour = colourOf(tpl);

  return (
    <section className="kd-sec kd-pick" id="template">
      <div className="kd-wrap">
      <div className="kd-glass kd-panel kd-pick-in">
        <div className="kd-pick-say">
          <h2>Cuba tukar warna</h2>
          <p className="kd-lead">
            Ini template untuk pakej RM{PACKAGES[0].price}. Nama, tarikh dan initial nanti kami tukar ikut korang.
          </p>

          <fieldset className="kd-tpls">
            <legend>Template</legend>
            {TEMPLATES.map((t) => (
              <label key={t.id} className="kd-tpl">
                <input type="radio" name="template" value={t.id} checked={t.id === tplId} onChange={() => setTplId(t.id)} />
                <Image src={src(t, colourOf(t))} alt="" width={720} height={1280} sizes="110px" />
                <span>{t.name}</span>
              </label>
            ))}
          </fieldset>

          <fieldset className="kd-cols">
            <legend>
              Warna: <span aria-live="polite">{colour.name}</span>
            </legend>
            {tpl.colours.map((c) => (
              <label key={`${tpl.id}-${c.id}`} className="kd-col" style={{ '--dot': c.dot }}>
                <input
                  type="radio"
                  name="warna"
                  value={c.id}
                  aria-label={c.name}
                  checked={c.id === colour.id}
                  onChange={() => setPicked((p) => ({ ...p, [tpl.id]: c.id }))}
                />
                <MdCheck aria-hidden="true" />
              </label>
            ))}
          </fieldset>

          <a
            className="kd-btn kd-btn--wa"
            href={orderLink(`Hi Juruweb! Saya nak tempah ${PACKAGES[0].name} RM${PACKAGES[0].price}, template ${tpl.name} warna ${colour.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" />
            Tempah design ni
          </a>
        </div>

        {/* All the cards share the stage: the chosen one stands in front, its neighbours wait
            either side and come forward when tapped, the rest hide behind. The radios do the
            same job for keyboards. */}
        <div className="kd-stage" style={{ '--tint': colour.bg }}>
          {TEMPLATES.map((t, i) => {
            const n = TEMPLATES.length;
            const step = (i - TEMPLATES.indexOf(tpl) + n) % n;
            // 0 front, 1 to the right, 2 to the left, 3 hidden behind.
            const place = step === 0 ? 0 : step === 1 ? 1 : step === n - 1 ? 2 : 3;
            const front = place === 0;
            return (
              <div key={t.id} className={`kd-card kd-card--${place}`} onClick={front || place === 3 ? undefined : () => setTplId(t.id)}>
                {t.colours.map((c) => {
                  const on = c.id === picked[t.id];
                  return (
                    <Image
                      key={c.id}
                      className={on ? 'is-on' : undefined}
                      src={src(t, c)}
                      alt={front && on ? `Contoh kad template ${t.name} warna ${c.name}` : ''}
                      aria-hidden={!(front && on)}
                      width={720}
                      height={1280}
                      sizes="(max-width: 859px) 52vw, 360px"
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
