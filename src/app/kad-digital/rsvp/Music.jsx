import { useEffect, useState } from 'react';
import { PiMusicNotesFill, PiPauseFill } from 'react-icons/pi';

// Sound may only begin with a guest's own touch, but the song should wait for the envelope to finish opening.
// So the touch that opens it starts the song silently, and startMusic rewinds it and lets it be heard.
// The song is only fetched from that touch, so it never slows the envelope down.
export function readyMusic(audio) {
  const play = () => audio.play().catch(() => {});
  audio.muted = true;
  play();
  document.addEventListener('touchend', play, { once: true }); // a swipe only counts once the finger lifts
}

export function startMusic(audio) {
  const events = ['touchend', 'click', 'keydown'];
  const stop = () => events.forEach(name => document.removeEventListener(name, retry));
  function retry() { audio.play().then(stop, () => {}); }
  audio.currentTime = 0;
  audio.muted = false;
  // Still refused (a mouse wheel is not a touch): begin with the guest's next one.
  audio.play().catch(() => events.forEach(name => document.addEventListener(name, retry)));
}

export default function Music({ tr, src, audio, hidden }) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    let resume = false;
    // Phones keep playing with the page in the background; guests' voice notes should be heard alone.
    function onHide() {
      if (document.hidden) {
        resume = !audio.current.paused;
        audio.current.pause();
      } else if (resume) audio.current.play().catch(() => {});
    }
    function onOther(event) { if (event.target !== audio.current) audio.current.pause(); }
    document.addEventListener('visibilitychange', onHide);
    document.addEventListener('play', onOther, true);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      document.removeEventListener('play', onOther, true);
    };
  }, [audio]);
  return (
    <>
      <audio ref={audio} src={src} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" className="invite-music" hidden={hidden} aria-label={tr(playing ? 'Hentikan lagu' : 'Main lagu')}
        onClick={() => {
          if (playing) audio.current.pause(); else audio.current.play();
        }}>
        {playing ? <PiPauseFill /> : <PiMusicNotesFill />}
      </button>
    </>
  );
}
