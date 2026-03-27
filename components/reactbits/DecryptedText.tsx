"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface DecryptedTextProps {
  readonly text: string;
  readonly className?: string;
  readonly speed?: number;
  readonly characters?: string;
}

const DEFAULT_CHARS =
  "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";

export default function DecryptedText({
  text,
  className = "",
  speed = 50,
  characters = DEFAULT_CHARS,
}: DecryptedTextProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [displayText, setDisplayText] = useState(text.replace(/[^\s]/g, " "));
  const [hasStarted, setHasStarted] = useState(false);

  const decrypt = useCallback(() => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplayText(
        text
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) return text[index];
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(interval);
      }

      iteration += 0.5;
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed, characters]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true);
          decrypt();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted, decrypt]);

  return (
    <span ref={ref} className={className}>
      {displayText}
    </span>
  );
}
