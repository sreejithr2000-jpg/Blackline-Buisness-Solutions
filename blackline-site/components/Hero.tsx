export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid seg">
          <div>
            <span className="tag">
              <span className="dot" />
              Operations across the Middle East · Technology &amp; Supplies
            </span>
            <h1>
              Hold the
              <br />
              <span>line.</span>
            </h1>
            <div className="signal" aria-hidden="true" />
            <p className="lede">
              Blackline runs three specialisms to a single operating standard —
              defending enterprise systems and supplying the frontline that
              builds and powers the region.
            </p>
            <div className="hero-cta">
              <a className="btn" href="#enquiry">
                Open an enquiry <span className="arw">→</span>
              </a>
              <a className="btn line" href="#services">
                View services
              </a>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="hero-card glass c1">
              <div className="hic">
                <svg viewBox="0 0 24 24">
                  <path d="M12 3l7 2.5v5.2c0 4.3-3 7.2-7 8.8-4-1.6-7-4.5-7-8.8V5.5L12 3z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <div className="hlabel">Cybersecurity</div>
              <div className="hsub">Secure the digital</div>
            </div>
            <div className="hero-card glass c2">
              <div className="hic">
                <svg viewBox="0 0 24 24">
                  <path d="M3 18h18" />
                  <path d="M5 18v-2a7 7 0 0114 0v2" />
                  <path d="M10 8V5h4v3" />
                </svg>
              </div>
              <div className="hlabel">Construction</div>
              <div className="hsub">Build the physical</div>
            </div>
            <div className="hero-card glass c3">
              <div className="hic">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="3.2" />
                  <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.5 5.5l2 2M16.5 16.5l2 2M18.5 5.5l-2 2M7.5 16.5l-2 2" />
                </svg>
              </div>
              <div className="hlabel">Industrial</div>
              <div className="hsub">Power the operation</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
