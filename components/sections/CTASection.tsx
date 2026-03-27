"use client";

import BlurText from "@/components/reactbits/BlurText";
import StarBorder from "@/components/reactbits/StarBorder";
import AnimatedContent from "@/components/reactbits/AnimatedContent";

export default function CTASection() {
  return (
    <section
      className="section flex min-h-[60vh] items-center justify-center"
      style={{
        background: "linear-gradient(180deg, #100E06 0%, #1A0814 15%, #14060E 85%, #080808 100%)",
      }}
    >
      {/* Section divider line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent 10%, rgba(196,115,108,0.1) 50%, transparent 90%)",
        }}
      />

      <div className="section-inner text-center flex flex-col items-center">
        <BlurText
          text="准备好了吗？"
          className="headline mb-6"
          delay={0}
          staggerDelay={80}
        />

        <AnimatedContent delay={200}>
          <p
            className="mb-12"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.25rem, 3vw, 2rem)",
              color: "var(--text-dim)",
              lineHeight: 1.4,
            }}
          >
            布置你的第一个展位
            <br />
            让GUZZI变成TA的颜色
          </p>
        </AnimatedContent>

        <AnimatedContent delay={400} className="mb-12">
          <StarBorder>进入我的漫展</StarBorder>
        </AnimatedContent>

        <AnimatedContent delay={600}>
          <div className="flex flex-wrap justify-center gap-4">
            <span
              className="rounded-full px-5 py-2.5 text-sm"
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                color: "var(--text-dim)",
              }}
            >
              iOS App Store · Coming Soon
            </span>
            <span
              className="rounded-full px-5 py-2.5 text-sm"
              style={{
                background: "var(--card-bg)",
                border: "1px solid var(--card-border)",
                color: "var(--text-dim)",
              }}
            >
              Google Play · Coming Soon
            </span>
          </div>
        </AnimatedContent>

        <AnimatedContent delay={800}>
          <div className="mt-10 flex gap-6">
            {["小红书", "微博", "B站"].map((platform) => (
              <a
                key={platform}
                href="#"
                className="text-sm"
                style={{
                  color: "var(--text-dim)",
                  transition:
                    "all 0.75s cubic-bezier(0.65, 0.05, 0.0, 1)",
                }}
              >
                {platform}
              </a>
            ))}
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
