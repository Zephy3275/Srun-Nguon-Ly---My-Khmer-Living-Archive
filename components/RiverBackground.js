"use client";

import { useEffect, useRef, useState } from "react";
import { FADE, pictureLayout } from "../utils/luxPicture.js";

// LUXURY mode, home page only: the river painting as a living background behind
// everything below the banner (app/page.js wraps its <main> in this).
//   children: the page content that scrolls over the river.
//
// How it looks:
// - The river starts where the banner begins to fade, and continues the
//   banner's moon painting exactly (utils/luxPicture.js does the maths).
// - It is pinned to the window (position: sticky) and GLIDES: as the page
//   scrolls through the content, the picture slides from the top of the river
//   down to the bonfire at the bottom, so it always fills the window.
// - A light sheen flows down the water and small glints flash on it, both kept
//   to the river's shape by a mask (public/lux/river/river_mask.png, traced
//   from the painting).
// - A navy "cover" hides the part of the river that sits behind the banner, so
//   the hero and Inspiration 7 fade into navy as on the normal site. It fades
//   away only while the moon painting is showing (body class "moon-on", set by
//   HeroSlideshow), so the moon flows into the river.
//
// Kept light: the video waits a moment (so the banner's own video loads first),
// and a phone or an ordinary screen gets the 1440-wide copy; only a wide or
// sharp screen gets the 3K one. Under reduced motion there is no video, no
// glide and no sheen: the river's still picture stays in place.
// It finds the banner by its class names (.lux-hero, .lux-hero-frame).

// Glint spots on the water, in % of the picture (traced with the mask). Each
// gets its own speed and start, so they never flash together.
const GLINTS = [
  [34.7, 91.4], [1.4, 97.5], [58.6, 33.8], [46.9, 49.8], [39.4, 82.7], [38.3, 86.6], [81.4, 79.2],
  [63.6, 82.3], [64.7, 64.7], [52.5, 83.8], [43.9, 63.4], [45.8, 40.6], [64.4, 48.6], [30.6, 62.2],
  [23.3, 87.8], [49.2, 86.7], [73.9, 47.3], [82.2, 70.6], [33.9, 51.6], [27.8, 51.2], [19.2, 55.3],
  [12.8, 41.1], [41.7, 94.2], [77.2, 74.8], [24.4, 58.9], [85.6, 75],
].map(([x, y], i) => ({
  left: `${x}%`,
  top: `${y}%`,
  "--d": `${3 + ((i * 37) % 30) / 10}s`,
  "--delay": `${-((i * 53) % 60) / 10}s`,
}));

export default function RiverBackground({ children }) {
  const [src, setSrc] = useState(null);
  const stillRef = useRef(false);
  const zoneRef = useRef(null);
  const glideRef = useRef(null);
  const stageRef = useRef(null);
  const coverRef = useRef(null);
  const contentRef = useRef(null);

  // Choose and load the video, a moment after the page is up.
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    stillRef.current = still;
    if (still) return;
    const sharpWide = window.innerWidth > 800 && window.innerWidth * window.devicePixelRatio > 1440;
    const timer = setTimeout(() => setSrc(sharpWide ? "/lux/river/river_3k.mp4" : "/lux/river/river_1440.mp4"), 800);
    return () => clearTimeout(timer);
  }, []);

  // Size and place the river, the cover and the glide. Runs on scroll and on
  // any change of size (at most once per screen refresh).
  useEffect(() => {
    const zone = zoneRef.current;
    const content = contentRef.current;
    const hero = document.querySelector(".lux-hero");
    const frame = document.querySelector(".lux-hero-frame");
    if (!hero || !frame) return;
    let lastOverlap = null;
    let pending = 0;

    function update() {
      pending = 0;
      const fh = frame.clientHeight;
      const vh = window.innerHeight;
      const { w, h, left, cut } = pictureLayout(frame.clientWidth, fh, vh);

      // The river zone starts at the banner's 70% line, behind its fade and the
      // title: the zone is pulled up by that much, and its content pushed down
      // by the same amount, so nothing on the page moves.
      const frameTop = frame.getBoundingClientRect().top + window.scrollY;
      const overlap = Math.round(hero.getBoundingClientRect().bottom + window.scrollY - (frameTop + FADE * fh));
      if (overlap !== lastOverlap) {
        zone.style.marginTop = `${-overlap}px`;
        content.style.paddingTop = `${overlap}px`;
        // Solid navy behind the banner and title, then a soft fade into the
        // river (longer on a bigger banner, at least 120px).
        const fadeLength = Math.max(120, Math.round(0.18 * fh));
        coverRef.current.style.height = `${overlap + fadeLength}px`;
        coverRef.current.style.background = `linear-gradient(180deg, var(--bg) 0, var(--bg) ${overlap}px, transparent ${overlap + fadeLength}px)`;
        lastOverlap = overlap;
      }

      // The glide: at rest the river continues the banner; scrolling through
      // the zone slides the picture down to its bottom (never under reduced motion).
      const zoneTop = zone.getBoundingClientRect().top + window.scrollY;
      const travel = (1 - cut) * h - vh;
      const progress = stillRef.current
        ? 0
        : Math.min(1, Math.max(0, (window.scrollY - zoneTop) / Math.max(1, zone.offsetHeight - vh)));
      stageRef.current.style.width = `${w}px`;
      glideRef.current.style.transform = `translate(${left}px, ${-(cut * h + progress * travel)}px)`;
    }

    const ask = () => {
      if (!pending) pending = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", ask, { passive: true });
    window.addEventListener("resize", ask);
    const observer = new ResizeObserver(ask);
    observer.observe(hero);
    observer.observe(content);
    return () => {
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", ask);
      window.removeEventListener("resize", ask);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={zoneRef} className="lux-river-zone">
      <div className="lux-river-bg" aria-hidden="true">
        <div ref={glideRef} className="lux-river-glide">
          <div ref={stageRef} className="lux-river-stage">
            <video src={src ?? undefined} poster="/lux/river/river_poster.jpg" muted loop autoPlay playsInline preload="none" />
            <div className="lux-river-sheen" />
            <div>
              {GLINTS.map((style, i) => (
                <span key={i} className="lux-river-glint" style={style} />
              ))}
            </div>
          </div>
        </div>
      </div>
      <div ref={coverRef} className="lux-river-cover" aria-hidden="true" />
      <div ref={contentRef} className="lux-river-content">
        {children}
      </div>
    </div>
  );
}
