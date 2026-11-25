import { Whale, Particles } from "./shapes";

/** Dasar laut: siluet besar yang bergerak sangat pelan dan partikel halus. */
export default function Seafloor() {
  return (
    <div className="decor" aria-hidden="true">
      <div className="leviathan" style={{ "--y": "8%", "--dur": "150s" }}>
        <Whale width={700} />
      </div>

      <Particles
        items={[
          { x: "8%", y: "24%", size: 2, dur: 20, delay: 0 },
          { x: "26%", y: "70%", size: 3, dur: 17, delay: 4 },
          { x: "48%", y: "38%", size: 2, dur: 22, delay: 8 },
          { x: "70%", y: "64%", size: 3, dur: 19, delay: 2 },
          { x: "88%", y: "30%", size: 2, dur: 24, delay: 6 },
          { x: "60%", y: "86%", size: 2, dur: 21, delay: 10 },
        ]}
      />
    </div>
  );
}
