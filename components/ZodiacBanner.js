"use client";

import { useEffect, useState } from "react";
import { t } from "../utils/strings.js";

// LUXURY mode, on Browse and Contribute: instead of the painted strip, a tall
// banner with the Chinese zodiac wheel (an image made with Gemini) that slowly
// turns. The picture was cut by script into layers on its painted gold ring
// lines (public/lux/zodiac/): the still picture underneath, then three rings
// on top (the inner ring of characters, the ring of animals, the outer ring of
// characters). The moon in the middle stays still with a soft pulse.
// Two small choices under the banner, remembered by the browser (localStorage):
// - WHOLE WHEEL (all three rings turn together, the animals go round) or
//   RINGS ONLY (the two rings of characters turn opposite ways, the animals
//   stay upright);
// - SLOW (one turn in 3 minutes) or FAST (one turn in 1 minute).
// Under reduced motion the wheel stands still and the choices are hidden.
// Decoration only: the picture holds no text a reader needs, so it is hidden
// from screen readers; the choices are labelled (LX11 to LX16).
// The looks (.lux-zodiac ...) live in globals.css.

const STYLES = [
  ["whole", "LX11"],
  ["rings", "LX12"],
];
const SPEEDS = [
  ["slow", "LX13", "180s"],
  ["fast", "LX14", "60s"],
];

function read(key, allowed, fallback) {
  try {
    const value = localStorage.getItem(key);
    return allowed.includes(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {}
}

export default function ZodiacBanner({ lang }) {
  const [spin, setSpin] = useState("whole");
  const [speed, setSpeed] = useState("slow");
  const [reduce, setReduce] = useState(false);

  // After the first draw: the visitor's saved choices and motion setting.
  useEffect(() => {
    setSpin(read("lux-zw", ["whole", "rings"], "whole"));
    setSpeed(read("lux-zs", ["slow", "fast"], "slow"));
    setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  function choose(kind, value) {
    if (kind === "spin") setSpin(value);
    else setSpeed(value);
    save(kind === "spin" ? "lux-zw" : "lux-zs", value);
  }

  const turn = SPEEDS.find(([value]) => value === speed)[2];

  return (
    <div>
      <div className="lux-zodiac-banner" aria-hidden="true">
        <div className={`lux-zodiac spin-${spin}`} style={{ "--zspeed": turn }}>
          <img src="/lux/zodiac/zodiac_base.webp" alt="" fetchPriority="high" />
          <div className="lux-zodiac-wheel">
            <img className="ring-inner" src="/lux/zodiac/zodiac_ring_inner.webp" alt="" />
            <img className="ring-mid" src="/lux/zodiac/zodiac_ring_mid.webp" alt="" />
            <img className="ring-outer" src="/lux/zodiac/zodiac_ring_outer.webp" alt="" />
          </div>
          <div className="lux-zodiac-moon" />
        </div>
      </div>
      {!reduce && (
        <div className="lux-zodiac-controls">
          <div className="lux-auto" role="group" aria-label={t(lang, "LX15")}>
            {STYLES.map(([value, id]) => (
              <button
                key={value}
                type="button"
                className="lux-auto-btn"
                aria-pressed={spin === value}
                onClick={() => choose("spin", value)}
              >
                {t(lang, id)}
              </button>
            ))}
          </div>
          <div className="lux-auto" role="group" aria-label={t(lang, "LX16")}>
            {SPEEDS.map(([value, id]) => (
              <button
                key={value}
                type="button"
                className="lux-auto-btn"
                aria-pressed={speed === value}
                onClick={() => choose("speed", value)}
              >
                {t(lang, id)}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
