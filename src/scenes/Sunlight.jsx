import { Fish, Turtle, Ray } from "./shapes";

const WATER_MOTES = [
  { x: "9%", y: "18%", size: 2.5, dur: 15, delay: -2 },
  { x: "23%", y: "42%", size: 2, dur: 18, delay: -7 },
  { x: "38%", y: "22%", size: 2.5, dur: 16, delay: -4 },
  { x: "54%", y: "64%", size: 2, dur: 19, delay: -10 },
  { x: "69%", y: "31%", size: 3, dur: 17, delay: -5 },
  { x: "83%", y: "48%", size: 2.5, dur: 14, delay: -1 },
  { x: "91%", y: "20%", size: 2, dur: 20, delay: -8 },
  { x: "16%", y: "74%", size: 2.5, dur: 18, delay: -6 },
  { x: "76%", y: "78%", size: 2, dur: 16, delay: -3 },
];

function UnderwaterReef({ isNight = false }) {
  const r = isNight
    ? {
        back0: "#143757",
        back1: "#0f2c48",
        front0: "#123250",
        front1: "#0d2842",
        kelp1: "#29696b",
        kelp2: "#368080",
        kelp3: "#20555c",
        coral: "#b8746c",
        brain: "#346e7c",
        brainLine: "#5f9fac",
        fan: "#3c7491",
        fanLine: "#6fa6c2",
        rock: "#133554",
      }
    : {
        back0: "#327ea3",
        back1: "#26688a",
        front0: "#2d7497",
        front1: "#235f7f",
        kelp1: "#4ea89d",
        kelp2: "#67bfb1",
        kelp3: "#3d8f8b",
        coral: "#e89f88",
        brain: "#6ab7ba",
        brainLine: "#9bdad8",
        fan: "#76b9d0",
        fanLine: "#a9dce8",
        rock: "#2b6e8f",
      };

  return (
    <svg
      className="underwater-reef"
      viewBox="0 0 1440 210"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="reef-floor-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={r.back0} stopOpacity="0.48" />
          <stop offset="100%" stopColor={r.back1} stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="reef-floor-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={r.front0} stopOpacity="0.72" />
          <stop offset="100%" stopColor={r.front1} stopOpacity="0.96" />
        </linearGradient>
      </defs>

      {/* Kontur dasar laut belakang */}
      <path
        d="M0 162 C 210 132 420 174 680 156 C 940 138 1180 168 1440 144 L 1440 210 L 0 210 Z"
        fill="url(#reef-floor-back)"
      />

      {/* Tanaman laut (seagrass / kelp) sisi kiri */}
      <g className="kelp-sway" style={{ transformOrigin: "88px 190px" }}>
        <path
          d="M 88 192 C 74 148 98 112 80 74 C 102 108 88 148 98 192 Z"
          fill={r.kelp1}
          opacity="0.78"
        />
        <path
          d="M 106 194 C 118 156 102 124 120 92 C 114 130 124 162 114 194 Z"
          fill={r.kelp2}
          opacity="0.72"
        />
        <path
          d="M 68 194 C 52 162 66 134 52 106 C 72 134 64 164 76 194 Z"
          fill={r.kelp3}
          opacity="0.72"
        />
      </g>

      {/* Terumbu karang pastel sisi kiri */}
      <g opacity="0.82">
        {/* Karang cabang pastel coral */}
        <path
          d="M 156 192 L 156 144 M 156 168 C 142 158 138 146 140 134 M 156 160 C 170 150 176 140 174 128 M 156 148 C 148 136 148 128 154 120"
          fill="none"
          stroke={r.coral}
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Karang bulat lembut */}
        <path
          d="M 190 192 C 190 168 214 156 236 162 C 254 167 262 180 262 192 Z"
          fill={r.brain}
        />
        <path
          d="M 204 176 Q 224 168 244 178 M 200 185 Q 224 178 250 186"
          fill="none"
          stroke={r.brainLine}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.55"
        />
      </g>

      {/* Tanaman laut kecil area tengah */}
      <g className="kelp-sway kelp-sway-alt" style={{ transformOrigin: "540px 195px" }}>
        <path
          d="M 540 196 C 532 168 548 144 536 120 C 552 144 542 170 548 196 Z"
          fill={r.kelp1}
          opacity="0.52"
        />
        <path
          d="M 556 196 C 564 174 554 154 566 136 C 562 158 568 176 562 196 Z"
          fill={r.kelp2}
          opacity="0.48"
        />
      </g>

      {/* Terumbu karang & tanaman laut sisi kanan */}
      <g className="kelp-sway kelp-sway-alt" style={{ transformOrigin: "1325px 192px" }}>
        <path
          d="M 1324 194 C 1310 148 1336 108 1316 68 C 1338 106 1326 148 1334 194 Z"
          fill={r.kelp1}
          opacity="0.8"
        />
        <path
          d="M 1344 194 C 1358 154 1340 120 1358 86 C 1352 126 1362 158 1352 194 Z"
          fill={r.kelp2}
          opacity="0.72"
        />
        <path
          d="M 1368 194 C 1380 164 1368 138 1382 114 C 1378 144 1386 168 1376 194 Z"
          fill={r.kelp3}
          opacity="0.7"
        />
      </g>

      <g opacity="0.82">
        {/* Karang cabang kanan */}
        <path
          d="M 1246 192 L 1246 140 M 1246 166 C 1230 156 1226 144 1228 130 M 1246 156 C 1262 146 1268 134 1266 122"
          fill="none"
          stroke={r.coral}
          strokeWidth="8"
          strokeLinecap="round"
        />
        {/* Karang kipas pastel */}
        <path
          d="M 1184 192 C 1170 166 1178 142 1200 138 C 1218 135 1232 156 1220 192 Z"
          fill={r.fan}
          opacity="0.72"
        />
        <path
          d="M 1202 192 L 1200 144 M 1202 174 L 1184 156 M 1202 172 L 1216 156"
          fill="none"
          stroke={r.fanLine}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>

      {/* Kontur dasar laut depan + bebatuan halus */}
      <path
        d="M0 184 C 240 166 490 196 760 182 C 1020 168 1240 192 1440 176 L 1440 210 L 0 210 Z"
        fill="url(#reef-floor-front)"
      />
      <ellipse cx="128" cy="192" rx="34" ry="12" fill={r.rock} opacity="0.75" />
      <ellipse cx="1290" cy="190" rx="42" ry="13" fill={r.rock} opacity="0.75" />
      <ellipse cx="780" cy="194" rx="28" ry="9" fill={r.rock} opacity="0.55" />
    </svg>
  );
}

/** Zona cahaya (bawah laut): sinar matahari/bulan menembus permukaan, partikel halus, ikan, penyu, pari, dan terumbu karang. */
export default function Sunlight({ isNight = false }) {
  return (
    <div className="decor" aria-hidden="true">
      {/* Berkas cahaya matahari yang menembus dari permukaan laut menuju dasar */}
      <div
        className="beam"
        style={{ "--x": "82%", "--w": "160px", "--r": "16deg", "--o": 0.44 }}
      />
      <div
        className="beam decor-more"
        style={{
          "--x": "66%",
          "--w": "115px",
          "--r": "22deg",
          "--o": 0.34,
          "--dur": "22s",
          "--delay": "-6s",
        }}
      />
      <div
        className="beam decor-more"
        style={{
          "--x": "48%",
          "--w": "95px",
          "--r": "28deg",
          "--o": 0.24,
          "--dur": "26s",
          "--delay": "-12s",
        }}
      />

      {/* Partikel air kecil yang melayang halus di bawah laut */}
      {WATER_MOTES.map((m, i) => (
        <span
          key={i}
          className="water-mote"
          style={{
            left: m.x,
            top: m.y,
            "--size": `${m.size}px`,
            "--dur": `${m.dur}s`,
            "--delay": `${m.delay}s`,
          }}
        />
      ))}

      {/* Penyu berenang tenang */}
      <div
        className="drift-rev"
        style={{ "--y": "12%", "--dur": "86s", "--delay": "-24s", "--o": 0.62 }}
      >
        <div className="bob" style={{ "--bob-dur": "10s" }}>
          <Turtle width={160} />
        </div>
      </div>

      {/* Kelompok ikan kecil di lapisan atas bawah laut */}
      <div
        className="drift"
        style={{ "--y": "28%", "--dur": "54s", "--delay": "-18s", "--o": 0.72 }}
      >
        <div
          className="bob"
          style={{ display: "flex", alignItems: "center", gap: "11px" }}
        >
          <Fish width={34} color="#ffd166" accent="#ff9f7a" />
          <Fish
            width={24}
            color="#5cf2d6"
            accent="#8fd6e0"
            style={{ marginTop: "10px" }}
          />
          <Fish
            width={28}
            color="#e4f6fa"
            accent="#8fd6e0"
            style={{ marginTop: "-6px" }}
          />
        </div>
      </div>

      {/* Kelompok ikan kecil di area tengah */}
      <div
        className="drift-rev decor-more"
        style={{ "--y": "54%", "--dur": "64s", "--delay": "-34s", "--o": 0.64 }}
      >
        <div
          className="bob bob-slow"
          style={{ display: "flex", alignItems: "center", gap: "13px" }}
        >
          <Fish width={30} color="#ff9f7a" accent="#ffd166" />
          <Fish
            width={22}
            color="#c9e8ef"
            accent="#e4f6fa"
            style={{ marginTop: "9px" }}
          />
        </div>
      </div>

      {/* Pari meluncur */}
      <div
        className="drift"
        style={{ "--y": "68%", "--dur": "72s", "--delay": "-40s", "--o": 0.5 }}
      >
        <div className="bob bob-slow">
          <Ray width={170} />
        </div>
      </div>

      {/* Kawanan ikan kecil di dekat terumbu karang */}
      <div
        className="drift-rev"
        style={{ "--y": "80%", "--dur": "58s", "--delay": "-12s", "--o": 0.62 }}
      >
        <div
          className="bob"
          style={{ display: "flex", alignItems: "center", gap: "12px" }}
        >
          <Fish width={36} color="#e4f6fa" accent="#c9e8ef" />
          <Fish
            width={26}
            color="#c9e8ef"
            accent="#e4f6fa"
            style={{ marginTop: "11px" }}
          />
          <Fish width={30} color="#5cf2d6" accent="#8fd6e0" />
          <Fish
            width={22}
            color="#c9e8ef"
            accent="#e4f6fa"
            style={{ marginTop: "-7px" }}
          />
        </div>
      </div>

      {/* Dasar laut, tanaman laut, dan terumbu karang pastel */}
      <UnderwaterReef isNight={isNight} />
    </div>
  );
}
