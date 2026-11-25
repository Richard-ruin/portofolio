import { useEffect, useState } from "react";

const ZONE_LIMITS_M = [160, 400, 640, 860];

/** Indikator kedalaman: 0 m di atas, 1000 m di dasar halaman. */
export default function DepthMeter({ t, startDepth = 0 }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const max = root.scrollHeight - window.innerHeight;
      const next = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      setProgress(next);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const depth = Math.round(startDepth + progress * (1000 - startDepth));
  const zoneIndex = ZONE_LIMITS_M.findIndex((limit) => depth < limit);
  const zones = t.depth.zones;
  const zone = zones[zoneIndex === -1 ? zones.length - 1 : zoneIndex];

  return (
    <aside className="depth-meter" aria-live="off">
      <div className="flex items-center justify-between gap-2">
        <span className="label-mono">{t.depth.label}</span>
        <span className="size-1.5 rounded-full bg-glow" />
      </div>

      <p className="depth-readout mt-1.5">
        {depth}
        <span className="font-mono text-[0.6875rem] font-normal opacity-55">{t.depth.unit}</span>
      </p>

      <p className="mt-1 truncate font-mono text-[0.625rem] uppercase tracking-[0.12em] text-mist/55">
        {zone}
      </p>

      <div className="depth-track">
        <span className="depth-fill" style={{ transform: `scaleX(${depth / 1000})` }} />
      </div>
    </aside>
  );
}
