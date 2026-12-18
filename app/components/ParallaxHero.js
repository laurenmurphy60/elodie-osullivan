"use client";
import { useEffect, useRef } from "react";

// The hero photo drifts more slowly than the page as you scroll.
export default function ParallaxHero({ src, alt }) {
  const img = useRef(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (img.current) img.current.style.transform = `translate3d(0, ${window.scrollY * 0.25}px, 0) scale(1.08)`;
      });
    };
    const start = () => { window.addEventListener("scroll", onScroll, { passive: true }); onScroll(); };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      if (img.current) img.current.style.transform = "";
    };
    const sync = () => (media.matches ? stop() : start());
    sync();
    media.addEventListener("change", sync);
    return () => { stop(); media.removeEventListener("change", sync); };
  }, []);

  return <img ref={img} className="hero-img" src={src} alt={alt} />;
}
