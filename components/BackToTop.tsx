"use client";

import { useEffect, useState } from "react";

/** Shows the fixed back-to-top link after the homepage hero has scrolled away. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;

    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.boundingClientRect.bottom <= 0);
    });

    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      className="back-to-top"
      href="#top"
      aria-label="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      data-visible={visible}
    >
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 15V5m0 0L5.5 9.5M10 5l4.5 4.5" />
      </svg>
    </a>
  );
}
