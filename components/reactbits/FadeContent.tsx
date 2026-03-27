"use client";

import { useEffect, useRef, useState } from "react";

interface FadeContentProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  blur?: number;
}

export default function FadeContent({
  children,
  className = "",
  delay = 0,
  blur = 8,
}: FadeContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        filter: isVisible ? "blur(0px)" : `blur(${blur}px)`,
        transition: `opacity 0.75s cubic-bezier(0.65, 0.05, 0.0, 1) ${delay}ms, filter 0.75s cubic-bezier(0.65, 0.05, 0.0, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
