// Calmer scrolling. A phone's own flick can fly past several pages, and its speed cannot be set, so the
// page follows the finger itself and then coasts to a gentle stop, never further than about one page.
const TOP_SPEED = 1.9; // px per ms when the finger lifts
const COAST = 300; // ms; a coast covers about speed × this
const WHEEL = 0.65;
const GLIDE = 1500; // ms for jumps from links and buttons

let frame = 0;
const scroller = () => document.querySelector('.invite-scroll');
const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const moveTo = (page, top) => page.scrollTo({ top, behavior: 'instant' });
const limit = (page, top) => Math.min(Math.max(top, 0), page.scrollHeight - page.clientHeight);

function animate(step) {
  cancelAnimationFrame(frame);
  let last = performance.now();
  frame = requestAnimationFrame(function tick(now) {
    const more = step(Math.max(0, now - last));
    last = now;
    frame = more ? requestAnimationFrame(tick) : 0;
  });
}

export function glideTo(id) {
  const page = scroller();
  const from = page.scrollTop;
  const to = limit(page, from + document.getElementById(id).getBoundingClientRect().top - page.getBoundingClientRect().top);
  if (still()) { moveTo(page, to); return; }
  let time = 0;
  animate(passed => {
    time = Math.min(time + passed, GLIDE);
    moveTo(page, from + (to - from) * (1 - Math.cos(Math.PI * time / GLIDE)) / 2);
    return time < GLIDE;
  });
}

export function calmScroll(page) {
  if (still()) return;
  const own = 'dialog, textarea, select, audio'; // these handle their own touches
  let samples = null;
  let startY = 0;
  let startTop = 0;
  let dragged = false;
  let caught = false;
  let wheelTo = null;

  function onStart(event) {
    caught = Boolean(frame);
    cancelAnimationFrame(frame);
    frame = 0;
    wheelTo = null;
    samples = null;
    if (event.touches.length > 1 || event.target.closest(own)) return;
    startY = event.touches[0].clientY;
    startTop = page.scrollTop;
    dragged = false;
    samples = [[event.timeStamp, startY]];
  }
  function onMove(event) {
    if (!samples || event.touches.length > 1) return;
    const y = event.touches[0].clientY;
    if (!dragged && Math.abs(y - startY) < 6) return;
    if (!dragged) { dragged = true; startY = y; }
    if (event.cancelable) event.preventDefault();
    samples.push([event.timeStamp, y]);
    samples = samples.filter(([time]) => event.timeStamp - time < 90);
    moveTo(page, limit(page, startTop + startY - y));
  }
  function onEnd(event) {
    if (!samples) return;
    if (!dragged) {
      if (caught && event.cancelable) event.preventDefault(); // this tap only stopped the coasting
      samples = null;
      return;
    }
    const [time, y] = samples[0];
    const [lastTime, lastY] = samples[samples.length - 1];
    let speed = lastTime > time && event.timeStamp - lastTime < 60 ? (y - lastY) / (lastTime - time) : 0;
    speed = Math.min(Math.max(speed, -TOP_SPEED), TOP_SPEED);
    samples = null;
    if (Math.abs(speed) < .05) return;
    let top = page.scrollTop;
    animate(passed => {
      top += speed * passed;
      speed *= Math.exp(-passed / COAST);
      moveTo(page, limit(page, top));
      return Math.abs(speed) > .015 && top === limit(page, top);
    });
  }
  function onWheel(event) {
    if (event.ctrlKey || event.target.closest(own)) return;
    event.preventDefault();
    const unit = event.deltaMode === 1 ? 32 : event.deltaMode === 2 ? page.clientHeight : 1;
    let top = page.scrollTop;
    wheelTo = limit(page, (wheelTo ?? top) + event.deltaY * unit * WHEEL);
    animate(passed => {
      top += (wheelTo - top) * (1 - Math.exp(-passed / 130));
      const done = Math.abs(wheelTo - top) < .6;
      moveTo(page, done ? wheelTo : top);
      if (done) wheelTo = null;
      return !done;
    });
  }
  function onKey() {
    cancelAnimationFrame(frame);
    frame = 0;
    wheelTo = null;
  }
  function onClick(event) {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    event.preventDefault();
    wheelTo = null;
    glideTo(link.hash.slice(1));
  }

  const events = [['touchstart', onStart], ['touchmove', onMove], ['touchend', onEnd], ['wheel', onWheel], ['keydown', onKey], ['click', onClick]];
  events.forEach(([name, run]) => page.addEventListener(name, run, { passive: false }));
  page.style.touchAction = 'pinch-zoom';
  return () => {
    onKey();
    events.forEach(([name, run]) => page.removeEventListener(name, run));
    page.style.touchAction = '';
  };
}
