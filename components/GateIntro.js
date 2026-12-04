"use client";

import { useEffect, useRef, useState } from "react";
import { t } from "../utils/strings.js";

// LUXURY mode's gate clip: 4 seconds over the whole window, the camera passing
// through a moon gate at night into a garden (made with Gemini Flow from the
// night-gate painting). It then fades away (0.9s), and the page underneath has
// already changed. It plays at two moments only, never on a normal visit or a
// refresh:
// 1. The intro: when a visitor turns the LUXURY switch on (LuxurySwitch sends a
//    "lux-intro" signal on the click).
// 2. Passing through: after a SUCCESSFUL log in or sign up in luxury mode
//    (LoginForm and SignupForm call passThroughGate() just before their usual
//    redirect home). The login and sign-up pages show the gate's still behind
//    the form (GateBackdrop), so here the clip starts from that same picture:
//    it fades in over 0.6s with the same shading, then plays, and the shading
//    lifts as the camera goes through the gate.
// Because the layout keeps this component mounted while the page redraws or
// moves home, the gate stays on screen and the change happens behind it.
// SKIP (LX3) or the Escape key ends it early. Visitors who ask for reduced
// motion never see it. The looks (.lux-intro) live in globals.css.

// Called by the login and sign-up forms after a successful log in or sign up.
// Does nothing outside luxury mode (the layout gives <body> class "lux").
export function passThroughGate() {
  if (document.body.classList.contains("lux")) {
    window.dispatchEvent(new CustomEvent("lux-intro", { detail: { pass: true } }));
  }
}

export default function GateIntro({ lang }) {
  const [state, setState] = useState("off"); // "off", "on" or "fading"
  const [pass, setPass] = useState(false); // passing through after a log in
  const [bright, setBright] = useState(false); // the pass-through shading lifted
  const videoRef = useRef(null);
  const skipRef = useRef(null);

  useEffect(() => {
    function start(e) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      setPass(Boolean(e.detail?.pass));
      setBright(false);
      setState("on");
    }
    window.addEventListener("lux-intro", start);
    return () => window.removeEventListener("lux-intro", start);
  }, []);

  useEffect(() => {
    if (state !== "on") return;
    const video = videoRef.current;
    video.currentTime = 0;
    // Passing through: wait for the 0.6s fade-in over the still, then play;
    // the shading lifts a moment after the camera starts moving.
    const timers = [];
    const play = () =>
      video
        .play()
        .then(() => pass && timers.push(setTimeout(() => setBright(true), 250)))
        .catch(end); // if the clip cannot play, simply go on
    if (pass) timers.push(setTimeout(play, 600));
    else play();
    skipRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && end();
    window.addEventListener("keydown", onKey);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
  }, [state, pass]);

  function end() {
    setState((s) => (s === "on" ? "fading" : s));
    setTimeout(() => setState("off"), 900);
  }

  if (state === "off") return null;
  const classes = ["lux-intro", pass && "pass", bright && "bright", state === "fading" && "fade"];
  return (
    <div className={classes.filter(Boolean).join(" ")}>
      <video
        ref={videoRef}
        src="/lux/gate/gate_intro_4s.mp4"
        poster="/lux/gate/gate_still.jpg"
        muted
        playsInline
        onEnded={end}
        aria-hidden="true"
      />
      {pass && <div className="lux-intro-shade" aria-hidden="true" />}
      <button ref={skipRef} type="button" className="lux-skip" onClick={end}>
        {t(lang, "LX3")}
      </button>
    </div>
  );
}
