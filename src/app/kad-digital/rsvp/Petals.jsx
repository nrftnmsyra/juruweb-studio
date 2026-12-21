// Magnolia petals drifting down the whole page, in three depths: far ones are small, slow and soft,
// near ones larger and quicker. Each petal falls, rocks in the air and turns over on its own clock,
// so no two move alike. Everything comes from the index, so the server and the browser agree.
const PETALS = Array.from({ length: 13 }, (_, i) => {
  const r = n => ((Math.sin((i + 1) * n) * 10000) % 1 + 1) % 1;
  const depth = [0.55, 0.8, 1][i % 3];
  return {
    '--img': `url('/kad-digital/petal-${(i % 8) + 1}.webp')`,
    '--x': `${Math.round(2 + r(12.9) * 92)}%`,
    '--size': `${Math.round((18 + r(78.2) * 10) * depth)}px`,
    '--fall': `${((13 + r(37.7) * 7) / (0.6 + depth * 0.4)).toFixed(1)}s`,
    '--delay': `${(-r(4.1) * 24).toFixed(1)}s`,
    '--drift': `${Math.round((30 + r(9.7) * 60) * (r(2.3) < 0.7 ? 1 : -1))}px`,
    '--sway': `${Math.round((14 + r(93.3) * 26) * depth)}px`,
    '--rock': `${(2.4 + r(51.1) * 1.8).toFixed(1)}s`,
    '--turn': `${(3.5 + r(61.7) * 4).toFixed(1)}s`,
    '--tilt': `${Math.round(r(27.1) * 360)}deg`,
    '--blur': depth < 0.6 ? '0.7px' : '0px',
    '--alpha': depth < 0.6 ? 0.65 : depth < 1 ? 0.85 : 0.95,
  };
});

export default function Petals({ hidden }) {
  return (
    <div className="invite-petals" aria-hidden="true" hidden={hidden}>
      {PETALS.map((style, i) => <i key={i} style={style}><span><b /></span></i>)}
    </div>
  );
}
