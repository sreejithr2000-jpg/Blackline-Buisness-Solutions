export default function RegionBand() {
  return (
    <section className="gccband" aria-label="Serving the Middle East region">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=2000&q=70"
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
