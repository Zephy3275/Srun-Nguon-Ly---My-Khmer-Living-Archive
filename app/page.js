import EntryList from "../components/EntryList.js";
import ContextAbout from "../components/ContextAbout.js";
import HeroBanner from "../components/HeroBanner.js";
import LatticeStrip from "../components/LatticeStrip.js";
import MooncakeEmblem from "../components/MooncakeEmblem.js";
import MoonPhases from "../components/MoonPhases.js";
import RiverBackground from "../components/RiverBackground.js";
import { createClient } from "../utils/supabase/server.js";
import { getLang } from "../utils/lang.js";
import { getLux } from "../utils/lux.js";
import { archive, t } from "../utils/strings.js";

const styles = {
  // The home page is wide (1080px) so the entry grid gets three columns; the
  // CURATED BY box keeps the old 720px reading width, centred under the hero.
  wrap: {
    maxWidth: 1080,
    margin: "0 auto",
    padding: "8px 24px 80px",
  },
  kicker: {
    fontFamily: "var(--font-label)",
    color: "var(--accent)",
    fontSize: 16,
    fontWeight: 700,
    letterSpacing: 2,
    margin: 0,
  },
  title: {
    fontFamily: "var(--font-heading)",
    fontSize: 54,
    fontWeight: 600,
    margin: "10px 0 16px",
    lineHeight: 1.08,
  },
  description: {
    fontSize: 18,
    color: "var(--muted)",
    lineHeight: 1.6,
    margin: "0 auto",
    maxWidth: 560,
  },
  // One box for CURATED BY, CITY and SOURCE (they used to be three boxes,
  // about 400px of scrolling): the two short ones share the top row,
  // the source sentence gets the full width underneath.
  card: {
    maxWidth: 720,
    boxSizing: "border-box",
    margin: "32px auto 0",
    padding: "16px 20px",
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 10,
  },
  cardRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px 48px",
  },
  // LUXURY mode: the box turns to see-through glass with a gold edge, so the
  // river behind the page shows through it (like the glass form panels).
  cardLux: {
    backgroundColor: "var(--panel)",
    border: "1px solid var(--gold-line)",
    backdropFilter: "blur(6px)",
  },
  cardSource: {
    marginTop: 14,
    paddingTop: 14,
    borderTop: "1px solid var(--border)",
  },
  cardLabel: {
    fontFamily: "var(--font-label)",
    fontSize: 12,
    color: "var(--muted)",
    margin: 0,
  },
  cardValue: {
    fontSize: 16,
    margin: "6px 0 0",
  },
  count: {
    fontFamily: "var(--font-label)",
    fontSize: 14,
    color: "var(--accent)",
    marginTop: 24,
  },
  // LUXURY mode: the count sits straight on the bright river, so it gets a
  // small glass pill to stay readable.
  countLux: {
    display: "inline-block",
    padding: "6px 14px",
    backgroundColor: "var(--panel)",
    border: "1px solid var(--gold-line)",
    borderRadius: 999,
    backdropFilter: "blur(6px)",
  },
  notice: {
    marginTop: 24,
    padding: 24,
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    fontSize: 15,
    color: "var(--muted)",
    lineHeight: 1.7,
  },
  // The small mooncake emblem, then the footer sentence beside it.
  footer: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginTop: 20,
    fontSize: 13,
    color: "var(--faint)",
  },
  // LUXURY mode: the footer sits on the brightest part of the river (the
  // bonfire), so it gets the same see-through glass as the boxes above.
  footerLux: {
    padding: "12px 18px",
    color: "var(--muted)",
    backgroundColor: "var(--panel)",
    border: "1px solid var(--gold-line)",
    borderRadius: 12,
    backdropFilter: "blur(6px)",
  },
};

export default async function Home() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("entries")
    .select(
      "id, title, titleKhmer:title_khmer, source, contributor, description, descriptionKhmer:description_khmer, image:photo_url"
    )
    // Politeness, not security: the database already hides pending entries from
    // strangers, but you see your own while logged in, so the public page filters too.
    .eq("status", "published")
    .order("created_at", { ascending: false });
  const entries = data ?? [];
  const lang = await getLang();
  // LUXURY mode: the hero becomes a slideshow, and everything below it scrolls
  // over the living river (RiverBackground).
  const lux = await getLux();

  const content = (
      <main style={styles.wrap}>
        <MoonPhases />

        <div style={lux ? { ...styles.card, ...styles.cardLux } : styles.card}>
          <div style={styles.cardRow}>
            <div>
              <p style={styles.cardLabel}>{t(lang, "HM1")}</p>
              <p style={styles.cardValue}>{archive(lang, "curator")}</p>
            </div>
            <div>
              <p style={styles.cardLabel}>{t(lang, "HM2")}</p>
              <p style={styles.cardValue}>{archive(lang, "city")}</p>
            </div>
          </div>
          <div style={styles.cardSource}>
            <p style={styles.cardLabel}>{t(lang, "P6")}</p>
            <p style={styles.cardValue}>{archive(lang, "source")}</p>
          </div>
        </div>

        <ContextAbout lang={lang} lux={lux} />

        <LatticeStrip style={{ marginTop: 56 }} />

        {error ? (
          <p style={styles.notice}>{t(lang, "HM4")}</p>
        ) : entries.length === 0 ? (
          <p style={styles.notice}>{t(lang, "HM5")}</p>
        ) : (
          <>
            <p style={lux ? { ...styles.count, ...styles.countLux } : styles.count}>{t(lang, "HM3", { count: entries.length })}</p>

            <EntryList entries={entries} lang={lang} />
          </>
        )}

        <LatticeStrip style={{ marginTop: 64 }} />
        <footer style={lux ? { ...styles.footer, ...styles.footerLux } : styles.footer}>
          <MooncakeEmblem size={32} />
          <span>{t(lang, "HM6")}</span>
        </footer>
      </main>
  );

  return (
    <>
      <HeroBanner lux={lux} lang={lang}>
        <p style={styles.kicker}>{t(lang, "H1")}</p>
        <h1 style={styles.title}>{archive(lang, "name")}</h1>
        <p style={styles.description}>{archive(lang, "description")}</p>
      </HeroBanner>
      {lux ? <RiverBackground>{content}</RiverBackground> : content}
    </>
  );
}