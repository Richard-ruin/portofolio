import { Fish, Turtle, Ray, Bubbles } from "./shapes";

/** Zona cahaya: sinar matahari, penyu, pari, kawanan ikan perak. */
export default function Sunlight() {
  return (
    <div className="decor" aria-hidden="true">
      <div
        className="beam"
        style={{ "--x": "8%", "--w": "120px", "--r": "14deg", "--o": 0.4 }}
      />
      <div
        className="beam decor-more"
        style={{
          "--x": "52%",
          "--w": "90px",
          "--r": "-10deg",
          "--o": 0.3,
          "--dur": "22s",
          "--delay": "-6s",
        }}
      />
      <div
        className="beam decor-more"
        style={{
          "--x": "80%",
          "--w": "160px",
          "--r": "8deg",
          "--o": 0.25,
          "--dur": "26s",
          "--delay": "-12s",
        }}
      />

      <div
        className="drift-rev"
        style={{ "--y": "9%", "--dur": "86s", "--delay": "-24s", "--o": 0.62 }}
      >
        <div className="bob" style={{ "--bob-dur": "10s" }}>
          <Turtle width={165} />
        </div>
      </div>

      <div
        className="drift"
        style={{ "--y": "76%", "--dur": "72s", "--delay": "-40s", "--o": 0.5 }}
      >
        <div className="bob bob-slow">
          <Ray width={175} />
        </div>
      </div>

      <div
        className="drift-rev"
        style={{ "--y": "92%", "--dur": "58s", "--delay": "-12s", "--o": 0.55 }}
      >
        <div
          className="bob"
          style={{ display: "flex", alignItems: "center", gap: "12px" }}
        >
          <Fish width={40} color="#e4f6fa" accent="#c9e8ef" />
          <Fish
            width={30}
            color="#c9e8ef"
            accent="#e4f6fa"
            style={{ marginTop: "12px" }}
          />
          <Fish width={34} color="#e4f6fa" accent="#8fd6e0" />
          <Fish
            width={26}
            color="#c9e8ef"
            accent="#e4f6fa"
            style={{ marginTop: "-8px" }}
          />
        </div>
      </div>

      <Bubbles
        items={[
          { x: "12%", size: 6, dur: 20, delay: 2 },
          { x: "88%", size: 5, dur: 26, delay: 9 },
        ]}
      />
    </div>
  );
}
