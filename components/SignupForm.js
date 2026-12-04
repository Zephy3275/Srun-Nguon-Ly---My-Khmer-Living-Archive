"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "../utils/supabase/client.js";
import Loader from "./Loader.js";
import { passThroughGate } from "./GateIntro.js";
import { sentenceCase, t } from "../utils/strings.js";

const styles = {
  form: {
    marginTop: 32,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
  label: {
    fontFamily: "var(--font-label)",
    fontSize: 13,
    fontWeight: 700,
    letterSpacing: 1,
    color: "var(--text-soft)",
  },
  input: {
    width: "100%",
    padding: "14px 16px",
    fontSize: 17,
    backgroundColor: "var(--surface)",
    border: "1px solid var(--border)",
    borderRadius: 8,
    color: "var(--text)",
    outline: "none",
    boxSizing: "border-box",
    fontFamily: "inherit",
  },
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
  error: {
    color: "var(--danger)",
    fontSize: 14,
    margin: "16px 0 0",
  },
  hint: {
    fontSize: 12,
    color: "var(--muted-dim)",
    margin: 0,
  },
  linkRow: {
    fontFamily: "var(--font-label)",
    fontSize: 14,
    color: "var(--accent)",
    marginTop: 16,
  },
  link: {
    color: "var(--accent)",
    textDecoration: "none",
  },
  // A fieldset lets `disabled` lock every field and the button at once. Reset
  // its default border/padding and give it the same stacked layout as the form.
  fields: {
    border: 0,
    margin: 0,
    padding: 0,
    minWidth: 0,
    display: "flex",
    flexDirection: "column",
    gap: 16,
  },
};

// `error` holds a string ID (utils/strings.js), drawn in the language `lang`.
export default function SignupForm({ lang }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (loading) return;
    setError("");
    setLoading(true);

    const supabase = createClient();
    const { data, error: authError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (authError) {
      setError("P8"); // Something went wrong. Please try again.
      setLoading(false);
      return;
    }

    if (data.session) {
      // A session is returned only when email confirmation is disabled,
      // which is how this project is configured. Log straight in.
      // Luxury mode only: the gate clip plays over the screen while we go home.
      passThroughGate();
      router.push("/");
      router.refresh();
      return;
    }

    // Safety net: if confirmation were enabled, no session is returned yet.
    setLoading(false);
    setError("A14"); // Check your email to confirm your account.
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form} className="form-panel" noValidate>
      <fieldset disabled={loading} style={styles.fields}>
        <label style={styles.label} htmlFor="signup-email">
          {t(lang, "A3")}
        </label>
        <input
          id="signup-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          style={styles.input}
          required
        />

        <label style={styles.label} htmlFor="signup-password">
          {t(lang, "A4")}
        </label>
        <input
          id="signup-password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          style={styles.input}
          minLength={6}
          title={t(lang, "A11")}
          required
        />
        <p style={styles.hint}>{t(lang, "A11")}</p>

        <button type="submit" className="btn-filled" style={styles.button}>
          {loading ? <Loader size={20} label={t(lang, "A13")} /> : t(lang, "A12")}
        </button>
      </fieldset>

      {error && <p style={styles.error}>{t(lang, error)}</p>}

      <p style={styles.linkRow}>
        {t(lang, "A15")}{" "}
        <Link href="/login" style={styles.link}>
          {sentenceCase(lang, "H6")}
        </Link>
      </p>
    </form>
  );
}