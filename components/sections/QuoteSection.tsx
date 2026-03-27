"use client";

import HighlightReveal from "@/components/reactbits/HighlightReveal";
import FadeContent from "@/components/reactbits/FadeContent";

export default function QuoteSection() {
  return (
    <section
      className="section flex items-center justify-center"
      style={{
        background: "linear-gradient(180deg, #0E0C06 0%, #10061A 15%, #0C0414 85%, #081018 100%)",
        minHeight: "90vh",
      }}
    >
      {/* Section divider line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent 10%, rgba(196,115,108,0.1) 50%, transparent 90%)",
        }}
      />

      <div
        className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(196,115,108,0.08), transparent 70%)",
        }}
      />

      <div className="relative z-10 section-inner text-center max-w-4xl mx-auto px-6">
        <div
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 6vw, 5rem)",
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          <HighlightReveal
            lines={[
              "\u201C我不是在记账",
              "我是在布置我的漫展展位\u201D",
            ]}
            tag="p"
          />
        </div>
        <FadeContent delay={300}>
          <p
            className="mt-8 text-sm tracking-widest"
            style={{ color: "var(--text-dim)" }}
          >
            —— 一位GUZZI内测用户
          </p>
        </FadeContent>
      </div>
    </section>
  );
}
