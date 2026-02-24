"use client";

import { useEffect } from "react";

/**
 * A tiny, lightweight cursor trail.
 * Remove this component if you want a calmer site.
 */
export default function CursorSparkles() {
  useEffect(() => {
    let last = 0;

    const onMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - last < 70) return; // throttle
      last = now;

      const el = document.createElement("div");
      el.className = "sparkle";
      el.style.left = `${e.clientX}px`;
      el.style.top = `${e.clientY}px`;
      document.body.appendChild(el);

      window.setTimeout(() => {
        el.remove();
      }, 650);
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return null;
}
