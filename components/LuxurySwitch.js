"use client";

import { useRouter } from "next/navigation";
import { t } from "../utils/strings.js";

// The LUXURY switch in the header, next to the language switch. Off (the
// default) is the site as it has always been; on turns on the moving paintings
// and effects of luxury mode. Pressing it saves the choice in a "lux" cookie for
// a year ("1" on, "0" off), then asks the server to redraw the page with it,
// like LangSwitch. Because the server reads the cookie, the page arrives already
// in the right mode, with no flash of the other one.
// It is a real on/off switch for screen readers (role="switch", aria-checked);
// they read LX2, which says what the mode does. The look (.lux-switch, a gold
// pill with a sliding knob) lives in globals.css.

export default function LuxurySwitch({ lang, lux }) {
  const router = useRouter();

  function toggle() {
    // Turning it ON plays the gate intro (components/GateIntro.js) at once,
    // while the page redraws in luxury mode behind it.
    if (!lux) window.dispatchEvent(new Event("lux-intro"));
    document.cookie = `lux=${lux ? "0" : "1"}; path=/; max-age=31536000; samesite=lax`;
    router.refresh();
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={lux}
      aria-label={t(lang, "LX2")}
      onClick={toggle}
      className="lux-switch"
    >
      <span className="lux-knob" aria-hidden="true" />
      {t(lang, "LX1")}
    </button>
  );
}
