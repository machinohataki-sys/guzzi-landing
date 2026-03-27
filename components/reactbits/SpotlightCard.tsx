"use client";

import { useRef, useState, useCallback, type ReactNode } from "react";

interface SpotlightCardProps {
  readonly children: ReactNode;
  readonly className?: string;
  readonly spotlightColor?: string;
}

export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(196, 115, 108, 0.08)",
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      setPosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      });
    },
    []
  );

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        borderRadius: "20px",
        border: "1px solid var(--card-border)",
        backgroundColor: "var(--card-bg)",
        backdropFilter: "blur(24px) saturate(150%)",
        WebkitBackdropFilter: "blur(24px) saturate(150%)",
        transition: "all 0.75s cubic-bezier(0.65, 0.05, 0.0, 1)",
        transform: isHovering ? "translateY(-2px)" : "translateY(0)",
        boxShadow: isHovering
          ? "0 8px 32px rgba(196, 115, 108, 0.06)"
          : "none",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: isHovering ? 1 : 0,
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 60%)`,
          transition: "opacity 0.5s cubic-bezier(0.65, 0.05, 0.0, 1)",
        }}
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
