import { useEffect, useRef, useState } from 'react';
import { PiCameraFill, PiMicrophoneFill, PiFileAudioFill, PiStopFill } from 'react-icons/pi';
import { Avatar } from './WishPopup';

function Player({ file }) {
  const audio = useRef(null);
  useEffect(() => {
    const url = URL.createObjectURL(file);
    audio.current.src = url;
    return () => URL.revokeObjectURL(url);
  }, [file]);
  return <audio controls ref={audio} />;
}

function stopTracks(recorder) {
  recorder?.stream.getTracks().forEach(track => track.stop());
}

export default function Guestbook({ tr, name, wishes, onPost }) {
  const [author, setAuthor] = useState(null);
  const [note, setNote] = useState('');
  const [audio, setAudio] = useState(null);
  const [error, setError] = useState('');
  const [mode, setMode] = useState('idle');
  const [photo, setPhoto] = useState('');
  const current = useRef(null);
  const alive = useRef(false);
  const timeout = useRef(null);
  const chooser = useRef(null);
  const album = useRef(null);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      clearTimeout(timeout.current);
      stopTracks(current.current);
    };
  }, []);

  function attach(file) {
    if (!file) return;
    if (!file.type.startsWith('audio/') || !file.size || file.size > 5 * 1024 * 1024) {
      setError('Pilih fail audio sehingga 5 MB.');
      return;
    }
    setError('');
    setAudio(file);
  }

  function choosePhoto(file) {
    if (!file) return;
    if (!file.type.startsWith('image/') || file.size > 10 * 1024 * 1024) {
      setError('Pilih gambar sehingga 10 MB.');
      return;
    }
    setError('');
    URL.revokeObjectURL(photo);
    setPhoto(URL.createObjectURL(file));
  }

  function stop() {
    if (current.current?.state === 'recording') {
      setMode('stopping');
      current.current.stop();
    }
  }

  async function record() {
    setMode('pending');
    document.querySelectorAll('audio').forEach(player => player.pause()); // keep the music out of the recording
    setError('');
    let stream;
    try {
      if (!window.MediaRecorder) throw new Error();
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      const recorder = new MediaRecorder(stream);
      current.current = recorder;
      const chunks = [];
      recorder.ondataavailable = event => chunks.push(event.data);
      recorder.onstop = () => {
        clearTimeout(timeout.current);
        stopTracks(recorder);
        current.current = null;
        if (!alive.current) return;
        attach(new Blob(chunks, { type: recorder.mimeType || chunks[0]?.type }));
        setMode('idle');
      };
      recorder.start();
      setMode('recording');
      timeout.current = setTimeout(stop, 60000);
    } catch {
      stream?.getTracks().forEach(track => track.stop());
      setMode('idle');
      setError('Mikrofon tidak tersedia. Benarkan akses mikrofon atau pilih fail audio.');
    }
  }

  function post(event) {
    event.preventDefault();
    if (mode !== 'idle' || (!note.trim() && !audio)) return;
    onPost({ author: (author ?? name).trim(), note: note.trim(), audio, photo });
    setNote('');
    setPhoto('');
    setAudio(null);
    setError('');
  }

  return (
    <>
    <section id="ucapan" className="invite-panel">
      <h2>{tr('Titipkan ucapan')}</h2>
      <form onSubmit={post}>
        <label>{tr('Nama anda')}
          <input required pattern=".*\S.*" maxLength={60} value={author ?? name} onChange={e => setAuthor(e.target.value)} />
        </label>
        <div className="wish-photo">
          {photo && <Avatar wish={{ photo }} />}
          <div className="invite-inline">
            <button type="button" onClick={() => album.current.click()}><PiCameraFill />{tr(photo ? 'Tukar gambar' : 'Tambah gambar anda')}</button>
          </div>
          <input hidden ref={album} type="file" accept="image/*" onChange={e => { choosePhoto(e.target.files[0]); e.target.value = ''; }} />
        </div>
        <label>{tr('Tulis ucapan atau rakam suara')}
          <textarea rows="3" value={note} onChange={e => setNote(e.target.value)} maxLength={500} />
        </label>
        {audio ? (
          <div>
            <Player file={audio} />
            <button type="button" onClick={() => setAudio(null)}>{tr('Padam rakaman')}</button>
          </div>
        ) : (
          <div>
            <div className="invite-inline">
              <button type="button" onClick={mode === 'recording' ? stop : record} disabled={mode === 'pending' || mode === 'stopping'}>
                {mode === 'recording' ? <><PiStopFill />{tr('Hentikan')}</> : <><PiMicrophoneFill />{tr(mode === 'pending' ? 'Menunggu mikrofon…' : 'Rakam suara')}</>}
              </button>
              <button type="button" disabled={mode !== 'idle'} onClick={() => chooser.current.click()}><PiFileAudioFill />{tr('Pilih audio')}</button>
              <input hidden ref={chooser} type="file" accept="audio/*" onChange={e => { attach(e.target.files[0]); e.target.value = ''; }} />
            </div>
            <small>{tr('Rakaman suara sehingga 1 minit.')}</small>
          </div>
        )}
        {error && <p role="alert">{tr(error)}</p>}
        <button className="invite-action" disabled={mode !== 'idle' || (!note.trim() && !audio)}>{tr('Hantar ucapan')}</button>
      </form>
    </section>
    <section id="tetamu" className="invite-panel">
      <h2>{tr('Ucapan tetamu')}</h2>
      <div aria-live="polite">
        {wishes.map(wish => (
          <blockquote key={wish.id}>
            <Avatar wish={wish} />
            <div>
              <strong>{wish.author}</strong>
              {wish.note && <p>{wish.note}</p>}
              {wish.audio && <Player file={wish.audio} />}
            </div>
          </blockquote>
        ))}
      </div>
    </section>
    </>
  );
}
