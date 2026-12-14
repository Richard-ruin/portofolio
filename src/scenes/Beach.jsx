import { Fish, Gull } from "./shapes";

const NIGHT_STARS = [
  { x: "6%", y: "8%", size: 2.2, dur: 4.2, delay: -0.6 },
  { x: "14%", y: "18%", size: 1.8, dur: 5.4, delay: -2.1 },
  { x: "22%", y: "7%", size: 2.6, dur: 3.8, delay: -1.4 },
  { x: "31%", y: "14%", size: 1.6, dur: 6.1, delay: -3.2 },
  { x: "38%", y: "26%", size: 2, dur: 4.8, delay: -0.9, more: true },
  { x: "44%", y: "9%", size: 2.4, dur: 5.2, delay: -2.7 },
  { x: "52%", y: "19%", size: 1.7, dur: 4.5, delay: -1.1 },
  { x: "58%", y: "6%", size: 2.8, dur: 3.9, delay: -2.3 },
  { x: "64%", y: "24%", size: 1.8, dur: 5.7, delay: -0.4, more: true },
  { x: "70%", y: "11%", size: 2.2, dur: 4.6, delay: -3.5 },
  { x: "75%", y: "29%", size: 1.6, dur: 5.9, delay: -1.8, more: true },
  { x: "11%", y: "34%", size: 1.9, dur: 5.1, delay: -2.9, more: true },
  { x: "26%", y: "31%", size: 2.1, dur: 4.4, delay: -0.8 },
  { x: "48%", y: "35%", size: 1.5, dur: 6.3, delay: -4.1, more: true },
  { x: "61%", y: "38%", size: 2, dur: 4.9, delay: -1.6, more: true },
  { x: "86%", y: "6%", size: 2.2, dur: 4.1, delay: -2.2 },
  { x: "93%", y: "17%", size: 1.8, dur: 5.3, delay: -0.7 },
  { x: "91%", y: "31%", size: 2.4, dur: 4.7, delay: -3.0, more: true },
  { x: "18%", y: "44%", size: 1.6, dur: 5.8, delay: -1.9, more: true },
  { x: "35%", y: "41%", size: 1.8, dur: 4.3, delay: -2.5, more: true },
];

function Moon() {
  return (
    <div className="moon">
      <svg
        viewBox="0 0 180 180"
        className="h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="moon-body" cx="38%" cy="35%" r="64%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor="#eef6ff" />
            <stop offset="82%" stopColor="#cfe3f7" />
            <stop offset="100%" stopColor="#adc9e6" />
          </radialGradient>
          <radialGradient id="moon-rim" cx="65%" cy="68%" r="62%">
            <stop offset="55%" stopColor="#6f93b8" stopOpacity="0" />
            <stop offset="100%" stopColor="#5e82a8" stopOpacity="0.34" />
          </radialGradient>
        </defs>

        {/* Badan bulan purnama */}
        <circle cx="90" cy="90" r="76" fill="url(#moon-body)" />
        <circle cx="90" cy="90" r="76" fill="url(#moon-rim)" />

        {/* Kawah bulan halus */}
        <g fill="#a9c5e0" opacity="0.36">
          <circle cx="64" cy="66" r="14" />
          <circle cx="114" cy="58" r="9.5" />
          <circle cx="122" cy="102" r="16" />
          <circle cx="76" cy="118" r="11" />
          <circle cx="52" cy="100" r="7" />
          <circle cx="95" cy="84" r="6" />
          <circle cx="104" cy="132" r="6.5" />
        </g>

        {/* Highlight tipis kawah */}
        <g fill="#ffffff" opacity="0.28">
          <circle cx="61" cy="63" r="10.5" />
          <circle cx="119" cy="99" r="12" />
          <circle cx="74" cy="115" r="8" />
        </g>
      </svg>
    </div>
  );
}

function LagoonFish({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  color = "#ffd166",
  accent = "#ff9f7a",
  className = "",
}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        <g transform={`scale(${flip ? -scale : scale} ${scale})`}>
          <g className="tail" style={{ transformOrigin: "36px 32px" }}>
            <path d="M38 32 L12 14 L18 32 L12 50 Z" fill={color} opacity="0.92" />
          </g>
          <ellipse cx="66" cy="32" rx="30" ry="15.5" fill={color} />
          <path d="M56 18 L68 5 L80 19 Z" fill={accent} opacity="0.88" />
          <path d="M58 46 L68 56 L78 45 Z" fill={accent} opacity="0.58" />
          <circle cx="85" cy="27.5" r="3" fill="#052238" />
          <circle cx="86" cy="26.5" r="1" fill="#e4f6fa" />
          <path
            d="M72 34 q8 2.5 13 -1"
            stroke={accent}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            opacity="0.5"
          />
        </g>
      </g>
    </g>
  );
}

function TropicalIsland({ isNight = false }) {
  const p = isNight
    ? {
        lagoonOuter0: "#194a6e",
        lagoonOuter1: "#1c567d",
        lagoonOuter2: "#21628a",
        lagoonOuter3: "#153456",
        lagoonMid0: "#174669",
        lagoonMid1: "#1d587f",
        lagoonMid2: "#153456",
        lagoonShallow0: "#2e7396",
        lagoonShallow1: "#215d82",
        lagoonShallow2: "#184769",
        wave1: "rgba(196,228,255,0.46)",
        wave2: "rgba(164,210,248,0.36)",
        wave3: "rgba(196,228,255,0.32)",
        waveGlint1: "rgba(196,228,255,0.38)",
        waveGlint2: "rgba(196,228,255,0.32)",
        foam: "rgba(182,222,252,0.34)",
        sand0: "#637082",
        sand1: "#4d596b",
        sand2: "#3b4759",
        sandHi0: "#7a889c",
        sandHi1: "#556378",
        sandAccent: "#3b4759",
        sandDot: "#3a4657",
        starfish: "#bd746c",
        hill0: "#2e6b62",
        hill1: "#1e4a47",
        bushBack1: "#1a4240",
        bushBack2: "#23544f",
        bushBack3: "#285d56",
        bushBack4: "#2e675e",
        palmShadow: "#2f3b4d",
        trunk0: "#5e4c42",
        trunk1: "#3e312b",
        trunkSeg: "#2e241f",
        frondDark: "#1b4542",
        frondMid: "#245852",
        frondLight: "#2f6b62",
        frondFront: "#296058",
        coconut1: "#3d2d25",
        coconut2: "#31231c",
        coconut3: "#4a382e",
        bushFront1: "#265a52",
        bushFront2: "#306c62",
        bushFront3: "#1f4d47",
        fern1: "#1a423e",
        fern2: "#255750",
        rock1: "#3f5466",
        rock2: "#526c80",
        rock3: "#324454",
        rock4: "#465d70",
        flower1: "#d68472",
        flowerCenter1: "#f5e3b3",
        flower2: "#d9c27a",
        flowerCenter2: "#d68472",
        fish1: "#5cf2d6",
        fish1Acc: "#8fd6e0",
        fish2: "#d48577",
        fish2Acc: "#e3c57b",
        fish3: "#7ce8df",
        fish3Acc: "#4fb8c9",
        fish4: "#d9c07c",
        fish4Acc: "#c97d70",
      }
    : {
        lagoonOuter0: "#52c5d4",
        lagoonOuter1: "#7ad7e2",
        lagoonOuter2: "#a7e6ec",
        lagoonOuter3: "#8fd6e0",
        lagoonMid0: "#49bccd",
        lagoonMid1: "#72d3df",
        lagoonMid2: "#9be2e9",
        lagoonShallow0: "#b6f1f0",
        lagoonShallow1: "#7ee0e0",
        lagoonShallow2: "#58c7d5",
        wave1: "rgba(255,255,255,0.68)",
        wave2: "rgba(228,246,250,0.58)",
        wave3: "rgba(255,255,255,0.52)",
        waveGlint1: "rgba(255,255,255,0.55)",
        waveGlint2: "rgba(255,255,255,0.48)",
        foam: "rgba(255,255,255,0.62)",
        sand0: "#faeed5",
        sand1: "#f2ddb4",
        sand2: "#e5c78f",
        sandHi0: "#fff6e3",
        sandHi1: "#f3dfb7",
        sandAccent: "#e2c38a",
        sandDot: "#d9b478",
        starfish: "#ff9f7a",
        hill0: "#93dcb4",
        hill1: "#62b48a",
        bushBack1: "#5aa982",
        bushBack2: "#6ebd94",
        bushBack3: "#75c59b",
        bushBack4: "#7fd0a5",
        palmShadow: "#d8b87d",
        trunk0: "#cfa37a",
        trunk1: "#a77851",
        trunkSeg: "#9b6e49",
        frondDark: "#55a67e",
        frondMid: "#6ec095",
        frondLight: "#87d4ab",
        frondFront: "#78ca9f",
        coconut1: "#8f613f",
        coconut2: "#7d5334",
        coconut3: "#a2714b",
        bushFront1: "#77c79c",
        bushFront2: "#8ed8b0",
        bushFront3: "#65b78c",
        fern1: "#529f79",
        fern2: "#69ba90",
        rock1: "#9fb6c2",
        rock2: "#bdd0da",
        rock3: "#8ca5b2",
        rock4: "#a7bcc7",
        flower1: "#ff9f7a",
        flowerCenter1: "#fff6d6",
        flower2: "#ffe08a",
        flowerCenter2: "#ff9f7a",
        fish1: "#ffd166",
        fish1Acc: "#ff9f7a",
        fish2: "#ff9f7a",
        fish2Acc: "#ffd166",
        fish3: "#5cf2d6",
        fish3Acc: "#8fd6e0",
        fish4: "#ffe08a",
        fish4Acc: "#ff9f7a",
      };

  return (
    <div className="tropical-island">
      <svg
        viewBox="0 0 760 560"
        className="h-auto w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          {/* Gradasi air laut menyatu ke background Hero */}
          <radialGradient id="lagoon-outer" cx="56%" cy="54%" r="52%">
            <stop offset="0%" stopColor={p.lagoonOuter0} stopOpacity="0.82" />
            <stop offset="52%" stopColor={p.lagoonOuter1} stopOpacity="0.62" />
            <stop offset="82%" stopColor={p.lagoonOuter2} stopOpacity="0.28" />
            <stop offset="100%" stopColor={p.lagoonOuter3} stopOpacity="0" />
          </radialGradient>

          <radialGradient id="lagoon-mid" cx="55%" cy="52%" r="48%">
            <stop offset="0%" stopColor={p.lagoonMid0} stopOpacity="0.85" />
            <stop offset="65%" stopColor={p.lagoonMid1} stopOpacity="0.55" />
            <stop offset="100%" stopColor={p.lagoonMid2} stopOpacity="0" />
          </radialGradient>

          <linearGradient id="lagoon-shallow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p.lagoonShallow0} stopOpacity="0.88" />
            <stop offset="55%" stopColor={p.lagoonShallow1} stopOpacity="0.72" />
            <stop offset="100%" stopColor={p.lagoonShallow2} stopOpacity="0.45" />
          </linearGradient>

          {/* Gradasi pasir pantai */}
          <linearGradient id="sand-base" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor={p.sand0} />
            <stop offset="55%" stopColor={p.sand1} />
            <stop offset="100%" stopColor={p.sand2} />
          </linearGradient>

          <linearGradient id="sand-highlight" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={p.sandHi0} stopOpacity={isNight ? "0.52" : "0.92"} />
            <stop offset="100%" stopColor={p.sandHi1} stopOpacity="0.3" />
          </linearGradient>

          {/* Gradasi rumput & vegetasi */}
          <linearGradient id="hill-green" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor={p.hill0} />
            <stop offset="100%" stopColor={p.hill1} />
          </linearGradient>

          <linearGradient id="trunk-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={p.trunk0} />
            <stop offset="100%" stopColor={p.trunk1} />
          </linearGradient>

          {isNight ? (
            <radialGradient id="firefly-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff7cc" stopOpacity="1" />
              <stop offset="45%" stopColor="#9cfce8" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#5cf2d6" stopOpacity="0" />
            </radialGradient>
          ) : null}
        </defs>

        {/* === LAYER 1: AIR LAUT === */}
        <path
          d="M 48 398 C 66 292 225 236 432 242 C 625 248 756 308 760 398 C 764 494 612 554 405 554 C 192 554 32 492 48 398 Z"
          fill="url(#lagoon-outer)"
        />
        <path
          d="M 118 396 C 138 312 268 268 442 274 C 605 280 738 326 742 398 C 746 470 600 520 420 520 C 236 520 100 470 118 396 Z"
          fill="url(#lagoon-mid)"
        />
        <path
          d="M 186 392 C 208 328 314 294 456 298 C 594 302 710 340 716 394 C 722 448 594 486 444 486 C 292 486 168 446 186 392 Z"
          fill="url(#lagoon-shallow)"
        />

        {/* === LAYER 2: OMBAK KECIL DI SEKITAR PULAU === */}
        <g fill="none" strokeLinecap="round">
          <path
            className="island-wave island-wave-1"
            d="M 152 386 C 162 438 258 478 392 486 C 512 493 628 474 694 438"
            stroke={p.wave1}
            strokeWidth="3.5"
            strokeDasharray="120 26 70 22 140"
          />
          <path
            className="island-wave island-wave-2"
            d="M 106 410 C 136 472 256 516 416 518 C 542 520 652 496 720 456"
            stroke={p.wave2}
            strokeWidth="2.8"
            strokeDasharray="90 28 110 24 85"
          />
          <path
            className="island-wave island-wave-3"
            d="M 178 340 C 216 300 310 276 426 274"
            stroke={p.wave3}
            strokeWidth="2.4"
            strokeDasharray="64 20 82"
          />
          {/* Kilau air halus */}
          <path
            className="island-wave island-wave-2"
            d="M 96 364 Q 118 358 140 364"
            stroke={p.waveGlint1}
            strokeWidth="2.2"
          />
          <path
            className="island-wave island-wave-1"
            d="M 272 526 Q 302 520 332 526"
            stroke={p.waveGlint2}
            strokeWidth="2.2"
          />
        </g>

        {/* === LAYER 3: IKAN BERENANG DI SEKITAR PULAU === */}
        <LagoonFish
          x={112}
          y={404}
          scale={0.44}
          color={p.fish1}
          accent={p.fish1Acc}
          className="island-fish island-fish-1"
        />
        <LagoonFish
          x={216}
          y={466}
          scale={0.36}
          flip
          color={p.fish2}
          accent={p.fish2Acc}
          className="island-fish island-fish-2"
        />
        <LagoonFish
          x={178}
          y={316}
          scale={0.32}
          color={p.fish3}
          accent={p.fish3Acc}
          className="island-fish island-fish-3"
        />
        <LagoonFish
          x={354}
          y={496}
          scale={0.3}
          color={p.fish4}
          accent={p.fish4Acc}
          className="island-fish island-fish-4 decor-more"
        />

        {/* === LAYER 4: PANTAI BERPASIR === */}
        {/* Busa tipis tepi pantai */}
        <path
          className="island-foam"
          d="M 222 390 C 238 330 334 292 468 292 C 594 292 692 330 706 386 C 716 428 622 464 466 464 C 318 464 208 432 222 390 Z"
          fill={p.foam}
        />
        {/* Daratan pasir utama */}
        <path
          d="M 234 388 C 250 332 342 298 468 298 C 588 298 680 332 694 384 C 704 422 616 454 466 454 C 326 454 220 426 234 388 Z"
          fill="url(#sand-base)"
        />
        {/* Highlight pasir kering bagian atas */}
        <path
          d="M 274 378 C 296 336 372 308 474 310 C 570 312 646 338 658 374 C 664 402 586 426 468 426 C 350 426 260 404 274 378 Z"
          fill="url(#sand-highlight)"
        />
        {/* Aksen tekstur pantai minimalis */}
        <path
          d="M 284 416 C 334 432 404 438 474 438"
          fill="none"
          stroke={p.sandAccent}
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Bintang laut kecil */}
        <path
          d="M 326 410 l 3 6 l 7 1 l -5 4 l 1 7 l -6 -3 l -6 3 l 1 -7 l -5 -4 l 7 -1 z"
          fill={p.starfish}
          opacity="0.88"
        />
        <circle cx="598" cy="406" r="2.6" fill={p.sandDot} opacity="0.65" />
        <circle cx="612" cy="412" r="2" fill={p.sandDot} opacity="0.55" />
        <circle cx="364" cy="424" r="2.2" fill={p.sandDot} opacity="0.6" />

        {/* === LAYER 5: RUMPUT, BEBATUAN & SEMAK TROPIS === */}
        {/* Gundukan rumput */}
        <path
          d="M 354 352 C 378 314 446 296 518 302 C 578 307 624 328 634 354 C 618 368 558 378 492 378 C 422 378 366 368 354 352 Z"
          fill="url(#hill-green)"
        />

        {/* Semak belakang */}
        <g>
          <circle cx="406" cy="334" r="24" fill={p.bushBack1} />
          <circle cx="430" cy="328" r="20" fill={p.bushBack2} />
          <circle cx="574" cy="336" r="26" fill={p.bushBack1} />
          <circle cx="602" cy="342" r="21" fill={p.bushBack3} />
          <circle cx="550" cy="332" r="18" fill={p.bushBack4} />
        </g>

        {/* === LAYER 6: POHON KELAPA 1 (UTAMA, LEBIH TINGGI) === */}
        <g>
          {/* Bayangan lembut di pasir */}
          <ellipse cx="458" cy="364" rx="44" ry="9" fill={p.palmShadow} opacity="0.45" />
          {/* Batang melengkung */}
          <path
            d="M 468 352 C 464 294 452 224 424 156 L 438 153 C 468 220 482 292 486 352 Z"
            fill="url(#trunk-grad)"
          />
          {/* Segmen batang minimalis */}
          <g stroke={p.trunkSeg} strokeWidth="1.8" strokeLinecap="round" opacity="0.45" fill="none">
            <path d="M 467 328 Q 476 325 484 328" />
            <path d="M 463 300 Q 472 296 481 299" />
            <path d="M 457 272 Q 466 268 475 271" />
            <path d="M 450 244 Q 459 240 468 243" />
            <path d="M 442 216 Q 450 212 459 215" />
            <path d="M 433 188 Q 441 184 449 187" />
          </g>

          {/* Tajuk daun kelapa utama (bergoyang natural) */}
          <g className="palm-crown palm-crown-main" style={{ transformOrigin: "430px 155px" }}>
            {/* Daun belakang */}
            <path
              d="M 430 155 C 392 118 338 108 296 130 C 336 128 384 140 426 160 Z"
              fill={p.frondDark}
            />
            <path
              d="M 430 155 C 462 108 518 96 562 116 C 520 116 472 132 434 158 Z"
              fill={p.frondDark}
            />
            {/* Daun tengah kiri & kanan */}
            <path
              d="M 430 155 C 378 140 322 158 286 198 C 328 176 382 164 428 162 Z"
              fill={p.frondMid}
            />
            <path
              d="M 430 155 C 482 136 538 148 576 184 C 534 168 480 160 434 162 Z"
              fill={p.frondMid}
            />
            {/* Daun atas & depan */}
            <path
              d="M 430 155 C 402 104 374 80 344 76 C 378 96 406 122 426 155 Z"
              fill={p.frondLight}
            />
            <path
              d="M 430 155 C 448 104 478 82 508 82 C 478 100 454 124 434 155 Z"
              fill={p.frondLight}
            />
            <path
              d="M 430 156 C 402 178 378 212 368 242 C 392 212 414 184 432 162 Z"
              fill={p.frondFront}
            />
            {/* Buah kelapa */}
            <circle cx="422" cy="166" r="7.5" fill={p.coconut1} />
            <circle cx="436" cy="168" r="7.5" fill={p.coconut2} />
            <circle cx="429" cy="174" r="7" fill={p.coconut3} />
          </g>
        </g>

        {/* === LAYER 7: POHON KELAPA 2 (LEBIH PENDEK, CONDONG KANAN) === */}
        <g>
          <path
            d="M 526 356 C 534 306 552 256 582 206 L 594 211 C 566 260 550 308 542 356 Z"
            fill="url(#trunk-grad)"
          />
          <g stroke={p.trunkSeg} strokeWidth="1.6" strokeLinecap="round" opacity="0.42" fill="none">
            <path d="M 529 332 Q 537 330 544 333" />
            <path d="M 535 306 Q 543 304 550 307" />
            <path d="M 544 280 Q 552 278 559 281" />
            <path d="M 555 254 Q 563 252 570 256" />
            <path d="M 568 230 Q 575 229 582 233" />
          </g>

          {/* Tajuk daun kelapa kedua (bergoyang asinkron) */}
          <g className="palm-crown palm-crown-sub" style={{ transformOrigin: "588px 208px" }}>
            <path
              d="M 588 208 C 554 176 508 172 476 194 C 510 190 550 198 585 212 Z"
              fill={p.frondDark}
            />
            <path
              d="M 588 208 C 626 174 672 174 704 200 C 668 192 628 198 591 212 Z"
              fill={p.frondDark}
            />
            <path
              d="M 588 208 C 546 206 506 226 486 258 C 516 236 554 222 588 214 Z"
              fill={p.frondMid}
            />
            <path
              d="M 588 208 C 632 202 674 220 698 252 C 666 232 626 220 590 214 Z"
              fill={p.frondMid}
            />
            <path
              d="M 588 208 C 578 166 594 142 618 134 C 602 156 594 180 590 208 Z"
              fill={p.frondLight}
            />
            {/* Buah kelapa */}
            <circle cx="582" cy="217" r="6" fill={p.coconut1} />
            <circle cx="593" cy="218" r="6" fill={p.coconut3} />
          </g>
        </g>

        {/* === LAYER 8: SEMAK DEPAN, BEBATUAN & BUNGA TROPIS === */}
        <g>
          {/* Semak depan kiri */}
          <circle cx="386" cy="356" r="18" fill={p.bushFront1} />
          <circle cx="408" cy="358" r="22" fill={p.bushFront2} />
          <circle cx="432" cy="362" r="15" fill={p.bushFront3} />

          {/* Semak depan kanan */}
          <circle cx="556" cy="360" r="20" fill={p.bushFront2} />
          <circle cx="582" cy="362" r="16" fill={p.bushFront3} />

          {/* Daun pakis/tropis kecil */}
          <path d="M 498 364 Q 488 338 474 334 Q 492 348 500 366 Z" fill={p.fern1} />
          <path d="M 504 364 Q 512 336 528 332 Q 510 348 504 366 Z" fill={p.fern2} />

          {/* Bebatuan bulat */}
          <path
            d="M 334 374 C 334 358 348 348 366 350 C 382 352 392 362 392 374 Z"
            fill={p.rock1}
          />
          <path
            d="M 340 374 C 340 362 350 354 364 355 C 374 356 382 364 382 374 Z"
            fill={p.rock2}
          />
          <path
            d="M 380 376 C 380 367 390 362 400 364 C 410 365 416 370 416 376 Z"
            fill={p.rock3}
          />
          <path
            d="M 604 374 C 604 364 614 358 626 360 C 638 362 644 368 644 374 Z"
            fill={p.rock4}
          />

          {/* Bunga tropis mungil */}
          <circle cx="406" cy="348" r="3.6" fill={p.flower1} />
          <circle cx="406" cy="348" r="1.4" fill={p.flowerCenter1} />
          <circle cx="564" cy="350" r="3.4" fill={p.flower2} />
          <circle cx="564" cy="350" r="1.3" fill={p.flowerCenter2} />
          <circle cx="424" cy="358" r="2.8" fill={p.flower2} />
        </g>

        {/* === LAYER 9 (MALAM): KUNANG-KUNANG DI SEKITAR PULAU === */}
        {isNight ? (
          <g>
            <circle className="island-firefly" cx="372" cy="316" r="8" fill="url(#firefly-glow)" style={{ "--dur": "5.2s", "--delay": "-1.2s" }} />
            <circle className="island-firefly" cx="496" cy="276" r="7" fill="url(#firefly-glow)" style={{ "--dur": "6.4s", "--delay": "-3.1s" }} />
            <circle className="island-firefly" cx="546" cy="312" r="8.5" fill="url(#firefly-glow)" style={{ "--dur": "4.8s", "--delay": "-0.5s" }} />
            <circle className="island-firefly" cx="442" cy="236" r="6.5" fill="url(#firefly-glow)" style={{ "--dur": "5.8s", "--delay": "-2.4s" }} />
            <circle className="island-firefly" cx="624" cy="288" r="7.5" fill="url(#firefly-glow)" style={{ "--dur": "6.1s", "--delay": "-4.0s" }} />
            <circle className="island-firefly" cx="344" cy="344" r="6" fill="url(#firefly-glow)" style={{ "--dur": "5.5s", "--delay": "-1.9s" }} />
          </g>
        ) : null}
      </svg>
    </div>
  );
}

export default function Beach({ isNight = false }) {
  return (
    <div className="decor" aria-hidden="true">
      {isNight ? (
        <>
          {/* Bintang-bintang berkelip di langit malam */}
          {NIGHT_STARS.map((star, idx) => (
            <span
              key={idx}
              className={`star${star.more ? " decor-more" : ""}`}
              style={{
                left: star.x,
                top: star.y,
                "--size": `${star.size}px`,
                "--dur": `${star.dur}s`,
                "--delay": `${star.delay}s`,
              }}
            />
          ))}

          {/* Bintang jatuh halus berkala */}
          <span className="shooting-star decor-more" />

          {/* Bulan & cahaya pendar malam */}
          <div className="moon-haze" />
          <Moon />

          {/* Pantulan cahaya bulan di permukaan laut */}
          <div className="moon-reflection" />
        </>
      ) : (
        <>
          <div className="sun-haze" />
          <div className="sun" />

          <div
            className="drift"
            style={{ "--y": "8%", "--dur": "58s", "--delay": "-14s", "--o": 0.65 }}
          >
            <div className="bob" style={{ "--bob-dur": "9s" }}>
              <Gull width={44} />
            </div>
          </div>
          <div
            className="drift decor-more"
            style={{ "--y": "16%", "--dur": "74s", "--delay": "-38s", "--o": 0.45 }}
          >
            <div className="bob" style={{ "--bob-dur": "11s" }}>
              <Gull width={30} />
            </div>
          </div>
        </>
      )}

      {/* Riak cahaya permukaan laut tenang di sisi kiri */}
      <svg
        className="surface-shimmer-lines"
        viewBox="0 0 600 120"
        aria-hidden="true"
        focusable="false"
      >
        <g
          fill="none"
          stroke={isNight ? "rgba(195,228,255,0.34)" : "rgba(255,255,255,0.42)"}
          strokeLinecap="round"
        >
          <path className="island-wave" d="M 36 42 Q 86 36 136 42" strokeWidth="2.4" />
          <path className="island-wave island-wave-2" d="M 210 68 Q 272 61 334 68" strokeWidth="2.2" />
          <path className="island-wave island-wave-3" d="M 96 92 Q 148 86 200 92" strokeWidth="2" />
          <path className="island-wave" d="M 380 48 Q 430 42 480 48" strokeWidth="1.8" />
        </g>
      </svg>

      {/* Kelompok ikan kecil berenang tenang di perairan dangkal Hero */}
      <div
        className="drift"
        style={{ "--y": "76%", "--dur": "50s", "--delay": "-12s", "--o": isNight ? 0.68 : 0.8 }}
      >
        <div className="bob" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Fish
            width={38}
            color={isNight ? "#5cf2d6" : "#ffd166"}
            accent={isNight ? "#8fd6e0" : "#ff9f7a"}
          />
          <Fish
            width={26}
            color={isNight ? "#8fd6e0" : "#5cf2d6"}
            accent={isNight ? "#c9e8ef" : "#8fd6e0"}
            style={{ marginTop: "11px" }}
          />
          <Fish
            width={32}
            color={isNight ? "#d48577" : "#ff9f7a"}
            accent={isNight ? "#e3c57b" : "#ffd166"}
            style={{ marginTop: "-6px" }}
          />
        </div>
      </div>

      <div
        className="drift-rev decor-more"
        style={{ "--y": "86%", "--dur": "60s", "--delay": "-28s", "--o": isNight ? 0.6 : 0.72 }}
      >
        <div className="bob" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Fish width={30} color="#8fd6e0" accent="#5cf2d6" />
          <Fish
            width={22}
            color={isNight ? "#c9e8ef" : "#ffe08a"}
            accent={isNight ? "#5cf2d6" : "#ff9f7a"}
            style={{ marginTop: "9px" }}
          />
        </div>
      </div>

      <TropicalIsland isNight={isNight} />
    </div>
  );
}
