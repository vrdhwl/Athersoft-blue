"use client";

import { useEffect } from "react";
import Lenis from "lenis";

/** Configures the site's smooth anchor and wheel scrolling. */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -24 },
      lerp: 0.075,
      wheelMultiplier: 0.8,
      respectReducedMotion: false,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
