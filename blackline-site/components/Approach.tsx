import { values } from "@/lib/content";

export default function Approach() {
  return (
    <section className="band" id="why">
      <div className="wrap">
        <div className="seg">
          <div className="sec-head">
            <span className="tag">
              <span className="dot" />
              The approach
            </span>
            <h2>Diversified. Never diluted.</h2>
            <p>
              Every service answers to the same four commitments. That is what
              makes range a strength instead of a risk.
            </p>
          </div>

          <div className="vrow">
            {values.map((v) => (
              <div className="vcard glass" key={v.title}>
                <h4>{v.title}</h4>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
