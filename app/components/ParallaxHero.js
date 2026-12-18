"use client";
import { useEffect, useRef } from "react";

export default function ParallaxHero({ image, name, tagline, intro }) {
  const bg = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (bg.current) bg.current.style.transform = `translate3d(0, ${window.scrollY * 0.4}px, 0) scale(1.1)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section className="hero" id="top">
      <div
        ref={bg}
        className={`hero-bg${image ? "" : " is-placeholder"}`}
        style={image ? { backgroundImage: `url(${image})` } : undefined}
        role="img"
        aria-label={image ? `${name} playing baseball` : "Hero photo placeholder"}
      >
        {!image && <span className="placeholder-label">Hero photo goes here</span>}
      </div>
      <div className="hero-shade" />
      <div className="hero-content container">
        <p className="eyebrow">{tagline}</p>
        <h1>{name}<span className="dot">.</span></h1>
        <p className="hero-intro">{intro}</p>
        <div className="hero-actions">
          <a className="btn btn-orange" href="#highlights">Watch highlights</a>
          <a className="btn btn-ghost" href="#resume">View resume</a>
        </div>
      </div>
    </section>
  );
}
