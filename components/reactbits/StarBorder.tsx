"use client";

import { type ReactNode } from "react";

interface StarBorderProps {
  children: ReactNode;
  className?: string;
  color?: string;
  speed?: string;
  onClick?: () => void;
}

export default function StarBorder({
  children,
  className = "",
  color = "var(--accent)",
  speed = "4s",
  onClick,
}: StarBorderProps) {
  return (
    <button
      className={`relative inline-flex items-center justify-center overflow-hidden rounded-full ${className}`}
      style={{
        padding: "1px",
      }}
      onClick={onClick}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `conic-gradient(from 0deg, transparent 0%, ${color} 10%, transparent 20%, transparent 100%)`,
          animation: `star-rotate ${speed} linear infinite`,
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `conic-gradient(from 180deg, transparent 0%, ${color} 10%, transparent 20%, transparent 100%)`,
          animation: `star-rotate ${speed} linear infinite`,
        }}
      />
      <div
        className="relative z-10 flex items-center justify-center rounded-full px-8 py-4"
        style={{
          background: "var(--bg)",
        }}
      >
        <span
          className="font-medium tracking-wide"
          style={{
            fontFamily: "var(--font-body)",
            color: "var(--text)",
            fontSize: "1rem",
          }}
        >
          {children}
        </span>
      </div>
    </button>
  );
}
