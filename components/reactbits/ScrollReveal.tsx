"use client";

import { useEffect, useRef } from "react";

interface ScrollRevealProps {
  text: string;
  className?: string;
}

export default function ScrollReveal({ text, className = "" }: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const words = el.querySelectorAll<HTMLSpanElement>(".sr-word");

    function onScroll() {
      const rect = el!.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const elTop = rect.top;
      const elHeight = rect.height;

      // Progress: 0 when element enters viewport, 1 when it leaves
      const progress = Math.max(
        0,
        Math.min(1, (windowHeight - elTop) / (windowHeight + elHeight))
      );

      words.forEach((word, i) => {
        const wordProgress = i / words.length;
        const opacity = Math.max(
          0.1,
          Math.min(1, (progress - wordProgress * 0.6) / 0.3)
        );
        word.style.opacity = String(opacity);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const words = text.split(" ");

  return (
    <div ref={containerRef} className={className}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="sr-word inline-block"
          style={{
            opacity: 0.1,
            transition: "opacity 0.1s ease",
            marginRight: "0.3em",
          }}
        >
          {word}
        </span>
      ))}
    </div>
  );
}
