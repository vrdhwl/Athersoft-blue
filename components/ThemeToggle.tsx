"use client";

import { useEffect } from "react";

/** Desktop theme switch; saves the choice locally and keeps mobile light. */
export default function ThemeToggle() {
  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 720px)");
    const applySavedTheme = () => {
      if (mobileQuery.matches) {
        delete document.documentElement.dataset.theme;
        return;
      }

      try {
        document.documentElement.dataset.theme =
          window.localStorage.getItem("athersoft-theme") === "dark" ? "dark" : "light";
      } catch {
        delete document.documentElement.dataset.theme;
      }
    };

    applySavedTheme();
    mobileQuery.addEventListener("change", applySavedTheme);

    return () => mobileQuery.removeEventListener("change", applySavedTheme);
  }, []);

  const toggleTheme = () => {
    const root = document.documentElement;
    if (window.matchMedia("(max-width: 720px)").matches) {
      delete root.dataset.theme;
      return;
    }

    const nextIsDark = root.dataset.theme !== "dark";
    root.dataset.theme = nextIsDark ? "dark" : "light";
    try {
      window.localStorage.setItem("athersoft-theme", nextIsDark ? "dark" : "light");
    } catch {
      // Theme still changes for this page view if storage is unavailable.
    }
  };

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      onClick={toggleTheme}
    >
      <svg className="theme-toggle-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
      </svg>
      <svg className="theme-toggle-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.2 15.1A8.5 8.5 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z" />
      </svg>
    </button>
  );
}
