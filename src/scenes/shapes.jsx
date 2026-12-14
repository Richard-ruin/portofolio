import { useId } from "react";

/**
 * Bentuk dekorasi laut. Semua SVG digambar di sini dengan palet situs
 * supaya gaya seragam, ringan, dan tidak butuh aset eksternal.
 * Dirender sebagai dekorasi: aria-hidden, pointer-events none dari .decor.
 */

export function Fish({
  width = 72,
  color = "#ffd166",
  accent = "#ff8f6b",
  className = "",
  style,
}) {
  const height = Math.round((width * 64) / 120);
  return (
    <svg
      viewBox="0 0 120 64"
      width={width}
      height={height}
      className={className}
      style={style}
      aria-hidden="true"
      focusable="false"
    >
      <g className="tail">
        <path d="M38 32 L10 12 L16 32 L10 52 Z" fill={color} opacity="0.9" />
      </g>
      <ellipse cx="68" cy="32" rx="32" ry="17" fill={color} />
      <path d="M58 17 L70 3 L82 18 Z" fill={accent} opacity="0.85" />
      <path d="M58 47 L70 58 L80 46 Z" fill={accent} opacity="0.55" />
      <circle cx="88" cy="27" r="3.2" fill="#052238" />
      <circle cx="89" cy="26" r="1.1" fill="#e4f6fa" />
      <path
        d="M74 34 q9 3 14 -1"
        stroke={accent}
        strokeWidth="2"
        fill="none"
        opacity="0.45"
      />
    </svg>
  );
}

export function Gull({ width = 44, color = "#0a3a52" }) {
  return (
    <svg
      viewBox="0 0 64 26"
      width={width}
      height={Math.round((width * 26) / 64)}
      aria-hidden="true"
      focusable="false"
    >
      <g
        fill="none"
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.75"
      >
        <path className="wing-left" d="M32 20 Q 20 6 4 10" />
        <path className="wing-right" d="M32 20 Q 44 6 60 10" />
      </g>
    </svg>
  );
}

export function Turtle({ width = 170 }) {
  return (
    <svg
      viewBox="0 0 200 140"
      width={width}
      height={Math.round((width * 140) / 200)}
      aria-hidden="true"
      focusable="false"
    >
      <g className="turtle-flipper" style={{ transformOrigin: "62px 58px" }}>
        <path d="M62 58 C40 44 20 40 10 50 C24 62 40 72 60 76 Z" fill="#3d9c92" />
      </g>
      <g
        className="turtle-flipper turtle-flipper-back"
        style={{ transformOrigin: "62px 100px" }}
      >
        <path d="M62 98 C42 106 26 118 24 130 C44 128 58 118 68 108 Z" fill="#3d9c92" />
      </g>
      <g className="turtle-flipper" style={{ transformOrigin: "146px 58px" }}>
        <path d="M146 60 C168 46 184 42 192 50 C182 62 168 72 150 78 Z" fill="#3d9c92" />
      </g>
      <g
        className="turtle-flipper turtle-flipper-back"
        style={{ transformOrigin: "146px 100px" }}
      >
        <path d="M146 98 C166 106 180 118 184 130 C164 128 152 118 140 108 Z" fill="#3d9c92" />
      </g>
      <path
        d="M54 40 C80 12 144 12 164 44 C186 74 170 108 128 118 C86 126 44 112 36 84 C30 64 38 50 54 40 Z"
        fill="#2f7d74"
      />
      <path
        d="M68 44 C90 24 136 24 154 48 C170 72 156 98 122 106 C90 112 60 100 54 80 C50 64 56 54 68 44 Z"
        fill="#3f9a8e"
      />
      <g stroke="#256a62" strokeWidth="2" fill="none" opacity="0.55">
        <path d="M86 46 l18 16 l-6 20 l-18 4 l-12 -18 z" />
        <path d="M104 62 l20 -8 l16 14 l-8 18 l-20 2" />
        <path d="M98 82 l12 16 l-16 6" />
      </g>
      <ellipse cx="176" cy="74" rx="15" ry="12" fill="#3f9a8e" />
      <circle cx="182" cy="70" r="2.6" fill="#052238" />
      <path
        d="M34 78 C26 88 28 96 36 100"
        stroke="#2f7d74"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Ray({ width = 180 }) {
  return (
    <svg
      viewBox="0 0 240 150"
      width={width}
      height={Math.round((width * 150) / 240)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="ray-wing"
        d="M120 30 C150 42 206 66 224 92 C232 102 220 108 204 104 C180 98 148 104 120 112 C92 104 60 98 36 104 C20 108 8 102 16 92 C34 66 90 42 120 30 Z"
        fill="#2f7d74"
        opacity="0.9"
      />
      <path
        d="M118 108 C122 126 116 138 104 148"
        stroke="#2f7d74"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
      <circle cx="108" cy="46" r="3" fill="#052238" />
      <circle cx="132" cy="46" r="3" fill="#052238" />
      <path d="M102 42 q9 -10 18 0" stroke="#7fd1c6" strokeWidth="2" fill="none" />
    </svg>
  );
}

export function Jellyfish({ width = 120, hue = "#9fe8f2" }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg
      viewBox="0 0 160 220"
      width={width}
      height={Math.round((width * 220) / 160)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`bell-${uid}`} cx="50%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#e4f6fa" stopOpacity="0.9" />
          <stop offset="55%" stopColor={hue} stopOpacity="0.55" />
          <stop offset="100%" stopColor={hue} stopOpacity="0.1" />
        </radialGradient>
      </defs>
      <g
        className="jelly-tentacles"
        stroke={hue}
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      >
        <path d="M60 104 C52 140 72 158 58 202" />
        <path d="M78 110 C86 146 70 164 82 210" />
        <path d="M96 104 C104 142 92 156 100 196" />
        <path d="M42 100 C34 132 48 144 40 176" />
      </g>
      <path
        d="M18 92 C18 42 56 16 80 16 C104 16 142 42 142 92 C124 104 100 110 80 110 C60 110 36 104 18 92 Z"
        fill={`url(#bell-${uid})`}
        stroke={hue}
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />
      <path
        d="M40 74 C36 56 52 38 66 34"
        stroke="#e4f6fa"
        strokeOpacity="0.5"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M18 92 C40 100 60 104 80 104 C100 104 122 100 142 92"
        stroke="#e4f6fa"
        strokeOpacity="0.3"
        strokeWidth="1.5"
        fill="none"
      />
    </svg>
  );
}

/** Ikan lentera kecil dengan titik cahaya. */
export function LanternFish({ width = 54 }) {
  return (
    <svg
      viewBox="0 0 120 64"
      width={width}
      height={Math.round((width * 64) / 120)}
      aria-hidden="true"
      focusable="false"
      style={{ filter: "drop-shadow(0 0 6px rgba(92,242,214,0.55))" }}
    >
      <g className="tail">
        <path d="M36 32 L10 14 L16 32 L10 50 Z" fill="#1d5b78" />
      </g>
      <ellipse cx="68" cy="32" rx="30" ry="15" fill="#123f5f" />
      <path d="M58 18 L68 6 L78 19 Z" fill="#1d5b78" />
      <circle cx="87" cy="27" r="3" fill="#e4f6fa" opacity="0.9" />
      <g className="lure">
        <circle cx="52" cy="42" r="3" fill="#5cf2d6" />
        <circle cx="64" cy="45" r="2" fill="#5cf2d6" opacity="0.8" />
        <circle cx="76" cy="43" r="2.4" fill="#5cf2d6" opacity="0.9" />
      </g>
    </svg>
  );
}

export function Anglerfish({ width = 300 }) {
  return (
    <svg
      viewBox="0 0 320 220"
      width={width}
      height={Math.round((width * 220) / 320)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M150 66 C146 30 176 8 202 24"
        stroke="#5cf2d6"
        strokeOpacity="0.45"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
      <circle className="angler-lure" cx="204" cy="26" r="18" fill="#5cf2d6" opacity="0.12" />
      <circle className="angler-lure" cx="204" cy="26" r="9" fill="#5cf2d6" />
      <path
        d="M52 142 C50 100 100 66 168 66 C234 66 284 94 294 128 C300 152 276 176 236 188 C176 206 104 198 72 174 C56 162 50 150 52 142 Z"
        fill="#0b2b47"
        stroke="#2f7f92"
        strokeOpacity="0.4"
        strokeWidth="2"
      />
      <path
        d="M52 142 C30 124 12 128 6 138 C24 148 36 158 50 166 Z"
        fill="#0d3454"
      />
      <path d="M148 66 L160 34 L180 68 Z" fill="#0d3454" />
      <path
        d="M214 142 C246 138 274 134 294 128 C298 152 276 172 244 180 Z"
        fill="#061a2e"
        stroke="#2f7f92"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <g fill="#bfeef1" opacity="0.8">
        <path d="M226 141 l6 12 l6 -13 z" />
        <path d="M242 138 l5 12 l6 -13 z" />
        <path d="M258 135 l5 11 l6 -12 z" />
        <path d="M232 158 l5 -11 l6 12 z" />
        <path d="M248 155 l5 -11 l6 12 z" />
      </g>
      <circle cx="196" cy="112" r="6" fill="#5cf2d6" opacity="0.8" />
      <circle cx="196" cy="112" r="2.2" fill="#e4f6fa" />
      <path
        d="M120 76 C116 60 106 52 96 52 C100 64 108 74 118 82 Z"
        fill="#0d3454"
      />
    </svg>
  );
}

export function Whale({ width = 700 }) {
  return (
    <svg
      viewBox="0 0 900 300"
      width={width}
      height={Math.round((width * 300) / 900)}
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M60 170 C120 96 250 82 372 104 C452 60 548 66 588 118 C620 106 676 120 690 152 C724 160 776 142 812 112 C820 178 776 216 700 226 C652 268 552 286 452 266 C332 244 196 246 118 236 C64 230 34 206 60 170 Z"
        fill="#0b2338"
      />
      <path
        d="M330 190 C380 206 460 208 512 186"
        stroke="#8fd6e0"
        strokeOpacity="0.22"
        strokeWidth="3"
        fill="none"
      />
    </svg>
  );
}

export function Bubbles({ items = [] }) {
  return items.map((b, i) => (
    <span
      key={i}
      className="bubble"
      style={{
        "--x": b.x,
        "--size": `${b.size}px`,
        "--dur": `${b.dur}s`,
        "--delay": `${b.delay}s`,
        left: b.x,
      }}
    />
  ));
}

export function Particles({ items = [] }) {
  return items.map((p, i) => (
    <span
      key={i}
      className="particle"
      style={{
        "--size": `${p.size}px`,
        "--dur": `${p.dur}s`,
        "--delay": `${p.delay}s`,
        left: p.x,
        top: p.y,
      }}
    />
  ));
}
