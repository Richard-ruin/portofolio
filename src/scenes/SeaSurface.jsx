/**
 * Batas permukaan laut kontinu antara Hero (atas air) dan Tentang Saya (bawah air).
 * Menampilkan garis air bergelombang natural, lapisan air transparan,
 * riak permukaan, pembiasan cahaya, serta berkas sinar matahari yang menembus ke bawah laut.
 */
export default function SeaSurface({ isNight = false }) {
  const c = isNight
    ? {
        back0: "#1c4a70",
        back1: "#143b5c",
        front0: "#20527a",
        front1: "#184468",
        front2: "#143b5c",
        caustic0: "#d6ecff",
        caustic1: "#9cc9ec",
        caustic2: "#143b5c",
        line: "rgba(210,235,255,0.62)",
        ripple: "rgba(182,218,248,0.34)",
      }
    : {
        back0: "#72cedd",
        back1: "#60b6cf",
        front0: "#7fd8e4",
        front1: "#69c2d8",
        front2: "#60b6cf",
        caustic0: "#fff9e2",
        caustic1: "#d9f7f7",
        caustic2: "#60b6cf",
        line: "rgba(255,252,238,0.86)",
        ripple: "rgba(228,246,250,0.48)",
      };

  return (
    <div className="sea-surface" aria-hidden="true">
      {/* Berkas cahaya dari kanan atas menembus permukaan air */}
      <div
        className="surface-ray"
        style={{ "--x": "82%", "--w": "160px", "--r": "16deg", "--o": isNight ? 0.3 : 0.42 }}
      />
      <div
        className="surface-ray decor-more"
        style={{ "--x": "66%", "--w": "115px", "--r": "22deg", "--o": isNight ? 0.22 : 0.3, "--delay": "-4s" }}
      />
      <div
        className="surface-ray decor-more"
        style={{ "--x": "48%", "--w": "95px", "--r": "28deg", "--o": isNight ? 0.16 : 0.22, "--delay": "-8s" }}
      />

      {/* Lapisan gelombang belakang (air transparan lebih dangkal) */}
      <div className="surface-track surface-track-back">
        <svg
          viewBox="0 0 2880 180"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="surface-back-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={c.back0} stopOpacity="0.58" />
              <stop offset="100%" stopColor={c.back1} stopOpacity="0.92" />
            </linearGradient>
          </defs>
          <path
            d="M0 64 C 180 42 360 84 540 62 C 720 40 900 82 1080 62 C 1260 42 1440 84 1620 62 C 1800 40 1980 82 2160 62 C 2340 42 2520 84 2700 62 C 2790 52 2840 58 2880 64 L 2880 180 L 0 180 Z"
            fill="url(#surface-back-fill)"
          />
        </svg>
      </div>

      {/* Lapisan gelombang utama permukaan laut + garis busa & pembiasan cahaya */}
      <div className="surface-track surface-track-front">
        <svg
          viewBox="0 0 2880 180"
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <linearGradient id="surface-front-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={c.front0} stopOpacity="0.72" />
              <stop offset="28%" stopColor={c.front1} stopOpacity="0.92" />
              <stop offset="100%" stopColor={c.front2} stopOpacity="1" />
            </linearGradient>

            <linearGradient id="surface-caustic" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={c.caustic0} stopOpacity={isNight ? "0.34" : "0.52"} />
              <stop offset="55%" stopColor={c.caustic1} stopOpacity="0.16" />
              <stop offset="100%" stopColor={c.caustic2} stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Badan air di bawah garis permukaan */}
          <path
            d="M0 78 C 160 56 320 98 480 76 C 640 54 800 96 960 76 C 1120 56 1280 98 1440 76 C 1600 54 1760 96 1920 76 C 2080 56 2240 98 2400 76 C 2560 54 2720 96 2880 78 L 2880 180 L 0 180 Z"
            fill="url(#surface-front-fill)"
          />

          {/* Pita pembiasan cahaya tepat di bawah garis permukaan */}
          <path
            className="surface-refraction"
            d="M0 78 C 160 56 320 98 480 76 C 640 54 800 96 960 76 C 1120 56 1280 98 1440 76 C 1600 54 1760 96 1920 76 C 2080 56 2240 98 2400 76 C 2560 54 2720 96 2880 78 L 2880 116 C 2720 130 2560 96 2400 114 C 2240 132 2080 98 1920 114 C 1760 130 1600 96 1440 114 C 1280 132 1120 98 960 114 C 800 130 640 96 480 114 C 320 132 160 98 0 116 Z"
            fill="url(#surface-caustic)"
          />

          {/* Garis permukaan berkilau */}
          <path
            d="M0 78 C 160 56 320 98 480 76 C 640 54 800 96 960 76 C 1120 56 1280 98 1440 76 C 1600 54 1760 96 1920 76 C 2080 56 2240 98 2400 76 C 2560 54 2720 96 2880 78"
            fill="none"
            stroke={c.line}
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Riak kecil transparan di bawah permukaan */}
          <path
            d="M 80 108 Q 160 100 240 108 M 520 116 Q 620 108 720 116 M 1040 106 Q 1140 98 1240 106 M 1560 114 Q 1660 106 1760 114 M 2060 108 Q 2160 100 2260 108 M 2520 116 Q 2620 108 2720 116"
            fill="none"
            stroke={c.ripple}
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
