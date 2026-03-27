"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GradientText from "@/components/reactbits/GradientText";
import StarBorder from "@/components/reactbits/StarBorder";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;

    const ctx = gsap.context(() => {
      gsap.to(content, {
        scale: 0.85,
        borderRadius: "24px",
        opacity: 0.92,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          pin: false,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "200vh" }}
    >
      <div className="sticky top-0 h-screen">
        <div
          ref={contentRef}
          className="relative flex h-full flex-col items-center justify-center overflow-hidden"
          style={{
            background:
              "linear-gradient(180deg, #12081A 0%, #12081A 15%, #0E0614 85%, #0E0614 100%)",
            transformOrigin: "center center",
            willChange: "transform, border-radius, opacity",
          }}
        >
          {/* Aurora background orbs */}
          <div className="pointer-events-none absolute inset-0">
            <div
              className="absolute left-1/2 top-[20%] h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40 blur-[120px]"
              style={{
                background:
                  "radial-gradient(circle, #C4736C 0%, transparent 70%)",
                animation:
                  "aurora-drift-1 12s ease-in-out infinite, breathe 8s ease-in-out infinite",
              }}
            />
            <div
              className="absolute left-[30%] top-[55%] h-[400px] w-[400px] rounded-full opacity-30 blur-[100px]"
              style={{
                background:
                  "radial-gradient(circle, #A78BFA 0%, transparent 70%)",
                animation:
                  "aurora-drift-2 15s ease-in-out infinite, breathe 10s ease-in-out infinite 2s",
              }}
            />
            <div
              className="absolute left-[65%] top-[35%] h-[350px] w-[350px] rounded-full opacity-25 blur-[90px]"
              style={{
                background:
                  "radial-gradient(circle, #F3ECE4 0%, transparent 70%)",
                animation:
                  "aurora-drift-3 18s ease-in-out infinite, breathe 12s ease-in-out infinite 4s",
              }}
            />
          </div>

          {/* Content — generous vertical spacing */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 text-center">
            {/* GU logo — heavier, with glow */}
            <span
              className="block"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "120px",
                fontWeight: 700,
                color: "var(--accent)",
                lineHeight: 1,
                letterSpacing: "0.2em",
                textShadow: "0 0 40px rgba(196,115,108,0.35), 0 0 80px rgba(196,115,108,0.15)",
                marginBottom: "4rem",
              }}
            >
              GU
            </span>

            {/* Headline — each line separated */}
            <h1
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                fontWeight: 600,
                color: "var(--text)",
              }}
            >
              <span className="block">一场永不落幕的</span>
              <span className="block" style={{ marginTop: "0.5rem" }}>线上漫展</span>
            </h1>

            {/* Gap between headline and subtitle */}
            <div style={{ height: "3rem" }} />

            {/* Subtitle */}
            <GradientText
              className="subtext"
              from="#C4736C"
              via="#A78BFA"
              to="#C4736C"
            >
              GUZZI — 你的展位，你的角色，你的漫展
            </GradientText>

            {/* Gap between subtitle lines */}
            <div style={{ height: "1rem" }} />

            {/* Subtitle2 */}
            <p
              style={{
                color: "var(--text-dim)",
                fontSize: "1.125rem",
                letterSpacing: "0.01em",
              }}
            >
              布置你的展位，看GUZZI慢慢变成TA的颜色
            </p>

            {/* Gap before CTA */}
            <div style={{ height: "4rem" }} />

            {/* CTA */}
            <StarBorder>进入我的漫展</StarBorder>
          </div>

          {/* Scroll indicator — pinned to bottom */}
          <div className="relative z-10 flex flex-col items-center gap-3 pb-10">
            <span
              className="text-xs tracking-widest uppercase"
              style={{ color: "var(--text-dim)" }}
            >
              Scroll
            </span>
            <div
              className="h-12 w-px"
              style={{
                background:
                  "linear-gradient(to bottom, var(--text-dim), transparent)",
                animation: "scroll-down 2s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
