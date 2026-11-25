import { Fish, Gull, Bubbles } from "./shapes";

const WAVE =
  "M0 20 C 120 4 240 36 360 20 S 600 4 720 20 S 960 36 1080 20 S 1320 4 1440 20 S 1680 36 1800 20 S 2040 4 2160 20 S 2400 36 2520 20 S 2760 4 2880 20";

function Wave({ stroke, strokeWidth = 3, opacity = 1 }) {
  return (
    <svg viewBox="0 0 2880 40" aria-hidden="true" focusable="false">
      <path
        d={WAVE}
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        opacity={opacity}
      />
    </svg>
  );
}

export default function Beach() {
  return (
    <div className="decor" aria-hidden="true">
      <div className="sun-haze" />
      <div className="sun" />

      <div
        className="drift"
        style={{ "--y": "7%", "--dur": "58s", "--delay": "-14s", "--o": 0.7 }}
      >
        <div className="bob" style={{ "--bob-dur": "9s" }}>
          <Gull width={48} />
        </div>
      </div>
      <div
        className="drift decor-more"
        style={{ "--y": "15%", "--dur": "74s", "--delay": "-38s", "--o": 0.5 }}
      >
        <div className="bob" style={{ "--bob-dur": "11s" }}>
          <Gull width={32} />
        </div>
      </div>

      <div
        className="drift"
        style={{ "--y": "72%", "--dur": "44s", "--delay": "-9s", "--o": 0.95 }}
      >
        <div
          className="bob"
          style={{ display: "flex", alignItems: "center", gap: "10px" }}
        >
          <Fish width={58} color="#ffd166" accent="#ff9f7a" />
          <Fish
            width={40}
            color="#5cf2d6"
            accent="#8fd6e0"
            style={{ marginTop: "16px" }}
          />
          <Fish width={48} color="#ff9f7a" accent="#ffd166" />
        </div>
      </div>

      <div
        className="drift decor-more"
        style={{ "--y": "78%", "--dur": "62s", "--delay": "-30s", "--o": 0.8 }}
      >
        <div className="bob" style={{ display: "flex", gap: "14px" }}>
          <Fish width={34} color="#8fd6e0" accent="#5cf2d6" />
          <Fish
            width={26}
            color="#ffd166"
            accent="#ff9f7a"
            style={{ marginTop: "10px" }}
          />
        </div>
      </div>

      <Bubbles
        items={[
          { x: "18%", size: 7, dur: 18, delay: 0 },
          { x: "72%", size: 6, dur: 20, delay: 8 },
        ]}
      />

      <div className="waves">
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(143,214,224,0) 0%, rgba(143,214,224,0.5) 42%, rgba(79,169,197,0.85) 100%)",
          }}
        />
        <div className="wave-track wave-track-3">
          <Wave stroke="rgba(228,246,250,0.55)" strokeWidth={2} />
        </div>
        <div className="wave-track wave-track-2">
          <Wave stroke="rgba(217,247,247,0.75)" strokeWidth={3} />
        </div>
        <div className="wave-track">
          <Wave stroke="rgba(255,255,255,0.85)" strokeWidth={4} />
        </div>
      </div>

      <svg
        className="sand"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="sand-foam" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 74 C 200 24 380 96 620 70 C 860 46 1030 98 1240 66 C 1330 52 1400 56 1440 64 L1440 220 L0 220 Z"
          fill="#f2ddb4"
        />
        <path
          d="M0 74 C 200 24 380 96 620 70 C 860 46 1030 98 1240 66 C 1330 52 1400 56 1440 64 L1440 156 C 1330 146 1250 152 1160 158 C 980 172 800 142 620 156 C 440 170 220 140 0 168 Z"
          fill="url(#sand-foam)"
          opacity="0.6"
        />
        <path
          d="M0 74 C 200 24 380 96 620 70 C 860 46 1030 98 1240 66 C 1330 52 1400 56 1440 64"
          fill="none"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="3"
        />
      </svg>
    </div>
  );
}
