"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "../utils/strings.js";

// The home page's top section in LUXURY mode (HeroBanner uses it only when the
// "lux" cookie is on; otherwise the page keeps its one still painting).
// A slideshow of three "living paintings" (short looping videos, no sound):
// the animated hero, the moon of the river painting, and Inspiration 7. They
// crossfade into each other. Faint arrows on the sides and dots under the title
// switch paintings; the show also moves on by itself once a minute. Two small
// buttons next to the dots, PLAY and PAUSE (the chosen one lit in gold), start
// and stop that. Both are always shown, so it is clear what each one does (the
// student, 2026-12-04; one button whose word flipped was confusing).
//   children: the label, title and description (from app/page.js), drawn under
//             the paintings like on the normal home page.
//
// Kept light: a video is only downloaded when its painting is first shown, and
// only the painting on screen plays. Visitors who ask their system for reduced
// motion get the still first frame of each painting (the poster) and no
// automatic changes; the arrows and dots still work.
// The browser remembers the last painting and the PAUSE choice (localStorage).
// The looks (.lux-hero ...) live in globals.css.

const SLIDES = [
  { video: "/lux/hero/hero_loop.mp4", poster: "/lux/hero/hero_loop_poster.jpg" },
  { video: "/lux/hero/moon_band.mp4", poster: "/lux/hero/moon_band_poster.jpg", moon: true },
  { video: "/lux/hero/insp7_loop.mp4", poster: "/lux/hero/insp7_loop_poster.jpg" },
];
const EVERY = 60000; // one painting a minute

// The moon painting is the top 45% (BAND) of a tall 9:16 picture. Measured on
// that picture: the moon's centre is 50.7% across and 19% down, and its radius
// is 17.5% of the width. The moon is placed 45% down the banner (MOON_AT). The
// picture is made wide enough to cover the whole banner, and slid sideways so
// the moon is centred without leaving a gap at either side.
const MOON = { x: 0.507, y: 0.19, r: 0.175 };
const MOON_AT = 0.45;
const BAND = 0.45;

// localStorage can be blocked (private windows, strict settings): then the
// choices are simply not remembered.
const store = {
  get: (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {}
  },
};

export default function HeroSlideshow({ lang, children }) {
  const [current, setCurrent] = useState(0);
  const [seen, setSeen] = useState([false, false, false]); // which videos may load
  const [autoOn, setAutoOn] = useState(true);
  const [reduce, setReduce] = useState(false);
  const [ready, setReady] = useState(false); // no crossfade before the first restore
  const frameRef = useRef(null);
  const videoRefs = useRef([]);
  const glowRef = useRef(null);

  // After the first draw: read the visitor's motion setting and their saved
  // choices (the server cannot know them, so the first draw uses the defaults).
  useEffect(() => {
    const stillOnly = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saved = Math.min(Number(store.get("lux-slide")) || 0, SLIDES.length - 1);
    setReduce(stillOnly);
    setAutoOn(store.get("lux-auto") !== "0");
    setCurrent(saved);
    requestAnimationFrame(() => setReady(true));
  }, []);

  // The painting on screen may load its video (only once the saved choice is
  // read, so a returning visitor does not download a painting they skip); it
  // plays, the others pause. Also tells the page whether the moon painting is
  // showing (body class "moon-on"), for the river background of the next phase.
  useEffect(() => {
    if (!ready) return;
    setSeen((s) => (s[current] ? s : s.map((v, i) => v || i === current)));
    document.body.classList.toggle("moon-on", Boolean(SLIDES[current].moon));
    return () => document.body.classList.remove("moon-on");
  }, [current, ready]);

  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === current && !reduce && seen[i]) video.play().catch(() => {});
      else video.pause();
    });
  }, [current, reduce, seen]);

  // Moving on by itself: once a minute, never under reduced motion, and not
  // while the browser tab is hidden. Any change of painting (an arrow, a dot,
  // or the timer itself) starts the minute again.
  useEffect(() => {
    if (!autoOn || reduce) return;
    const timer = setInterval(() => {
      if (!document.hidden) setCurrent((c) => (c + 1) % SLIDES.length);
    }, EVERY);
    return () => clearInterval(timer);
  }, [autoOn, reduce, current]);

  // Place the moon painting and its glow whenever the banner changes size.
  useEffect(() => {
    const frame = frameRef.current;
    const video = videoRefs.current[SLIDES.findIndex((s) => s.moon)];
    const glow = glowRef.current;
    function place() {
      const fw = frame.clientWidth;
      const fh = frame.clientHeight;
      const w = Math.max(fw, ((fh * MOON_AT) / MOON.y) * (9 / 16), ((fh * (1 - MOON_AT)) / (BAND - MOON.y)) * (9 / 16));
      const h = (w * 16) / 9;
      const left = Math.min(0, Math.max(fw - w, fw / 2 - MOON.x * w));
      const top = fh * MOON_AT - MOON.y * h;
      Object.assign(video.style, { width: `${w}px`, height: `${BAND * h}px`, left: `${left}px`, top: `${top}px` });
      const size = MOON.r * w * 3.2;
      Object.assign(glow.style, {
        width: `${size}px`,
        height: `${size}px`,
        left: `${left + MOON.x * w - size / 2}px`,
        top: `${fh * MOON_AT - size / 2}px`,
      });
    }
    place();
    const observer = new ResizeObserver(place);
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);

  function show(i) {
    const next = (i + SLIDES.length) % SLIDES.length;
    setCurrent(next);
    store.set("lux-slide", String(next));
  }

  // PLAY (on = true) or PAUSE (on = false) the automatic changes.
  function setAuto(on) {
    store.set("lux-auto", on ? "1" : "0");
    setAutoOn(on);
  }

  return (
    <section className="lux-hero">
      <div className="lux-hero-stage">
        <div ref={frameRef} className={ready ? "lux-hero-frame ready" : "lux-hero-frame"} aria-hidden="true">
          {SLIDES.map((slide, i) => (
            <div key={slide.video} className={i === current ? "lux-slide on" : "lux-slide"}>
              <video
                ref={(el) => (videoRefs.current[i] = el)}
                className={slide.moon ? "lux-moon-video" : undefined}
                src={seen[i] && !reduce ? slide.video : undefined}
                poster={slide.poster}
                muted
                loop
                playsInline
                preload="none"
              />
              {slide.moon && <div ref={glowRef} className="lux-moon-glow" />}
            </div>
          ))}
        </div>
        <button type="button" className="lux-arrow prev" aria-label={t(lang, "LX8")} onClick={() => show(current - 1)}>
          &#8249;
        </button>
        <button type="button" className="lux-arrow next" aria-label={t(lang, "LX9")} onClick={() => show(current + 1)}>
          &#8250;
        </button>
      </div>
      <div className="lux-hero-title">
        <div className="lux-hero-inner">
          {children}
          <div className="lux-dots">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.video}
                type="button"
                className="lux-dot"
                aria-label={t(lang, "LX10", { n: i + 1 })}
                aria-current={i === current}
                onClick={() => show(i)}
              />
            ))}
            {!reduce && (
              <div className="lux-auto">
                <button
                  type="button"
                  className="lux-auto-btn"
                  aria-pressed={autoOn}
                  aria-label={t(lang, "LX7")}
                  onClick={() => setAuto(true)}
                >
                  {t(lang, "LX5")}
                </button>
                <button
                  type="button"
                  className="lux-auto-btn"
                  aria-pressed={!autoOn}
                  aria-label={t(lang, "LX6")}
                  onClick={() => setAuto(false)}
                >
                  {t(lang, "LX4")}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
