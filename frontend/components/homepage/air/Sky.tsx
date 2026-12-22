import s from './AirHome.module.css';

function Cloud({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 220 90" aria-hidden="true">
      <path d="M38 82c-19 0-32-11-32-25 0-13 11-24 26-24 3-17 19-29 38-29 15 0 28 7 35 19 5-3 11-4 17-4 19 0 34 13 35 30 16 1 29 11 29 23 0 6-4 10-10 10z" />
    </svg>
  );
}

/** The clouds drifting over a hero. */
export function Clouds() {
  return (
    <div className={s.sky} aria-hidden="true">
      {[s.c1, s.c2, s.c3, s.c4, s.c5, s.c6].map((c) => (
        <Cloud key={c} className={`${s.cloud} ${c}`} />
      ))}
    </div>
  );
}

/** Pale hills and pines behind the phones: the same world as the app's headers. */
export function Land() {
  return (
    <svg className={s.land} viewBox="0 0 1440 720" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <path className={s.back} d="M0 330 L150 150 L260 250 L400 40 L560 260 L660 170 L760 280 L900 60 L1040 250 L1150 130 L1290 270 L1440 120 V720 H0Z" />
      <path className={s.backShade} d="M400 40 L560 260 L470 260Z M900 60 L1040 250 L955 250Z M150 150 L260 250 L195 250Z M1150 130 L1290 270 L1205 270Z M1440 120 L1440 300 L1390 300Z" />
      <path className={s.snow} d="M400 40 L360 100 L384 94 L402 110 L420 92 L446 100Z M900 60 L862 116 L885 110 L902 126 L919 108 L944 116Z M150 150 L122 192 L140 188 L152 200 L165 187 L183 192Z M1150 130 L1120 174 L1139 170 L1151 182 L1164 168 L1183 174Z" />
      <path className={s.far} d="M0 440 L190 290 L330 400 L470 320 L620 430 L760 330 L900 440 L1060 300 L1200 410 L1330 320 L1440 400 V720 H0Z" />
      <path className={s.snow} d="M190 290 L162 316 L178 313 L191 324 L204 312 L222 316Z M1060 300 L1032 327 L1049 323 L1061 334 L1074 322 L1092 327Z M760 330 L736 352 L750 349 L761 358 L772 348 L788 352Z" />
      <path className={s.near} d="M0 560 C180 510 330 544 480 532 C640 518 760 556 940 540 C1110 524 1270 550 1440 526 V720 H0Z" />
      {[60, 118, 170, 1270, 1325, 1385].map((x, i) => (
        <path key={x} className={s.pine} d={`M${x} ${480 - (i % 2) * 26} l-30 60 h16 l-23 42 h74 l-23 -42 h16z`} />
      ))}
    </svg>
  );
}

/** The white curve a hero ends on. */
export function Wave() {
  return (
    <svg className={s.wave} viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
      <path className={s.waveFill} d="M0 140 V96 C240 40 470 18 720 34 C980 50 1200 96 1440 62 V140Z" />
      <path className={s.waveEdge} d="M0 96 C240 40 470 18 720 34 C980 50 1200 96 1440 62" />
    </svg>
  );
}
