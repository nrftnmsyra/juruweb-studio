import Image from 'next/image';
import { useId } from 'react';

const tagline = 'Setiap kata membawa Makna';

// Share the studio artwork's 206-unit height and baseline, including its optical padding.
function PoweredBy() {
  const e = 'M0 112H46C46 97 36 87 23 87C9 87 0 98 0 114C0 130 10 140 25 140Q36 140 43 134';
  return (
    <svg viewBox="0 0 568 206" fill="none" stroke="currentColor" strokeWidth="13.5"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 139V70H34C63 70 63 111 34 111H8" />
      <ellipse cx="87" cy="114" rx="23" ry="26" />
      <path d="M121 89L139 139L155 98L171 139L189 89" />
      <path d={e} transform="translate(199)" />
      <path d="M260 89V139M260 113Q262 82 287 89" />
      <path d={e} transform="translate(296)" />
      <path d="M400 65V139M400 114C400 79 353 79 353 114S400 149 400 114" />
      <path d="M441 65V139M441 114C441 79 488 79 488 114S441 149 441 114" />
      <path d="M500 89L523 137M546 89L517 151Q512 163 501 162" />
    </svg>
  );
}

// Use the original artwork as a stencil so the metallic finish follows every stroke.
export default function AksaraLogo({ onDark = false }) {
  const id = useId();
  const paint = (name) => `url(#${id}-${name})`;
  const colours = onDark
    ? ['#d1ffeb', '#9dedd0', '#52bc99', '#a9f6da', '#82debb']
    : ['#8ddcbb', '#13845d', '#00402e', '#33a77a', '#00513b'];

  return (
    <a href="#atas" className="kd-logo" aria-label={`Aksara, ${tagline}, powered by Juruweb Studio`}>
      <svg viewBox="124 326 1288 346" aria-hidden="true">
        <defs>
          <filter id={`${id}-ink`} colorInterpolationFilters="sRGB">
            <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 -1.2 0 0 1.15" />
          </filter>
          <mask id={`${id}-letters`} maskUnits="userSpaceOnUse" x="124" y="326" width="1288" height="346">
            <image href="/kad-digital/aksara-letters.webp" x="124" y="326" width="1288" height="346" filter={paint('ink')} />
          </mask>
          <linearGradient id={`${id}-metal`} x1="0" y1="0" x2=".08" y2="1">
            {colours.map((colour, i) => (
              <stop key={colour} offset={[0, .26, .53, .71, 1][i]} stopColor={colour} />
            ))}
          </linearGradient>
          <linearGradient id={`${id}-gold`} x1="0" y1="0" x2=".08" y2="1">
            <stop stopColor={onDark ? '#fff1be' : '#b17928'} />
            <stop offset=".32" stopColor={onDark ? '#f3c876' : '#855014'} />
            <stop offset=".55" stopColor={onDark ? '#fff4cd' : '#c28b39'} />
            <stop offset="1" stopColor={onDark ? '#d6a04c' : '#67400e'} />
          </linearGradient>
          <linearGradient id={`${id}-glint`} x1="0" y1="0" x2="1" y2=".25">
            <stop stopColor="white" stopOpacity="0" />
            <stop offset=".48" stopColor="#fffbe2" stopOpacity=".92" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <filter id={`${id}-bevel`} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" result="height" />
            <feSpecularLighting in="height" surfaceScale="12" specularConstant={onDark ? 0.32 : 0.57} specularExponent="12" result="light">
              <feDistantLight azimuth="235" elevation="44" />
            </feSpecularLighting>
            <feComposite in="light" in2="SourceAlpha" operator="in" result="shine" />
            <feComposite in="shine" in2="SourceGraphic" operator="arithmetic" k2="1" k3="1" />
          </filter>
        </defs>
        <g filter={paint('bevel')}>
          <rect x="124" y="326" width="1288" height="330" mask={paint('letters')} fill={paint('metal')} />
        </g>
        <g mask={paint('letters')}>
          <rect className="kd-glint" x="124" y="326" width="322" height="346" fill={paint('glint')} />
        </g>
      </svg>
      <svg className="kd-tagline" viewBox="130 245 1745 165" aria-hidden="true">
        <defs>
          <mask id={`${id}-tagline`} maskUnits="userSpaceOnUse" x="130" y="245" width="1745" height="165">
            <image href="/kad-digital/aksara-tagline.jpg" width="2000" height="667" filter={paint('ink')} />
          </mask>
        </defs>
        <g filter={paint('bevel')}>
          <rect x="130" y="245" width="1745" height="165" mask={paint('tagline')} fill={paint('gold')} />
        </g>
        <g mask={paint('tagline')}>
          <rect className="kd-glint" x="130" y="245" width="436" height="165" fill={paint('glint')} />
        </g>
      </svg>
      <span className="kd-powered">
        <PoweredBy />
        <Image
          src={onDark ? '/light-bg-logo.png' : '/dark-bg-logo.png'}
          alt="Juruweb Studio"
          width={1597}
          height={469}
          sizes="72px"
          loading="eager"
        />
      </span>
    </a>
  );
}
