"use client";
import { useEffect, useRef } from "react";

// Looping, silent hero video that drifts more slowly than the page as you scroll.
// With "reduce motion" turned on, the video stays paused on its first frame and doesn't drift.
export default function ParallaxHero({ video, poster, alt }) {
  const el = useRef(null);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (el.current) el.current.style.transform = `translate3d(0, ${Math.min(window.scrollY, 1200) * 0.4}px, 0) scale(${1 + Math.min(window.scrollY, 1200) * 0.0001})`;
      });
    };
    const start = () => {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      el.current?.play().catch(() => {});
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      if (el.current) { el.current.pause(); el.current.style.transform = ""; }
    };
    const sync = () => (media.matches ? stop() : start());
    sync();
    media.addEventListener("change", sync);
    return () => { stop(); media.removeEventListener("change", sync); };
  }, []);

  return (
    <video ref={el} className="hero-img" src={video} poster={poster} muted loop playsInline preload="auto" aria-label={alt} />
  );
}
