// Rose petals drifting down the hero. Pure CSS; positions are fixed so server and client match.
// [left %, size px, seconds to fall, start offset s, sway px, sprite]
const PETALS = [
  [4, 22, 13, -2, 40, 1], [13, 16, 17, -9, -30, 2], [22, 26, 11, -6, 50, 3], [31, 15, 19, -14, 30, 4],
  [40, 20, 15, -4, -44, 1], [49, 14, 18, -11, 36, 2], [58, 24, 12, -8, -40, 3], [67, 17, 16, -1, 46, 4],
  [75, 28, 11, -5, -50, 1], [83, 15, 20, -16, 30, 2], [90, 21, 14, -10, -36, 3], [97, 18, 17, -3, -44, 4],
];

export default function Petals() {
  return (
    <div className="kd-petals" aria-hidden="true">
      {PETALS.map(([x, size, dur, delay, sway, n]) => (
        <i key={x} style={{ left: `${x}%`, '--dur': `${dur}s`, '--delay': `${delay}s`, '--sway': `${sway}px` }}>
          <b style={{ width: size, height: size, backgroundImage: `url(/kad-digital/kelopak-${n}.webp)` }} />
        </i>
      ))}
    </div>
  );
}
