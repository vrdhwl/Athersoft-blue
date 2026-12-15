"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./login.module.css";

// Login for the private Athersoft dashboard. The passphrase remains server-side.
export default function LoginPage() {
  const router = useRouter();
  const input = useRef<HTMLInputElement | null>(null);
  const [value, setValue] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    input.current?.focus();
  }, []);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");

    const words = value
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    if (!words.length) {
      setError("A value is required.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ words }),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error || "Unable to sign in.");
        return;
      }
      router.push("/dashboard");
      router.refresh();
    } catch {
      setError("Unable to reach the login service.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <Link className={styles.brand} href="/" aria-label="Athersoft home">
        Athersoft
      </Link>
      <section className={styles.card} aria-labelledby="login-heading">
        <p className={styles.eyebrow}>Private workspace</p>
        <h1 id="login-heading">Welcome back.</h1>
        <p className={styles.intro}>Athersoft private workspace</p>

        <form onSubmit={submit}>
          <input
            ref={input}
            className={styles.secretInput}
            value={value}
            onChange={(event) => setValue(event.target.value)}
            autoComplete="off"
            spellCheck={false}
            aria-label="Workspace key"
            required
          />
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button type="submit" disabled={submitting}>
            {submitting ? "Opening workspace…" : "Open workspace"}
          </button>
        </form>
      </section>
    </main>
  );
}
