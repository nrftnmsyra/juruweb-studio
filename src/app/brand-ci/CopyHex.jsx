'use client';

import { useState } from 'react';

/** A colour code you can tap to copy. */
export default function CopyHex({ hex }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="bc-hex"
      onClick={() => {
        navigator.clipboard?.writeText(hex).then(() => {
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        });
      }}>
      {done ? 'Disalin ✓' : hex}
    </button>
  );
}
