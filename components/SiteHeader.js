import Link from "next/link";
import AuthHeader from "./AuthHeader.js";
import LangSwitch from "./LangSwitch.js";
import LuxurySwitch from "./LuxurySwitch.js";
import { t } from "../utils/strings.js";

// The bar across the top of every page. It sticks to the top of the window while
// the page scrolls, so the way around the site is always in reach. Left: the
// archive's name with the mooncake icon (home). Right: BROWSE, the main action
// ADD AN ENTRY +, the login/sign-up/sign-out pieces from AuthHeader, the
// language switch and the LUXURY switch. `lang` and `lux` come from the layout
// (the "lang" and "lux" cookies).
// Link looks (.nav-link, .nav-btn, .btn-filled, .btn-outline) live in globals.css.

const styles = {
  bar: {
    position: "sticky",
    top: 0,
    zIndex: 50,
    backgroundColor: "var(--header-bg)",
    backdropFilter: "blur(8px)",
  },
  // The bottom edge: a gold hairline, brightest in the middle, fading out at
  // both ends (it replaced a plain blue border).
  hairline: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    height: 1,
    background:
      "linear-gradient(90deg, transparent, var(--gold-line) 15%, var(--accent) 50%, var(--gold-line) 85%, transparent)",
  },
  // The full window width (no max width): the brand at the far left, the links
  // at the far right. Logged in as a reviewer the links need about 950px, so a
  // 1080px column would push them to a second row; this way they fit on one
  // row on a laptop or desktop screen, and still wrap on a phone.
  inner: {
    padding: "10px 32px",
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px 16px",
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    fontFamily: "var(--font-label)",
    fontSize: 15,
    fontWeight: 700,
    letterSpacing: 1,
    color: "var(--accent)",
    textDecoration: "none",
  },
  links: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 },
};

export default function SiteHeader({ lang, lux }) {
  return (
    <header style={styles.bar}>
      <div style={styles.inner}>
        <Link href="/" style={styles.brand}>
          <img src="/icon.png" alt="" width={28} height={28} style={{ display: "block" }} />
          {t(lang, "H1")}
        </Link>
        <nav style={styles.links} aria-label={t(lang, "X1")}>
          <Link href="/browse" className="nav-link">
            {t(lang, "H2")}
          </Link>
          <Link href="/contribute" className="nav-btn btn-filled">
            {t(lang, "H3")}
          </Link>
          <AuthHeader lang={lang} />
          <LangSwitch lang={lang} />
          <LuxurySwitch lang={lang} lux={lux} />
        </nav>
      </div>
      <span aria-hidden="true" style={styles.hairline} />
    </header>
  );
}
