import { services } from "@/lib/content";

export default function Services() {
  return (
    <section className="band alt" id="services">
      <div className="wrap">
        <div className="seg">
          <div className="sec-head">
            <span className="tag">
              <span className="dot" />
              What we do
            </span>
            <h2>Three specialisms, one standard.</h2>
            <p>
              Cybersecurity and enterprise IT, construction supply, and
              industrial supply — each run as its own discipline, held to the
              same standard of delivery.
            </p>
          </div>

          <div className="pillars">
            {services.map((s) => (
              <div className="panel glass" key={s.id}>
                <div className="panel-media">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt={s.alt} loading="lazy" />
                  <span className="mtag">{s.tag}</span>
                </div>
                <div className="panel-body">
                  <span className="id">{s.code}</span>
                  <h3>{s.title}</h3>
                  <span className="sub">{s.sub}</span>
                  <p>{s.blurb}</p>
                  <ul className="plist">
                    {s.caps.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                  <a className="pmore" href="#enquiry">
                    {s.enquireLabel} →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
