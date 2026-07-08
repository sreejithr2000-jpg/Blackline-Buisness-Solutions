"use client";

import { useEffect } from "react";

// Browsers without CSS scroll-driven animations (Safari/Firefox) get an
// IntersectionObserver fade-in instead, so sections still animate on scroll.
export default function ScrollFallback() {
  useEffect(() => {
    const supported =
      typeof CSS !== "undefined" &&
      CSS.supports &&
      CSS.supports("animation-timeline: view()");
    if (supported) return;

    document.documentElement.classList.add("no-sd");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".seg").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
