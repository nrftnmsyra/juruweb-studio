'use client';

import { useEffect } from 'react';

// Moves on to WhatsApp at once. replace() keeps this page out of the back button, so going back
// returns to Aksara instead of bouncing here again. The plain link covers blocked redirects.
export default function Handoff({ url, label }) {
  useEffect(() => { window.location.replace(url); }, [url]);
  return <a className="kd-redirect-link" href={url}>{label}</a>;
}
