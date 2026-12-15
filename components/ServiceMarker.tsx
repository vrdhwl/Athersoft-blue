"use client";

import { useEffect, useRef } from "react";

const MIN_ARC_LENGTH = 10;
const MAX_ARC_LENGTH = 26;

/** Renders one paused-at-rest orbit per service count; arcs resume on hover/focus. */
export default function ServiceMarker({ count }: { count: number }) {
  const markerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const marker = markerRef.current;
    const row = marker?.closest(".service-row");
    if (!marker || !row) return;

    const animations = Array.from(marker.querySelectorAll<SVGCircleElement>(".marker-ring")).map((arc) => {
      const duration = ((0.65 + Math.random() * 1.85) / 0.3) * 1000;
      const radius = Number(arc.getAttribute("r"));
      const circumference = 2 * Math.PI * radius;
      const arcLength = MIN_ARC_LENGTH + Math.random() * (MAX_ARC_LENGTH - MIN_ARC_LENGTH);
      arc.style.strokeDasharray = `${arcLength.toFixed(2)} ${(circumference - arcLength).toFixed(2)}`;

      const animation = arc.animate(
        [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
        { duration, iterations: Infinity, easing: "linear" },
      );
      animation.currentTime = Math.random() * duration;
      animation.pause();
      return animation;
    });

    let pointerInside = false;
    let focusInside = false;

    const syncAnimations = () => {
      if (pointerInside || focusInside) {
        animations.forEach((animation) => {
          const speed = 0.5 + Math.random() * 0.5;
          animation.playbackRate = speed;
          animation.effect?.updateTiming({ direction: Math.random() < 0.5 ? "reverse" : "normal" });
          animation.play();
        });
      } else {
        animations.forEach((animation) => animation.pause());
      }
    };

    const onPointerEnter = () => {
      pointerInside = true;
      syncAnimations();
    };
    const onPointerLeave = () => {
      pointerInside = false;
      syncAnimations();
    };
    const onFocusIn = () => {
      focusInside = true;
      syncAnimations();
    };
    const onFocusOut: EventListener = (event) => {
      const relatedTarget = (event as FocusEvent).relatedTarget;
      if (!(relatedTarget instanceof Node) || !row.contains(relatedTarget)) {
        focusInside = false;
        syncAnimations();
      }
    };

    row.addEventListener("pointerenter", onPointerEnter);
    row.addEventListener("pointerleave", onPointerLeave);
    row.addEventListener("focusin", onFocusIn);
    row.addEventListener("focusout", onFocusOut);

    return () => {
      row.removeEventListener("pointerenter", onPointerEnter);
      row.removeEventListener("pointerleave", onPointerLeave);
      row.removeEventListener("focusin", onFocusIn);
      row.removeEventListener("focusout", onFocusOut);
      animations.forEach((animation) => animation.cancel());
    };
  }, []);

  return (
    <span ref={markerRef} className="service-marker" aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        {Array.from({ length: count }, (_, ring) => {
          const radius = 8 + ring * 2.8;
          const segment = 14 + ring * 1.5;
          const gap = 48 - ring;
          return (
            <circle
              className="marker-ring"
              key={ring}
              cx="24"
              cy="24"
              r={radius}
              strokeDasharray={`${segment} ${gap}`}
              strokeDashoffset={ring * 7}
            />
          );
        })}
        <circle className="marker-core" cx="24" cy="24" r="2" />
      </svg>
    </span>
  );
}
