import { Jellyfish, LanternFish, Particles } from "./shapes";

/** Dekorasi ringan untuk halaman detail proyek (zona senja). */
export default function DetailScene() {
  return (
    <div className="decor" aria-hidden="true">
      <div className="jelly" style={{ right: "-30px", top: "16%", "--delay": "1s" }}>
        <Jellyfish width={110} hue="#9fe8f2" />
      </div>
      <div
        className="drift-rev"
        style={{ "--y": "62%", "--dur": "70s", "--delay": "-20s", "--o": 0.55 }}
      >
        <div className="bob">
          <LanternFish width={46} />
        </div>
      </div>
      <Particles
        items={[
          { x: "4%", y: "68%", size: 2, dur: 18, delay: 2 },
          { x: "84%", y: "74%", size: 3, dur: 15, delay: 6 },
        ]}
      />
    </div>
  );
}
