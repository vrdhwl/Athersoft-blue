"use client";

import { useEffect } from "react";

const MIN_TIME = 1000;
const FALLBACK_TIME = 8000;
const LOADER_SESSION_KEY = "athersoft-home-loader-shown";

/** Shows the branded loader only for the first homepage document load in this tab. */
export default function PageLoader() {
  useEffect(() => {
    // A session marker prevents the loader from appearing after navigation or on page reload.
    const shouldPlay =
      window.location.pathname === "/" &&
      sessionStorage.getItem(LOADER_SESSION_KEY) !== "true";
    const loader = document.getElementById("loader");

    if (!shouldPlay) {
      document.body.classList.remove("loading");
      loader?.classList.add("hide");
      return;
    }

    sessionStorage.setItem(LOADER_SESSION_KEY, "true");

    const start = performance.now();
    let fallbackTimer = 0;
    let loadTimer = 0;
    let progressFrame = 0;
    let hasLoaded = false;

    const setProgress = (progress: number) => {
      const loader = document.getElementById("loader");
      loader?.style.setProperty("--loader-progress", `${Math.max(0, Math.min(100, progress))}%`);
    };

    const animateProgress = (time: number) => {
      const elapsed = time - start;
      const progress = hasLoaded
        ? 100
        : Math.min(92, 8 + (elapsed / MIN_TIME) * 84);
      setProgress(progress);

      if (!hasLoaded) {
        progressFrame = window.requestAnimationFrame(animateProgress);
      }
    };

    progressFrame = window.requestAnimationFrame(animateProgress);

    const hideLoader = () => {
      window.clearTimeout(loadTimer);
      window.cancelAnimationFrame(progressFrame);
      setProgress(100);
      const loader = document.getElementById("loader");
      document.body.classList.remove("loading");
      loader?.classList.add("hide");
    };

    const onLoad = () => {
      hasLoaded = true;
      setProgress(100);
      const wait = Math.max(0, MIN_TIME - (performance.now() - start));
      loadTimer = window.setTimeout(hideLoader, wait);
    };

    if (document.readyState === "complete") {
      onLoad();
    } else {
      window.addEventListener("load", onLoad, { once: true });
    }

    fallbackTimer = window.setTimeout(hideLoader, FALLBACK_TIME);

    return () => {
      window.clearTimeout(loadTimer);
      window.clearTimeout(fallbackTimer);
      window.cancelAnimationFrame(progressFrame);
      window.removeEventListener("load", onLoad);
    };
  }, []);

  return (
    <div id="loader" role="status" aria-label="Loading Athersoft">
      <svg
        className="loader-mark"
        viewBox="0 0 48 44"
        width="48"
        height="44"
        fill="none"
        aria-hidden="true"
      >
        <g
          transform="translate(6 7) translate(14.5 14.5) rotate(30) translate(-14.5 -14.5)"
          fill="#77A6FF"
        >
          <path d="M0 1h7v23H0z" transform="skewY(-30)" />
          <path d="M11 1h7v23h-7z" transform="skewY(-30)" />
          <path d="M22 6h7v23h-7z" transform="skewY(-30)" />
        </g>
      </svg>
      <div className="loader-progress" aria-hidden="true">
        <span />
      </div>
    </div>
  );
}
