"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedContentProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
}

export default function AnimatedContent({
  children,
  className = "",
  delay = 0,
  direction = "up",
  distance = 40,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const transformMap = {
    up: `translateY(${distance}px)`,
    down: `translateY(-${distance}px)`,
    left: `translateX(${distance}px)`,
    right: `translateX(-${distance}px)`,
  };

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
        transform: isVisible ? "none" : transformMap[direction],
        transition: `opacity 0.75s cubic-bezier(0.65, 0.05, 0.0, 1) ${delay}ms, transform 0.75s cubic-bezier(0.65, 0.05, 0.0, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
