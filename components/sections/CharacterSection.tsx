"use client";

import { useEffect, useRef, useState } from "react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";

interface CharacterData {
  readonly id: string;
  readonly name: string;
  readonly nameEn: string;
  readonly amount: string;
  readonly accent: string;
  readonly bg: string;
  readonly bgEnd: string;
}

const characters: readonly CharacterData[] = [
  {
    id: "gojo",
    name: "五条悟",
    nameEn: "Gojo Satoru",
    amount: "¥12,847",
    accent: "#60A5FA",
    bg: "#060B18",
    bgEnd: "#0A1228",
  },
  {
    id: "dazai",
    name: "太宰治",
    nameEn: "Dazai Osamu",
    amount: "¥8,234",
    accent: "#A78BFA",
    bg: "#0C0618",
    bgEnd: "#140D25",
  },
  {
    id: "qinche",
    name: "秦彻",
    nameEn: "Qin Che",
    amount: "¥6,519",
    accent: "#F06060",
    bg: "#180808",
    bgEnd: "#221010",
  },
] as const;

export default function CharacterSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const active = characters[activeIndex];

  const startAutoPlay = () => {
    stopAutoPlay();
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % characters.length);
    }, 3000);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoPlay();
    return stopAutoPlay;
  }, []);

  const handleSelect = (i: number) => {
    setActiveIndex(i);
    startAutoPlay();
  };

  return (
    <section
      className="section relative"
      style={{
        background: `linear-gradient(180deg, ${active.bg} 0%, ${active.bgEnd} 100%)`,
        transition: "background 1.2s cubic-bezier(0.65, 0.05, 0.0, 1)",
      }}
    >
      {/* Section divider line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none z-10"
        style={{
          background: "linear-gradient(90deg, transparent 10%, rgba(196,115,108,0.1) 50%, transparent 90%)",
        }}
      />

      {/* Glow orb that changes color with character */}
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          style={{
            position: "absolute",
            top: "20%",
            right: "10%",
            width: "500px",
            height: "500px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${active.accent}15, transparent 70%)`,
            filter: "blur(60px)",
            transition: "all 1.2s cubic-bezier(0.65, 0.05, 0.0, 1)",
            animation: "aurora-drift-1 12s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "10%",
            left: "15%",
            width: "400px",
            height: "400px",
            borderRadius: "50%",
            background: `radial-gradient(circle, ${active.accent}0A, transparent 60%)`,
            filter: "blur(40px)",
            transition: "all 1.2s cubic-bezier(0.65, 0.05, 0.0, 1)",
            animation: "aurora-drift-2 10s ease-in-out infinite",
          }}
        />
      </div>

      <div className="section-inner relative z-10">
        <div className="flex flex-col items-center gap-16 md:flex-row md:justify-between">
          {/* Text side */}
          <AnimatedContent className="text-block order-2 md:order-1">
            <p className="subtext mb-6">展位体验</p>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
                marginBottom: "2rem",
              }}
            >
              你最爱的角色
              <br />
              <span style={{ color: "var(--text-dim)" }}>
                会&ldquo;住进&rdquo;你的展位
              </span>
            </h2>
            <p
              className="leading-relaxed mb-8"
              style={{ color: "var(--text-dim)", fontSize: "1.125rem", lineHeight: 1.8 }}
            >
              配色、背景、氛围——
              <br />
              全部随着你的收藏自动变化
              <br />
              <br />
              不是换皮肤
              <br />
              是TA在认领你的展位
            </p>

            <div className="flex gap-3">
              {characters.map((char, i) => (
                <button
                  key={char.id}
                  onClick={() => handleSelect(i)}
                  className="relative rounded-full px-5 py-2.5 text-sm font-medium overflow-hidden"
                  style={{
                    background: i === activeIndex ? `${char.accent}18` : "transparent",
                    border: `1px solid ${i === activeIndex ? `${char.accent}60` : "rgba(243,236,228,0.08)"}`,
                    color: i === activeIndex ? char.accent : "var(--text-dim)",
                    transition: "all 0.75s cubic-bezier(0.65, 0.05, 0.0, 1)",
                  }}
                >
                  <span className="relative z-10">{char.name}</span>
                </button>
              ))}
            </div>
          </AnimatedContent>

          {/* Phone mockup */}
          <AnimatedContent className="order-1 md:order-2" delay={200}>
            <div
              className="phone-mockup relative flex flex-col"
              style={{
                borderColor: `${active.accent}25`,
                boxShadow: `0 0 0 1px ${active.accent}08, 0 30px 60px rgba(0,0,0,0.6), 0 0 120px ${active.accent}08`,
                transition: "all 1.2s cubic-bezier(0.65, 0.05, 0.0, 1)",
              }}
            >
              <div
                className="flex h-full flex-col p-6 pt-10"
                style={{
                  background: `linear-gradient(180deg, ${active.accent}06 0%, transparent 60%)`,
                  transition: "all 1.2s cubic-bezier(0.65, 0.05, 0.0, 1)",
                }}
              >
                <div
                  className="mb-8 flex items-center justify-between text-xs"
                  style={{ color: "var(--text-dim)" }}
                >
                  <span>9:41</span>
                  <span>GUZZI</span>
                  <span>100%</span>
                </div>

                <div
                  className="mb-6 rounded-2xl p-5"
                  style={{
                    background: `${active.accent}0C`,
                    border: `1px solid ${active.accent}18`,
                    transition: "all 1.2s cubic-bezier(0.65, 0.05, 0.0, 1)",
                  }}
                >
                  <p className="mb-1 text-xs" style={{ color: "var(--text-dim)" }}>
                    我的展位主角
                  </p>
                  <p
                    className="text-xl font-semibold"
                    style={{
                      color: active.accent,
                      fontFamily: "var(--font-display)",
                      transition: "color 1.2s cubic-bezier(0.65, 0.05, 0.0, 1)",
                    }}
                  >
                    {active.name}
                  </p>
                  <p className="text-xs mt-1" style={{ color: "var(--text-dim)" }}>
                    {active.nameEn}
                  </p>
                </div>

                <div className="mb-6 text-center">
                  <p className="text-xs mb-2" style={{ color: "var(--text-dim)" }}>
                    Total Devotion
                  </p>
                  <p
                    className="text-3xl font-bold tracking-tight"
                    style={{
                      color: active.accent,
                      fontFamily: "var(--font-display)",
                      transition: "color 1.2s cubic-bezier(0.65, 0.05, 0.0, 1)",
                    }}
                  >
                    {active.amount}
                  </p>
                </div>

                <div className="mt-auto flex items-end gap-2 h-16">
                  {[0.4, 0.6, 0.3, 0.8, 0.5, 0.7, 0.9].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t"
                      style={{
                        height: `${h * 100}%`,
                        background: `${active.accent}${i === 6 ? "50" : "20"}`,
                        transition: "all 1.2s cubic-bezier(0.65, 0.05, 0.0, 1)",
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </AnimatedContent>
        </div>
      </div>
    </section>
  );
}
