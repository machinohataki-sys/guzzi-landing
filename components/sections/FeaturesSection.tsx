"use client";

import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";

interface FeatureCardData {
  readonly emoji: string;
  readonly title: string;
  readonly description: string;
}

const features: readonly FeatureCardData[] = [
  {
    emoji: "🎨",
    title: "展位配色微调",
    description: "给TA的颜色，你说了算",
  },
  {
    emoji: "📸",
    title: "收藏照片记录",
    description: "每一件战利品都值得被记住",
  },
  {
    emoji: "📊",
    title: "漫展战绩报告",
    description: "花了多少？排第几？一目了然",
  },
  {
    emoji: "🌙",
    title: "深色沉浸体验",
    description: "为你的角色打造的暗色展位",
  },
  {
    emoji: "🌏",
    title: "中英双语",
    description: "Chinese + English",
  },
  {
    emoji: "🔒",
    title: "数据本地存储",
    description: "你的展位只有你知道",
  },
] as const;

export default function FeaturesSection() {
  return (
    <section
      className="section"
      style={{
        background: "linear-gradient(180deg, #0C0414 0%, #081018 15%, #060C14 85%, #141008 100%)",
      }}
    >
      {/* Section divider line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent 10%, rgba(196,115,108,0.1) 50%, transparent 90%)",
        }}
      />

      <div className="section-inner">
        <AnimatedContent className="text-center mb-16">
          <p className="subtext mb-4">展位功能</p>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            每个细节都是为你设计
          </h2>
        </AnimatedContent>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 max-w-4xl mx-auto">
          {features.map((feature, i) => (
            <AnimatedContent key={feature.title} delay={i * 100}>
              <SpotlightCard className="h-full">
                <div className="p-8" style={{ minHeight: "180px" }}>
                  <span className="mb-4 block" style={{ fontSize: "2rem" }}>{feature.emoji}</span>
                  <h3
                    className="mb-3 font-semibold"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "1.125rem",
                    }}
                  >
                    {feature.title}
                  </h3>
                  <p
                    className="leading-relaxed"
                    style={{
                      color: "var(--text-dim)",
                      fontSize: "0.9375rem",
                    }}
                  >
                    {feature.description}
                  </p>
                </div>
              </SpotlightCard>
            </AnimatedContent>
          ))}
        </div>
      </div>
    </section>
  );
}
