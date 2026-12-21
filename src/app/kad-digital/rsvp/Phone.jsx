import { PiBatteryFullFill, PiCellSignalFullFill, PiWifiHighBold } from 'react-icons/pi';

// A phone drawn in CSS with the real invitation running inside it. phone.css shrinks it to fit the
// window without waiting for any script, so it shows as soon as the page arrives.
export default function Phone({ src, title }) {
  return (
    <div className="phone-box">
      <div className="phone-fit">
        <div className="phone">
          <div className="phone-status" aria-hidden="true">
            <span>9:41</span><i className="phone-island" />
            <span><PiCellSignalFullFill /><PiWifiHighBold /><PiBatteryFullFill /></span>
          </div>
          <iframe src={src} title={title} allow="autoplay; fullscreen" />
        </div>
      </div>
    </div>
  );
}
