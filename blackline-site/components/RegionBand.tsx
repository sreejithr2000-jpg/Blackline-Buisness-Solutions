export default function RegionBand() {
  return (
    <section className="gccband" aria-label="Serving the Middle East region">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/assets/region-skyline.jpg"
        alt="Middle East city skyline"
        loading="lazy"
      />
      <div className="wrap">
        <div className="gcc-card glass-dark seg">
          <span className="tag">
            <span className="dot" />
            On the ground
          </span>
          <h2>One accountable partner, across the Middle East.</h2>
        </div>
      </div>
    </section>
  );
}
