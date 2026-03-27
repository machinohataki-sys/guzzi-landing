"use client";

import AnimatedContent from "@/components/reactbits/AnimatedContent";
import FadeContent from "@/components/reactbits/FadeContent";
import HighlightReveal from "@/components/reactbits/HighlightReveal";

export default function RecordSection() {
  return (
    <section
      className="section"
      style={{
        background: "linear-gradient(180deg, #0E0614 0%, #1A0C14 15%, #140818 85%, #141008 100%)",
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
        <div className="flex flex-col items-center gap-16 md:flex-row md:justify-between">
          {/* Phone mockup — stylized, polished interior */}
          <AnimatedContent className="order-1 flex justify-center md:w-1/2">
            <div className="phone-mockup flex flex-col">
              <div className="flex h-full flex-col p-6 pt-10">
                {/* Status bar */}
                <div className="mb-6 flex items-center justify-between text-xs" style={{ color: "var(--text-dim)" }}>
                  <span>9:41</span>
                  <span style={{ letterSpacing: "0.05em" }}>GUZZI</span>
                  <span style={{ opacity: 0.5 }}>...</span>
                </div>

                {/* Stylized content — not a real form */}
                <div className="flex flex-1 flex-col items-center justify-center gap-6">
                  {/* Character name chip */}
                  <div
                    className="flex items-center gap-2 rounded-full px-5 py-2"
                    style={{
                      background: "rgba(96,165,250,0.08)",
                      border: "1px solid rgba(96,165,250,0.15)",
                      backdropFilter: "blur(12px)",
                    }}
                  >
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ background: "#60A5FA" }}
                    />
                    <span
                      className="text-sm"
                      style={{ color: "rgba(243,236,228,0.8)", letterSpacing: "0.05em" }}
                    >
                      五条悟
                    </span>
                  </div>

                  {/* Large display amount */}
                  <div className="text-center">
                    <span
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "3.5rem",
                        fontWeight: 300,
                        color: "var(--text)",
                        letterSpacing: "-0.02em",
                        lineHeight: 1,
                      }}
                    >
                      <span style={{ color: "rgba(243,236,228,0.4)", fontSize: "1.5rem", marginRight: "4px" }}>¥</span>
                      128
                    </span>
                  </div>

                  {/* Category pills */}
                  <div className="flex items-center gap-2">
                    {["吧唧", "立牌", "色纸"].map((cat, i) => (
                      <span key={cat} className="flex items-center gap-1">
                        <span
                          className="text-xs"
                          style={{
                            color: i === 0 ? "rgba(196,115,108,0.8)" : "var(--text-dim)",
                            letterSpacing: "0.05em",
                          }}
                        >
                          {cat}
                        </span>
                        {i < 2 && (
                          <span
                            className="inline-block h-0.5 w-0.5 rounded-full mx-1"
                            style={{ background: "var(--text-dim)" }}
                          />
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Glass card summary */}
                  <div
                    className="w-full rounded-2xl p-4"
                    style={{
                      background: "rgba(243,236,228,0.03)",
                      border: "1px solid rgba(243,236,228,0.06)",
                      backdropFilter: "blur(16px)",
                    }}
                  >
                    <div className="flex justify-between text-xs" style={{ color: "var(--text-dim)" }}>
                      <span>本月逛展收获</span>
                      <span style={{ color: "rgba(96,165,250,0.7)" }}>¥2,340</span>
                    </div>
                    <div className="mt-3 h-1 w-full rounded-full overflow-hidden" style={{ background: "rgba(243,236,228,0.04)" }}>
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: "65%",
                          background: "linear-gradient(90deg, #60A5FA, #A78BFA)",
                          opacity: 0.5,
                        }}
                      />
                    </div>
                  </div>

                  {/* Gradient accent button */}
                  <div
                    className="w-full rounded-xl py-3 text-center text-sm font-medium"
                    style={{
                      background: "linear-gradient(135deg, var(--accent), #A78BFA)",
                      color: "var(--bg)",
                      letterSpacing: "0.05em",
                    }}
                  >
                    记下这笔
                  </div>
                </div>
              </div>
            </div>
          </AnimatedContent>

          {/* Text */}
          <div className="order-2 text-block md:w-1/2">
            <div
              className="mb-8"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(2rem, 5vw, 3.5rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              <HighlightReveal
                lines={["逛展收获", "10秒记录"]}
                tag="h2"
              />
            </div>

            <FadeContent delay={200}>
              <p
                className="leading-relaxed mb-6"
                style={{ color: "var(--text-dim)", fontSize: "1.125rem" }}
              >
                选角色 → 输金额 → 展位更新
                <br />
                没有表格，没有分类纠结
                <br />
                就像发了条朋友圈一样轻松
              </p>
            </FadeContent>

            <FadeContent delay={400}>
              <p className="text-sm" style={{ color: "var(--text-dim)" }}>
                支持吧唧 / 立牌 / 色纸 / 手办 / 自定义分类
              </p>
            </FadeContent>
          </div>
        </div>
      </div>
    </section>
  );
}
