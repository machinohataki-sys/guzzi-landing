"use client";

import HighlightReveal from "@/components/reactbits/HighlightReveal";
import FadeContent from "@/components/reactbits/FadeContent";

export default function StorySection() {
  return (
    <section
      className="section flex min-h-screen items-center"
      style={{
        background: "linear-gradient(180deg, #060C14 0%, #141008 15%, #100E06 85%, #1A0814 100%)",
      }}
    >
      {/* Section divider line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent 10%, rgba(196,115,108,0.1) 50%, transparent 90%)",
        }}
      />

      <div className="section-inner flex flex-col items-center text-center">
        {/* Giant GU text — no brown square, just text with opacity */}
        <FadeContent className="mb-16">
          <span
            className="block"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(6rem, 20vw, 16rem)",
              lineHeight: 0.85,
              letterSpacing: "-0.04em",
              fontWeight: 700,
              color: "var(--accent)",
              opacity: 0.15,
            }}
          >
            GU
          </span>
        </FadeContent>

        <div
          className="max-w-2xl"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            lineHeight: 1.8,
            letterSpacing: "-0.01em",
          }}
        >
          <HighlightReveal
            lines={[
              "GU是一只渡渡鸟 渡渡鸟灭绝了",
              "但在GUZZI里 它还活着 因为有人记得它 爱它 不肯让它消失",
              "就像你对你的推做的一样",
            ]}
            tag="p"
            className="mb-8"
          />
        </div>

        <FadeContent delay={400}>
          <p
            className="mt-12"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.25rem, 3vw, 2rem)",
              color: "var(--accent)",
              letterSpacing: "-0.01em",
            }}
          >
            记录就是对抗消失
          </p>
        </FadeContent>
      </div>
    </section>
  );
}
