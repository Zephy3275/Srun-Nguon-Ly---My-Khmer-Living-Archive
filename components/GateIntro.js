"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "../utils/strings.js";

// LUXURY mode's opening: when a visitor turns the LUXURY switch on, a 4-second
// clip covers the whole window: the camera passes through a moon gate at night
// into a garden (made with Gemini Flow from the night-gate painting). It then
// fades away (0.9s) and the page underneath is already in luxury mode.
// It plays ONLY at that moment, never on a normal visit or a refresh: the
// switch sends a "lux-intro" signal when it is clicked on, and this listens for
// it. Because the layout keeps this component mounted while the page redraws,
// the gate covers the screen at once and the change happens behind it.
// SKIP (LX3) or the Escape key ends it early. Visitors who ask for reduced
// motion never see it. The looks (.lux-intro) live in globals.css.

export default function GateIntro({ lang }) {
  const [state, setState] = useState("off"); // "off", "on" or "fading"
  const videoRef = useRef(null);
  const skipRef = useRef(null);

  useEffect(() => {
    function start() {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setState("on");
    }
    window.addEventListener("lux-intro", start);
    return () => window.removeEventListener("lux-intro", start);
  }, []);

  useEffect(() => {
    if (state !== "on") return;
    const video = videoRef.current;
    video.currentTime = 0;
    video.play().catch(end); // if the clip cannot play, simply go on
    skipRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && end();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [state]);

  function end() {
    setState((s) => (s === "on" ? "fading" : s));
    setTimeout(() => setState("off"), 900);
  }

  if (state === "off") return null;
  return (
    <div className={state === "fading" ? "lux-intro fade" : "lux-intro"}>
      <video
        ref={videoRef}
        src="/lux/gate/gate_intro_4s.mp4"
        poster="/lux/gate/gate_still.jpg"
        muted
        playsInline
        onEnded={end}
        aria-hidden="true"
      />
      <button ref={skipRef} type="button" className="lux-skip" onClick={end}>
        {t(lang, "LX3")}
      </button>
    </div>
  );
}
