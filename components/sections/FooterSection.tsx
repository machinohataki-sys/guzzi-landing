"use client";

export default function FooterSection() {
  return (
    <footer
      className="py-12 px-6"
      style={{
        background: "linear-gradient(180deg, #080808 0%, #060606 100%)",
        borderTop: "1px solid rgba(243, 236, 228, 0.05)",
      }}
    >
      <div className="section-inner flex flex-col items-center gap-4 text-center">
        <p
          className="text-sm font-medium tracking-wider"
          style={{
            fontFamily: "var(--font-display)",
            color: "var(--text-dim)",
          }}
        >
          GUZZI · 永不落幕的线上漫展
        </p>
        <p className="text-xs" style={{ color: "var(--text-dim)", opacity: 0.5 }}>
          &copy; 2026 GUZZI · 隐私政策 · 用户协议
        </p>
      </div>
    </footer>
  );
}
