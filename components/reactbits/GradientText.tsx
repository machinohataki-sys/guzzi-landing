"use client";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  from?: string;
  via?: string;
  to?: string;
}

export default function GradientText({
  children,
  className = "",
  from = "#C4736C",
  via = "#A78BFA",
  to = "#C4736C",
}: GradientTextProps) {
  return (
    <span
      className={className}
      style={{
        background: `linear-gradient(90deg, ${from}, ${via}, ${to})`,
        backgroundSize: "200% auto",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        animation: "gradient-flow 4s ease infinite",
        display: "inline-block",
      }}
    >
      {children}
    </span>
  );
}
