"use client";

import { useEffect, useRef } from "react";

/** Drives the top scroll-progress bar and pointer lighting/tilt on interactive cards. */
export default function MotionEffects() {
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollableHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        progressRef.current?.style.setProperty(
          "transform",
          `scaleX(${Math.min(1, Math.max(0, progress))})`,
        );
      });
    };

    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      if (!(event.target instanceof Element)) return;

      const target = event.target.closest<HTMLElement>(
        ".hero, .about-panel, .service-card",
      );
      if (!target) return;

      const bounds = target.getBoundingClientRect();
      const x = event.clientX - bounds.left;
      const y = event.clientY - bounds.top;
      const xPercent = `${(x / bounds.width) * 100}%`;
      const yPercent = `${(y / bounds.height) * 100}%`;

      target.style.setProperty("--pointer-x", xPercent);
      target.style.setProperty("--pointer-y", yPercent);

      if (target.matches(".service-card")) {
        target.style.setProperty(
          "--tilt-x",
          `${((y / bounds.height) * 2 - 1) * -2.5}deg`,
        );
        target.style.setProperty(
          "--tilt-y",
          `${((x / bounds.width) * 2 - 1) * 2.5}deg`,
        );
      }
    };

    const resetCardTilt = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      if (!(event.target instanceof Element)) return;
      const card = event.target.closest<HTMLElement>(".service-card");
      if (!card) return;
      if (event.relatedTarget instanceof Node && card.contains(event.relatedTarget)) return;
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });
    window.addEventListener("pointerout", resetCardTilt, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("pointermove", updatePointer);
      window.removeEventListener("pointerout", resetCardTilt);
    };
  }, []);

  return <div ref={progressRef} className="scroll-progress" aria-hidden="true" />;
}
