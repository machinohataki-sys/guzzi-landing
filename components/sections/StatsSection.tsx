"use client";

import AnimatedContent from "@/components/reactbits/AnimatedContent";
import SpotlightCard from "@/components/reactbits/SpotlightCard";
import CountUp from "@/components/reactbits/CountUp";

interface StatCardData {
  readonly label: string;
  readonly value: number;
  readonly prefix: string;
  readonly suffix: string;
  readonly decimals: number;
  readonly description: string;
}

const stats: readonly StatCardData[] = [
  {
    label: "Total Devotion",
    value: 27600,
    prefix: "¥",
    suffix: "",
    decimals: 0,
    description: "你的漫展战绩",
  },
  {
    label: "记录次数",
    value: 342,
    prefix: "",
    suffix: "笔",
    decimals: 0,
    description: "每一笔都是逛展收获",
  },
  {
    label: "角色数",
    value: 18,
    prefix: "",
    suffix: "位",
    decimals: 0,
    description: "展位里的每一位",
  },
] as const;

const barData: readonly { name: string; percent: number; color: string }[] = [
  { name: "五条悟", percent: 85, color: "#60A5FA" },
  { name: "太宰治", percent: 62, color: "#A78BFA" },
  { name: "秦彻", percent: 48, color: "#F06060" },
  { name: "钟离", percent: 35, color: "#F59E0B" },
  { name: "银时", percent: 28, color: "#34D399" },
] as const;

export default function StatsSection() {
  return (
    <section className="section" style={{
      background: "linear-gradient(180deg, #140818 0%, #141008 15%, #0E0C06 85%, #10061A 100%)",
    }}>
      {/* Section divider line */}
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{
          background: "linear-gradient(90deg, transparent 10%, rgba(196,115,108,0.1) 50%, transparent 90%)",
        }}
      />

      <div className="section-inner">
        <AnimatedContent className="text-block mb-16">
          <p className="subtext mb-6">漫展战绩</p>
          <h2
            className="mb-6"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
            }}
          >
            你的漫展留下了什么？
            <br />
            <span style={{ color: "var(--text-dim)" }}>GUZZI替你记着</span>
          </h2>
          <p
            className="leading-relaxed"
            style={{ color: "var(--text-dim)", fontSize: "1.125rem" }}
          >
            角色排行 · 逛展日历 · 趋势图
            <br />
            不是冰冷的数字
            <br />
            是你和TA的故事线
          </p>
        </AnimatedContent>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {stats.map((stat, i) => (
            <AnimatedContent key={stat.label} delay={i * 150}>
              <div
                className="relative rounded-[20px] p-8"
                style={{
                  background: "rgba(243,236,228,0.04)",
                  border: "1px solid rgba(243,236,228,0.08)",
                  backdropFilter: "blur(24px) saturate(150%)",
                  WebkitBackdropFilter: "blur(24px) saturate(150%)",
                  boxShadow: "0 8px 32px rgba(0,0,0,0.3), 0 0 60px rgba(196,115,108,0.04)",
                }}
              >
                <p
                  className="text-xs uppercase tracking-widest mb-4"
                  style={{ color: "var(--text-dim)" }}
                >
                  {stat.label}
                </p>
                <p
                  className="text-4xl font-bold tracking-tight mb-3"
                  style={{
                    color: "var(--accent)",
                    fontFamily: "var(--font-display)",
                  }}
                >
                  <CountUp
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    duration={2500}
                  />
                </p>
                <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                  {stat.description}
                </p>
              </div>
            </AnimatedContent>
          ))}
        </div>

        <AnimatedContent delay={500} className="mt-16">
          <div
            className="relative rounded-[20px] p-8"
            style={{
              background: "rgba(243,236,228,0.04)",
              border: "1px solid rgba(243,236,228,0.08)",
              backdropFilter: "blur(24px) saturate(150%)",
              WebkitBackdropFilter: "blur(24px) saturate(150%)",
              boxShadow: "0 8px 32px rgba(0,0,0,0.3), 0 0 60px rgba(196,115,108,0.04)",
            }}
          >
            <p
              className="text-xs uppercase tracking-widest mb-6"
              style={{ color: "var(--text-dim)" }}
            >
              角色厨力分布
            </p>
            <div className="space-y-4">
              {barData.map((char) => (
                <BarRow key={char.name} {...char} />
              ))}
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}

function BarRow({
  name,
  percent,
  color,
}: {
  readonly name: string;
  readonly percent: number;
  readonly color: string;
}) {
  return (
    <div className="flex items-center gap-4">
      <span
        className="w-16 text-sm shrink-0"
        style={{ color: "var(--text-dim)" }}
      >
        {name}
      </span>
      <div
        className="flex-1 h-3 rounded-full overflow-hidden"
        style={{ background: "var(--card-bg)" }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${percent}%`,
            background: color,
            opacity: 0.6,
            transition: "width 1.5s cubic-bezier(0.65, 0.05, 0.0, 1)",
          }}
        />
      </div>
      <span className="w-10 text-right text-sm" style={{ color }}>
        {percent}%
      </span>
    </div>
  );
}
