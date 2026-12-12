"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: { offset: -24 },
      lerp: 0.01,
      wheelMultiplier: 0.7,
    });

    return () => {
      lenis.destroy();
    };
  }, []);

  return null;
}
