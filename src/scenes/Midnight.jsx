import { Anglerfish, Jellyfish, Particles } from "./shapes";

/** Zona gelap: anglerfish dengan umpan bercahaya dan titik bioluminescent. */
export default function Midnight() {
  return (
    <div className="decor" aria-hidden="true">
      <div className="angler">
        <Anglerfish width={330} />
      </div>

      <div
        className="jelly decor-more"
        style={{ right: "-18px", top: "8%", "--delay": "1.6s" }}
      >
        <Jellyfish width={80} hue="#7fb6d8" />
      </div>

      <Particles
        items={[
          { x: "14%", y: "18%", size: 4, dur: 12, delay: 0 },
          { x: "86%", y: "46%", size: 3, dur: 16, delay: 3 },
          { x: "62%", y: "12%", size: 2, dur: 14, delay: 6 },
          { x: "92%", y: "76%", size: 3, dur: 18, delay: 2 },
          { x: "6%", y: "52%", size: 2, dur: 15, delay: 7 },
        ]}
      />
    </div>
  );
}
