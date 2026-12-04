import { t } from "../utils/strings.js";

// "What is a mooncake?": a picture in a moon-gate arch beside the text on a
// wide screen; on a phone the two wrap, picture on top, text below.
// The picture (public/about-mooncake.webp) is an illustration made with Gemini,
// not one of the archive's entries; it holds no text, so its alt is empty.
// In LUXURY mode (`lux`) the box is see-through glass with a gold edge, so the
// river behind the home page shows through it.
const styles = {
  section: {
    marginTop: 48,
    padding: 24,
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    display: "flex",
    flexWrap: "wrap",
    alignItems: "flex-start",
    gap: "28px 40px",
  },
  sectionLux: {
    backgroundColor: "var(--panel)",
    border: "1px solid var(--gold-line)",
    backdropFilter: "blur(6px)",
  },
  // The arch: the top corners are rounded to a half circle (the moon gate),
  // the bottom corners only slightly. A gold line, a small gap, then a second
  // thin gold line around the picture.
  arch: {
    flex: "1 1 240px",
    maxWidth: 300,
    margin: "0 auto",
    padding: 6,
    border: "1px solid var(--gold-line)",
    borderRadius: "999px 999px 14px 14px",
    boxShadow: "0 0 40px -10px var(--gold-line)",
  },
  archImage: {
    display: "block",
    width: "100%",
    height: "auto", // without this the height={800} attribute wins over the 3:4 shape
    aspectRatio: "3 / 4",
    objectFit: "cover",
    borderRadius: "999px 999px 10px 10px",
    border: "1px solid var(--accent)",
    boxSizing: "border-box",
  },
  text: { flex: "1 1 380px", minWidth: 0 },
  kicker: {
    fontFamily: "var(--font-label)",
    color: "var(--accent)",
    fontSize: 14,
    letterSpacing: 1,
    margin: 0,
  },
  heading: {
    fontFamily: "var(--font-heading)",
    fontSize: 32,
    fontWeight: 600,
    margin: "12px 0 16px",
  },
  intro: {
    fontSize: 16,
    color: "var(--muted)",
    lineHeight: 1.7,
    margin: "0 0 16px",
  },
  point: {
    fontSize: 15,
    color: "var(--muted)",
    lineHeight: 1.7,
    margin: "0 0 12px",
  },
  lead: { color: "var(--text)" },
  closing: {
    fontSize: 15,
    color: "var(--muted)",
    lineHeight: 1.7,
    margin: "16px 0 0",
    paddingTop: 16,
    borderTop: "1px solid var(--border)",
  },
};

// The text lives in utils/strings.js (AB1 to AB12), in English and Khmer.
// Each point is a heading ID and a text ID.
const points = [
  ["AB4", "AB5"],
  ["AB6", "AB7"],
  ["AB8", "AB9"],
  ["AB10", "AB11"],
];

export default function ContextAbout({ lang, lux }) {
  return (
    <section style={lux ? { ...styles.section, ...styles.sectionLux } : styles.section}>
      <div style={styles.arch}>
        <img
          src="/about-mooncake.webp"
          alt=""
          width={600}
          height={800}
          loading="lazy"
          style={styles.archImage}
        />
      </div>
      <div style={styles.text}>
        <p style={styles.kicker}>{t(lang, "AB1")}</p>
        <h2 style={styles.heading}>{t(lang, "AB2")}</h2>
        <p style={styles.intro}>{t(lang, "AB3")}</p>
        {points.map(([lead, body]) => (
          <p key={lead} style={styles.point}>
            <strong style={styles.lead}>{t(lang, lead)}:</strong> {t(lang, body)}
          </p>
        ))}
        <p style={styles.closing}>{t(lang, "AB12")}</p>
      </div>
    </section>
  );
}