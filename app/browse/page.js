import { createClient } from "../../utils/supabase/server.js";
import { getLang } from "../../utils/lang.js";
import { getLux } from "../../utils/lux.js";
import { archive, t } from "../../utils/strings.js";
import PageBanner from "../../components/PageBanner.js";
import PageHeading from "../../components/PageHeading.js";
import SearchFilter from "../../components/SearchFilter.js";

const styles = {
  // Wide like the home page (1080px), so the results grid gets three columns.
  // The banner above already gives the page its top space, so the heading
  // starts closer (8px, was 48px) and sits just under the banner's faded edge.
  wrap: {
    maxWidth: 1080,
    margin: "0 auto",
    padding: "8px 24px 80px",
  },
  notice: {
    marginTop: 32,
    padding: 24,
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    fontSize: 15,
    color: "var(--muted)",
    lineHeight: 1.7,
  },
};

export default async function Browse() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("entries")
    .select(
      "id, title, titleKhmer:title_khmer, source, contributor, description, descriptionKhmer:description_khmer, image:photo_url"
    )
    // Same politeness filter as the home page: only published entries are searchable.
    .eq("status", "published")
    .order("created_at", { ascending: false });
  const entries = data ?? [];
  const lang = await getLang();
  const lux = await getLux(); // LUXURY mode: the zodiac wheel banner

  return (
    <>
      <PageBanner name="browse" lux={lux} lang={lang} />
      <main style={styles.wrap}>
        <PageHeading
          back={{ href: "/", label: t(lang, "P1") }}
          kicker={t(lang, "S1")}
          title={archive(lang, "name")}
        />

        {error ? (
          <p style={styles.notice}>{t(lang, "HM4")}</p>
        ) : entries.length === 0 ? (
          <p style={styles.notice}>{t(lang, "HM5")}</p>
        ) : (
          <SearchFilter entries={entries} lang={lang} />
        )}
      </main>
    </>
  );
}
