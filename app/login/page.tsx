"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import styles from "./login.module.css";

// Login for the private Athersoft dashboard. The passphrase remains server-side.
export default function LoginPage() {
  const router = useRouter();
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const [words, setWords] = useState<string[]>(Array(10).fill(""));
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    inputs.current[0]?.focus();
  }, []);

  function updateWord(index: number, value: string) {
    const cleaned = value.trim().toLowerCase().replace(/\s+/g, "");
    setWords((current) => current.map((word, wordIndex) => (wordIndex === index ? cleaned : word)));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError("");

    if (words.some((word) => !word)) {
      setError("Enter all 10 words.");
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
        <h1 id="login-heading">Enter your 10-word key.</h1>
        <p className={styles.intro}>
          Use the passphrase assigned to this Athersoft dashboard.
        </p>

        <form onSubmit={submit}>
          <div className={styles.words}>
            {words.map((word, index) => (
              <label key={index}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <input
                  ref={(element) => {
                    inputs.current[index] = element;
                  }}
                  value={word}
                  onChange={(event) => updateWord(index, event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Backspace" && !word && index > 0) {
                      inputs.current[index - 1]?.focus();
                    }
                  }}
                  onPaste={(event) => {
                    const pasted = event.clipboardData
                      .getData("text")
                      .trim()
                      .split(/\s+/)
                      .filter(Boolean);
                    if (pasted.length > 1) {
                      event.preventDefault();
                      setWords((current) =>
                        Array.from({ length: 10 }, (_, wordIndex) =>
                          pasted[wordIndex]?.toLowerCase() || current[wordIndex] || "",
                        ),
                      );
                      inputs.current[Math.min(pasted.length, 10) - 1]?.focus();
                    }
                  }}
                  autoComplete="off"
                  spellCheck={false}
                  aria-label={`Word ${index + 1}`}
                  required
                />
              </label>
            ))}
          </div>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <button type="submit" disabled={submitting}>
            {submitting ? "Opening workspace…" : "Open workspace"}
          </button>
        </form>
      </section>
    </main>
  );
}
