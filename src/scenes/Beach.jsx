import { Fish, Gull } from "./shapes";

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

function TropicalIsland() {
  return (
    <div className="tropical-island">
      <svg
        viewBox="0 0 760 560"
        className="h-auto w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          {/* Gradasi air laut turquoise lembut menyatu ke background Hero */}
          <radialGradient id="lagoon-outer" cx="56%" cy="54%" r="52%">
            <stop offset="0%" stopColor="#52c5d4" stopOpacity="0.82" />
            <stop offset="52%" stopColor="#7ad7e2" stopOpacity="0.62" />
            <stop offset="82%" stopColor="#a7e6ec" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#8fd6e0" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="lagoon-mid" cx="55%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#49bccd" stopOpacity="0.85" />
            <stop offset="65%" stopColor="#72d3df" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#9be2e9" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="lagoon-shallow" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b6f1f0" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#7ee0e0" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#58c7d5" stopOpacity="0.45" />
          </linearGradient>

          {/* Gradasi pasir krem hangat */}
          <linearGradient id="sand-base" x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0%" stopColor="#faeed5" />
            <stop offset="55%" stopColor="#f2ddb4" />
            <stop offset="100%" stopColor="#e5c78f" />
          </linearGradient>

          <linearGradient id="sand-highlight" x1="0" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#fff6e3" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#f3dfb7" stopOpacity="0.35" />
          </linearGradient>

          {/* Gradasi rumput & vegetasi pastel */}
          <linearGradient id="hill-green" x1="0.2" y1="0" x2="0.8" y2="1">
            <stop offset="0%" stopColor="#93dcb4" />
            <stop offset="100%" stopColor="#62b48a" />
          </linearGradient>

          <linearGradient id="trunk-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#cfa37a" />
            <stop offset="100%" stopColor="#a77851" />
          </linearGradient>
        </defs>

        {/* === LAYER 1: AIR LAUT TURQUOISE === */}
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
            stroke="rgba(255,255,255,0.68)"
            strokeWidth="3.5"
            strokeDasharray="120 26 70 22 140"
          />
          <path
            className="island-wave island-wave-2"
            d="M 106 410 C 136 472 256 516 416 518 C 542 520 652 496 720 456"
            stroke="rgba(228,246,250,0.58)"
            strokeWidth="2.8"
            strokeDasharray="90 28 110 24 85"
          />
          <path
            className="island-wave island-wave-3"
            d="M 178 340 C 216 300 310 276 426 274"
            stroke="rgba(255,255,255,0.52)"
            strokeWidth="2.4"
            strokeDasharray="64 20 82"
          />
          {/* Kilau air halus */}
          <path
            className="island-wave island-wave-2"
            d="M 96 364 Q 118 358 140 364"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="2.2"
          />
          <path
            className="island-wave island-wave-1"
            d="M 272 526 Q 302 520 332 526"
            stroke="rgba(255,255,255,0.48)"
            strokeWidth="2.2"
          />
        </g>

        {/* === LAYER 3: IKAN BERENANG DI SEKITAR PULAU === */}
        <LagoonFish
          x={112}
          y={404}
          scale={0.44}
          color="#ffd166"
          accent="#ff9f7a"
          className="island-fish island-fish-1"
        />
        <LagoonFish
          x={216}
          y={466}
          scale={0.36}
          flip
          color="#ff9f7a"
          accent="#ffd166"
          className="island-fish island-fish-2"
        />
        <LagoonFish
          x={178}
          y={316}
          scale={0.32}
          color="#5cf2d6"
          accent="#8fd6e0"
          className="island-fish island-fish-3"
        />
        <LagoonFish
          x={354}
          y={496}
          scale={0.3}
          color="#ffe08a"
          accent="#ff9f7a"
          className="island-fish island-fish-4 decor-more"
        />

        {/* === LAYER 4: PANTAI BERPASIR KREM === */}
        {/* Busa tipis tepi pantai */}
        <path
          className="island-foam"
          d="M 222 390 C 238 330 334 292 468 292 C 594 292 692 330 706 386 C 716 428 622 464 466 464 C 318 464 208 432 222 390 Z"
          fill="rgba(255,255,255,0.62)"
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
          stroke="#e2c38a"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.55"
        />

        {/* Bintang laut pastel kecil */}
        <path
          d="M 326 410 l 3 6 l 7 1 l -5 4 l 1 7 l -6 -3 l -6 3 l 1 -7 l -5 -4 l 7 -1 z"
          fill="#ff9f7a"
          opacity="0.88"
        />
        <circle cx="598" cy="406" r="2.6" fill="#d9b478" opacity="0.65" />
        <circle cx="612" cy="412" r="2" fill="#d9b478" opacity="0.55" />
        <circle cx="364" cy="424" r="2.2" fill="#d9b478" opacity="0.6" />

        {/* === LAYER 5: RUMPUT, BEBATUAN & SEMAK TROPIS === */}
        {/* Gundukan rumput pastel */}
        <path
          d="M 354 352 C 378 314 446 296 518 302 C 578 307 624 328 634 354 C 618 368 558 378 492 378 C 422 378 366 368 354 352 Z"
          fill="url(#hill-green)"
        />

        {/* Semak belakang */}
        <g>
          <circle cx="406" cy="334" r="24" fill="#5aa982" />
          <circle cx="430" cy="328" r="20" fill="#6ebd94" />
          <circle cx="574" cy="336" r="26" fill="#5aa982" />
          <circle cx="602" cy="342" r="21" fill="#75c59b" />
          <circle cx="550" cy="332" r="18" fill="#7fd0a5" />
        </g>

        {/* === LAYER 6: POHON KELAPA 1 (UTAMA, LEBIH TINGGI) === */}
        <g>
          {/* Bayangan lembut di pasir */}
          <ellipse cx="458" cy="364" rx="44" ry="9" fill="#d8b87d" opacity="0.45" />
          {/* Batang melengkung */}
          <path
            d="M 468 352 C 464 294 452 224 424 156 L 438 153 C 468 220 482 292 486 352 Z"
            fill="url(#trunk-grad)"
          />
          {/* Segmen batang minimalis */}
          <g stroke="#9b6e49" strokeWidth="1.8" strokeLinecap="round" opacity="0.45" fill="none">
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
              fill="#55a67e"
            />
            <path
              d="M 430 155 C 462 108 518 96 562 116 C 520 116 472 132 434 158 Z"
              fill="#55a67e"
            />
            {/* Daun tengah kiri & kanan */}
            <path
              d="M 430 155 C 378 140 322 158 286 198 C 328 176 382 164 428 162 Z"
              fill="#6ec095"
            />
            <path
              d="M 430 155 C 482 136 538 148 576 184 C 534 168 480 160 434 162 Z"
              fill="#6ec095"
            />
            {/* Daun atas & depan */}
            <path
              d="M 430 155 C 402 104 374 80 344 76 C 378 96 406 122 426 155 Z"
              fill="#87d4ab"
            />
            <path
              d="M 430 155 C 448 104 478 82 508 82 C 478 100 454 124 434 155 Z"
              fill="#87d4ab"
            />
            <path
              d="M 430 156 C 402 178 378 212 368 242 C 392 212 414 184 432 162 Z"
              fill="#78ca9f"
            />
            {/* Buah kelapa */}
            <circle cx="422" cy="166" r="7.5" fill="#8f613f" />
            <circle cx="436" cy="168" r="7.5" fill="#7d5334" />
            <circle cx="429" cy="174" r="7" fill="#a2714b" />
          </g>
        </g>

        {/* === LAYER 7: POHON KELAPA 2 (LEBIH PENDEK, CONDONG KANAN) === */}
        <g>
          <path
            d="M 526 356 C 534 306 552 256 582 206 L 594 211 C 566 260 550 308 542 356 Z"
            fill="url(#trunk-grad)"
          />
          <g stroke="#9b6e49" strokeWidth="1.6" strokeLinecap="round" opacity="0.42" fill="none">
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
              fill="#56a77f"
            />
            <path
              d="M 588 208 C 626 174 672 174 704 200 C 668 192 628 198 591 212 Z"
              fill="#56a77f"
            />
            <path
              d="M 588 208 C 546 206 506 226 486 258 C 516 236 554 222 588 214 Z"
              fill="#72c499"
            />
            <path
              d="M 588 208 C 632 202 674 220 698 252 C 666 232 626 220 590 214 Z"
              fill="#72c499"
            />
            <path
              d="M 588 208 C 578 166 594 142 618 134 C 602 156 594 180 590 208 Z"
              fill="#8ed8b1"
            />
            {/* Buah kelapa */}
            <circle cx="582" cy="217" r="6" fill="#8f613f" />
            <circle cx="593" cy="218" r="6" fill="#a2714b" />
          </g>
        </g>

        {/* === LAYER 8: SEMAK DEPAN, BEBATUAN & BUNGA TROPIS === */}
        <g>
          {/* Semak depan kiri */}
          <circle cx="386" cy="356" r="18" fill="#77c79c" />
          <circle cx="408" cy="358" r="22" fill="#8ed8b0" />
          <circle cx="432" cy="362" r="15" fill="#65b78c" />

          {/* Semak depan kanan */}
          <circle cx="556" cy="360" r="20" fill="#8ed8b0" />
          <circle cx="582" cy="362" r="16" fill="#65b78c" />

          {/* Daun pakis/tropis kecil */}
          <path d="M 498 364 Q 488 338 474 334 Q 492 348 500 366 Z" fill="#529f79" />
          <path d="M 504 364 Q 512 336 528 332 Q 510 348 504 366 Z" fill="#69ba90" />

          {/* Bebatuan pastel bulat */}
          <path
            d="M 334 374 C 334 358 348 348 366 350 C 382 352 392 362 392 374 Z"
            fill="#9fb6c2"
          />
          <path
            d="M 340 374 C 340 362 350 354 364 355 C 374 356 382 364 382 374 Z"
            fill="#bdd0da"
          />
          <path
            d="M 380 376 C 380 367 390 362 400 364 C 410 365 416 370 416 376 Z"
            fill="#8ca5b2"
          />
          <path
            d="M 604 374 C 604 364 614 358 626 360 C 638 362 644 368 644 374 Z"
            fill="#a7bcc7"
          />

          {/* Bunga tropis mungil (aksen playful) */}
          <circle cx="406" cy="348" r="3.6" fill="#ff9f7a" />
          <circle cx="406" cy="348" r="1.4" fill="#fff6d6" />
          <circle cx="564" cy="350" r="3.4" fill="#ffe08a" />
          <circle cx="564" cy="350" r="1.3" fill="#ff9f7a" />
          <circle cx="424" cy="358" r="2.8" fill="#ffe08a" />
        </g>
      </svg>
    </div>
  );
}

export default function Beach() {
  return (
    <div className="decor" aria-hidden="true">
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

      {/* Riak cahaya permukaan laut tenang di sisi kiri */}
      <svg
        className="surface-shimmer-lines"
        viewBox="0 0 600 120"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" stroke="rgba(255,255,255,0.42)" strokeLinecap="round">
          <path className="island-wave" d="M 36 42 Q 86 36 136 42" strokeWidth="2.4" />
          <path className="island-wave island-wave-2" d="M 210 68 Q 272 61 334 68" strokeWidth="2.2" />
          <path className="island-wave island-wave-3" d="M 96 92 Q 148 86 200 92" strokeWidth="2" />
          <path className="island-wave" d="M 380 48 Q 430 42 480 48" strokeWidth="1.8" />
        </g>
      </svg>

      {/* Kelompok ikan kecil berenang tenang di perairan dangkal Hero */}
      <div
        className="drift"
        style={{ "--y": "76%", "--dur": "50s", "--delay": "-12s", "--o": 0.8 }}
      >
        <div className="bob" style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <Fish width={38} color="#ffd166" accent="#ff9f7a" />
          <Fish width={26} color="#5cf2d6" accent="#8fd6e0" style={{ marginTop: "11px" }} />
          <Fish width={32} color="#ff9f7a" accent="#ffd166" style={{ marginTop: "-6px" }} />
        </div>
      </div>

      <div
        className="drift-rev decor-more"
        style={{ "--y": "86%", "--dur": "60s", "--delay": "-28s", "--o": 0.72 }}
      >
        <div className="bob" style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Fish width={30} color="#8fd6e0" accent="#5cf2d6" />
          <Fish width={22} color="#ffe08a" accent="#ff9f7a" style={{ marginTop: "9px" }} />
        </div>
      </div>

      <TropicalIsland />
    </div>
  );
}
