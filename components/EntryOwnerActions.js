import Link from "next/link";
import DeleteEntryButton from "./DeleteEntryButton.js";
import { t } from "../utils/strings.js";

// Edit + Delete for one entry. The page only renders this when the logged-in
// user is the entry's owner. That is politeness, not security: the real refusal
// is the owner-only row-level security policies in the database.

const styles = {
  row: {
    display: "flex",
    alignItems: "flex-start",
    gap: 12,
    flexWrap: "wrap",
    // Sits at the top of the entry page, just under the back link.
    marginTop: 20,
  },
  // Colours, border and the gold hover glow come from .btn-outline (globals.css).
  edit: {
    padding: "10px 14px",
    fontFamily: "var(--font-label)",
    fontSize: 13,
    letterSpacing: 1,
    borderRadius: 8,
    textDecoration: "none",
  },
};

export default function EntryOwnerActions({ id, lang }) {
  return (
    <div style={styles.row}>
      <Link href={`/entries/${id}/edit`} style={styles.edit} className="btn-outline">
        {t(lang, "E5")}
      </Link>
      <DeleteEntryButton id={id} lang={lang} />
    </div>
  );
}
