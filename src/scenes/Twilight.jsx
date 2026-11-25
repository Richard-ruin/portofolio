import { Jellyfish, LanternFish, Particles } from "./shapes";

/** Zona senja: ubur-ubur berdenyut dan ikan lentera. */
export default function Twilight() {
  return (
    <div className="decor" aria-hidden="true">
      <div
        className="jelly"
        style={{ left: "-24px", top: "12%", "--delay": "0s" }}
      >
        <Jellyfish width={130} hue="#9fe8f2" />
      </div>
      <div
        className="jelly decor-more"
        style={{ right: "4%", top: "48%", "--delay": "2.4s" }}
      >
        <Jellyfish width={90} hue="#ffb8a1" />
      </div>

      <div
        className="drift"
        style={{ "--y": "24%", "--dur": "52s", "--delay": "-16s", "--o": 0.85 }}
      >
        <div className="bob" style={{ display: "flex", gap: "26px" }}>
          <LanternFish width={52} />
          <LanternFish width={38} style={{ marginTop: "26px" }} />
        </div>
      </div>

      <div
        className="drift-rev decor-more"
        style={{ "--y": "84%", "--dur": "66s", "--delay": "-8s", "--o": 0.7 }}
      >
        <div className="bob bob-slow">
          <LanternFish width={44} />
        </div>
      </div>

      <Particles
        items={[
          { x: "8%", y: "62%", size: 3, dur: 13, delay: 1 },
          { x: "92%", y: "26%", size: 4, dur: 17, delay: 5 },
        ]}
      />
    </div>
  );
}
