"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../utils/supabase/client.js";
import { EMPTY_VALUES, valuesFromEntry } from "../utils/entryFields.js";
import { trimValues, validateEntry } from "../utils/validateEntry.js";
import { checkPhoto } from "../utils/photoCheck.js";
import { submitEntry } from "../utils/submitEntry.js";
import { updateEntry } from "../utils/updateEntry.js";
import EntryFormFields from "./EntryFormFields.js";
import EntrySentNotice from "./EntrySentNotice.js";
import Loader from "./Loader.js";
import { t } from "../utils/strings.js";

// Used twice: /contribute (no `entry` prop = add a new entry) and the edit page
// (`entry` = the row being edited, form pre-filled, new photo optional).

const styles = {
  form: { marginTop: 32, display: "flex", flexDirection: "column", gap: 20 },
  // Colours come from the .btn-filled class in globals.css (the main action).
  button: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "14px 18px",
    fontSize: 16,
    fontWeight: 700,
    letterSpacing: 1,
    borderRadius: 8,
    cursor: "pointer",
  },
  error: { color: "var(--danger)", fontSize: 14, margin: 0 },
  // A fieldset lets `disabled` lock every field at once while the form saves.
  // Reset its default border/padding and keep the form's stacked layout.
  fields: {
    border: 0,
    margin: 0,
    padding: 0,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 20,
  },
};

// `lang` comes from the page. The field errors, formError and stage are string
// IDs (utils/strings.js), turned into words only when drawn, so they follow
// the language switch even while they are on screen.
export default function ContributeForm({ entry, lang }) {
  const router = useRouter();
  const editing = Boolean(entry);
  const [values, setValues] = useState(editing ? valuesFromEntry(entry) : EMPTY_VALUES);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  // Which step the save is on, shown next to the loader ("UPLOADING PHOTO…").
  const [stage, setStage] = useState("");
  // null while the form is showing; "added" or "edited" once the entry waits for review.
  const [sent, setSent] = useState(null);

  // Editing a field clears that field's message.
  function handleChange(name, value) {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => ({ ...e, [name]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setFormError("");
    setLoading(true); // disables the button for the whole check + upload + save
    setStage("F14"); // CHECKING YOUR ENTRY…

    try {
      const clean = trimValues(values);
      const found = validateEntry(clean);
      // Adding: the photo is required. Editing: only check one if a new file was chosen.
      let photoType = null;
      if (!editing || clean.photo) {
        const photo = await checkPhoto(clean.photo);
        if (photo.message) found.photo = photo.message;
        photoType = photo.type;
      }
      setErrors(found);
      if (Object.keys(found).length > 0) {
        setLoading(false);
        return;
      }

      const supabase = createClient();
      const result = editing
        ? await updateEntry(supabase, entry.id, clean, photoType, setStage, entry.status)
        : await submitEntry(supabase, clean, photoType, setStage);
      if (result.error) {
        setFormError(result.error);
        setLoading(false);
        return;
      }
      // No status is sent when adding: the database default makes it pending.
      // A reviewer's own edit of a published or pending entry stays as it is, so
      // only that case opens the entry.
      if (editing && !result.backToReview) {
        router.push(`/entries/${result.id}`);
        router.refresh();
        setLoading(false); // unlock the form if the user comes back to it
        return;
      }
      setSent(editing ? "edited" : "added");
      setLoading(false);
    } catch (err) {
      console.error("Contribute form failed unexpectedly:", err);
      setFormError("P8"); // Something went wrong. Please try again.
      setLoading(false);
    }
  }

  if (sent) return <EntrySentNotice kind={sent} lang={lang} />;

  return (
    <form onSubmit={handleSubmit} style={styles.form} className="form-panel" noValidate>
      <fieldset disabled={loading} style={styles.fields}>
        <EntryFormFields
          values={values}
          errors={errors}
          onChange={handleChange}
          currentPhoto={editing ? entry.photo_url : undefined}
          lang={lang}
        />
      </fieldset>

      <button type="submit" disabled={loading} className="btn-filled" style={styles.button}>
        {loading ? (
          <Loader size={20} label={t(lang, stage || "F13")} />
        ) : (
          t(lang, editing ? "F12" : "F11")
        )}
      </button>

      {formError && <p style={styles.error}>{t(lang, formError)}</p>}
    </form>
  );
}
