"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../utils/supabase/client.js";
import Loader from "./Loader.js";
import { t } from "../utils/strings.js";

// Delete with an inline "are you sure?" step. Nothing is deleted until the
// second click. Like an update, a delete refused by a row-level security
// policy returns NO error: it just deletes zero rows. So we ask for the
// deleted rows with .select() and treat "no row came back" as a failure.

const base = {
  padding: "10px 14px",
  fontFamily: "var(--font-label)",
  fontSize: 13,
  letterSpacing: 1,
  borderRadius: 8,
  cursor: "pointer",
};

// DELETE (both steps): its coral colour, border and coral hover glow come from
// .btn-danger (globals.css). CANCEL stays a plain, quiet button.
const styles = {
  row: { display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" },
  ask: { fontSize: 14, color: "var(--text-soft)" },
  delete: base,
  cancel: { ...base, color: "var(--muted)", border: "1px solid var(--border)", backgroundColor: "var(--surface)" },
  error: { color: "var(--danger)", fontSize: 14, margin: "12px 0 0" },
};

export default function DeleteEntryButton({ id, lang }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleDelete() {
    setLoading(true);
    setError("");
    const supabase = createClient();
    const { data, error: deleteError } = await supabase
      .from("entries")
      .delete()
      .eq("id", id)
      .select("id");

    if (deleteError || !data || data.length === 0) {
      console.error(
        "Entry delete removed nothing:",
        deleteError ?? "no row came back (refused by a policy, or the entry is gone)"
      );
      setError(t(lang, "P9"));
      setLoading(false);
      setConfirming(false);
      return;
    }
    router.push("/browse");
    router.refresh();
  }

  if (!confirming) {
    return (
      <div>
        <button type="button" style={styles.delete} className="btn-danger" onClick={() => setConfirming(true)}>
          {t(lang, "E6")}
        </button>
        {error && <p style={styles.error}>{error}</p>}
      </div>
    );
  }

  return (
    <div style={styles.row}>
      <span style={styles.ask}>{t(lang, "E7")}</span>
      <button type="button" style={styles.delete} className="btn-danger" disabled={loading} onClick={handleDelete}>
        {loading ? <Loader size={16} label={t(lang, "E9")} /> : t(lang, "E8")}
      </button>
      <button
        type="button"
        style={styles.cancel}
        disabled={loading}
        onClick={() => setConfirming(false)}
      >
        {t(lang, "E10")}
      </button>
    </div>
  );
}
