"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export default function SiteHeader() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={stuck ? "stuck" : ""}>
      <div className="wrap nav">
        <a className="brand" href="#" onClick={close}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/blackline-mark.png" alt="Blackline logomark" />
          <span className="bt">
            <b>Blackline</b>
            <small>Business Solutions</small>
          </span>
        </a>

        <nav className="navlinks">
          {nav.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
          <a className="btn" href="#enquiry">
            Enquire <span className="arw">→</span>
          </a>
        </nav>

        <button
          className="btn menu-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          Menu
        </button>
      </div>

      <div className={"mobile-menu" + (open ? " open" : "")}>
        {nav.map((n) => (
          <a key={n.href} href={n.href} onClick={close}>
            {n.label}
          </a>
        ))}
        <a href="#enquiry" onClick={close}>
          Enquire →
        </a>
      </div>
    </header>
  );
}
