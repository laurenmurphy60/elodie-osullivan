"use client";
import { useEffect, useRef } from "react";

const PHONE = "(max-width: 700px)";

// Looping, silent hero video that drifts more slowly than the page as you scroll.
// Phones get their own tall, centred cut. With "reduce motion" turned on, the video
// stays paused and doesn't drift.
export default function ParallaxHero({ video, poster, mobileVideo, mobilePoster, alt }) {
  const el = useRef(null);

  useEffect(() => {
    const v = el.current;
    if (!v) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mobilePoster && window.matchMedia(PHONE).matches) v.poster = mobilePoster;
    // iPhones only autoplay a video that is muted, so set it on the element itself too.
    v.muted = true;
    v.defaultMuted = true;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 1200);
        v.style.transform = `translate3d(0, ${y * 0.4}px, 0) scale(${1 + y * 0.0001})`;
      });
    };
    // If the browser blocks autoplay, try again on the visitor's first touch or scroll.
    const retry = () => { v.play().catch(() => {}); };
    const play = () => v.play().catch(() => {
      window.addEventListener("touchstart", retry, { once: true, passive: true });
      window.addEventListener("scroll", retry, { once: true, passive: true });
    });
    const start = () => {
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      play();
    };
    const stop = () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
      v.pause();
      v.style.transform = "";
    };
    const sync = () => (motion.matches ? stop() : start());
    sync();
    motion.addEventListener("change", sync);
    return () => {
      stop();
      motion.removeEventListener("change", sync);
      window.removeEventListener("touchstart", retry);
      window.removeEventListener("scroll", retry);
    };
  }, [mobilePoster]);

  return (
    <video ref={el} className="hero-img" poster={poster} muted autoPlay loop playsInline preload="auto" aria-label={alt}>
      {mobileVideo && <source src={mobileVideo} type="video/mp4" media={PHONE} />}
      <source src={video} type="video/mp4" />
    </video>
  );
}
