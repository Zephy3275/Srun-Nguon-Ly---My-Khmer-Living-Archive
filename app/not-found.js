import Link from "next/link";
import MoonPhases from "../components/MoonPhases.js";
import MooncakeEmblem from "../components/MooncakeEmblem.js";
import { getLang } from "../utils/lang.js";
import { t } from "../utils/strings.js";

// The archive's own "page not found" page. Next.js shows it for any address
// that matches no page (it replaced Next's plain default 404 screen).
// A missing ENTRY (a wrong id under /entries/) still gets the entry page's
// own "Entry not found" message; this page is for every other wrong address.
// The text is NF1 and NF2 in utils/strings.js; the two links reuse the
// existing "BACK TO HOMEPAGE" and "BROWSE" labels.

const styles = {
  wrap: {
    maxWidth: 560,
    margin: "0 auto",
    padding: "72px 24px 96px",
    textAlign: "center",
  },
  emblem: { display: "flex", justifyContent: "center" },
  code: {
    fontFamily: "var(--font-heading)",
    fontSize: 72,
    fontWeight: 600,
    lineHeight: 1,
    color: "var(--accent)",
    margin: "20px 0 8px",
  },
  title: {
    fontFamily: "var(--font-heading)",
    fontSize: 36,
    fontWeight: 600,
    lineHeight: 1.2,
    margin: 0,
  },
  text: {
    fontSize: 17,
    color: "var(--muted)",
    lineHeight: 1.6,
    margin: "12px 0 0",
  },
  links: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 12,
  },
};

export default async function NotFound() {
  const lang = await getLang();
  return (
    <main style={styles.wrap}>
      <div style={styles.emblem}>
        <MooncakeEmblem size={120} />
      </div>
      <p style={styles.code}>404</p>
      <h1 style={styles.title}>{t(lang, "NF1")}</h1>
      <p style={styles.text}>{t(lang, "NF2")}</p>
      <MoonPhases />
      <div style={styles.links}>
        <Link href="/" className="nav-btn btn-filled">
          {t(lang, "P1")}
        </Link>
        <Link href="/browse" className="nav-btn btn-outline">
          {t(lang, "H2")}
        </Link>
      </div>
    </main>
  );
}
