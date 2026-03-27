"use client";

import { useEffect, useRef, useState, type ElementType } from "react";

interface BlurTextProps {
  readonly text: string;
  readonly className?: string;
  readonly delay?: number;
  readonly staggerDelay?: number;
  readonly as?: ElementType;
}

export default function BlurText({
  text,
  className = "",
  delay = 0,
  staggerDelay = 40,
  as: Tag = "span",
}: BlurTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <div ref={containerRef} className={className}>
      {words.map((word, i) => (
        <Tag
          key={`${word}-${i}`}
          style={{
            display: "inline-block",
            filter: isVisible ? "blur(0px)" : "blur(8px)",
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(15px)",
            transition: `filter 0.6s cubic-bezier(0.65, 0.05, 0.0, 1), opacity 0.6s cubic-bezier(0.65, 0.05, 0.0, 1), transform 0.6s cubic-bezier(0.65, 0.05, 0.0, 1)`,
            transitionDelay: isVisible ? `${delay + i * staggerDelay}ms` : "0ms",
            marginRight: "0.3em",
          }}
        >
          {word}
        </Tag>
      ))}
    </div>
  );
}
