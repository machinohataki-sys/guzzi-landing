"use client";

import { useRef, useEffect, createElement } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface HighlightRevealProps {
  readonly lines: readonly string[];
  readonly color?: string;
  readonly direction?: "left" | "right";
  readonly className?: string;
  readonly tag?: "h2" | "h3" | "p";
}

export default function HighlightReveal({
  lines,
  color,
  direction = "right",
  className,
  tag = "h2",
}: HighlightRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top 85%",
          toggleActions: "play none none none",
          once: true,
        },
      });

      lineRefs.current.forEach((lineEl, i) => {
        if (!lineEl) return;

        const textSpan = lineEl.querySelector<HTMLElement>(".hr-text");
        const barDiv = lineEl.querySelector<HTMLElement>(".hr-bar");

        if (!textSpan || !barDiv) return;

        const staggerOffset = i * 0.15;

        const clipFrom =
          direction === "right"
            ? "inset(0 100% 0 0)"
            : "inset(0 0 0 100%)";
        const clipTo = "inset(0 0% 0 0)";

        const barOrigin =
          direction === "right" ? "left center" : "right center";

        gsap.set(textSpan, { clipPath: clipFrom });
        gsap.set(barDiv, { scaleX: 1, transformOrigin: barOrigin });

        tl.to(
          textSpan,
          {
            clipPath: clipTo,
            duration: 0.6,
            ease: "power2.out",
          },
          staggerOffset
        );

        tl.to(
          barDiv,
          {
            scaleX: 0,
            duration: 0.6,
            ease: "power2.inOut",
          },
          staggerOffset + 0.3
        );
      });
    });

    return () => ctx.revert();
  }, [direction, lines]);

  const resolvedColor = color ?? "var(--accent)";

  return (
    <div ref={containerRef} className={className}>
      {lines.map((line, i) => (
        <div
          key={`${line}-${i}`}
          ref={(el) => {
            if (el) lineRefs.current[i] = el;
          }}
          className="relative overflow-hidden"
          style={{ lineHeight: "inherit" }}
        >
          {createElement(
            tag,
            {
              className: "hr-text",
              style: {
                clipPath: "inset(0 100% 0 0)",
                display: "block",
                margin: 0,
                padding: 0,
                fontSize: "inherit",
                fontFamily: "inherit",
                fontWeight: "inherit",
                letterSpacing: "inherit",
                lineHeight: "inherit",
                color: "inherit",
              },
            },
            line
          )}
          <div
            className="hr-bar pointer-events-none absolute inset-0"
            style={{
              background: resolvedColor,
              opacity: 0.2,
              transformOrigin:
                direction === "right" ? "left center" : "right center",
            }}
          />
        </div>
      ))}
    </div>
  );
}
