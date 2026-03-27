"use client";

import type { ReactNode } from "react";

interface PhoneMockupProps {
  readonly children: ReactNode;
  readonly accentColor?: string;
  readonly className?: string;
}

export default function PhoneMockup({
  children,
  accentColor = "var(--accent)",
  className = "",
}: PhoneMockupProps) {
  return (
    <div
      className={`phone-mockup relative flex flex-col ${className}`}
      style={{
        borderColor: `color-mix(in srgb, ${accentColor} 20%, transparent)`,
        boxShadow: `0 0 0 1px color-mix(in srgb, ${accentColor} 6%, transparent), 0 25px 50px rgba(0,0,0,0.5), 0 0 100px color-mix(in srgb, ${accentColor} 6%, transparent)`,
      }}
    >
      {children}
    </div>
  );
}
