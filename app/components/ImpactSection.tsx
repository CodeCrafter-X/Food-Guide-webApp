"use client";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "./i18n";

function useCountUp(target: number, active: boolean, decimals = 0) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    let raf: number;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Number((target * eased).toFixed(decimals)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, decimals]);
  return value;
}

const STATS = [
  { target: 18400, suffix: "kg", prefix: "", label: "Food saved" },
  { target: 2100000, suffix: "", prefix: "Rs. ", label: "Money saved" },
  { target: 9200, suffix: "+", prefix: "", label: "Households" },
  { target: 94, suffix: "%", prefix: "", label: "Waste reduction" },
  { target: 7360, suffix: "kg", prefix: "", label: "CO₂ emissions prevented" },
];

const CATEGORIES = [
  { label: "🥬 Vegetables", pct: 38, color: "var(--leaf)" },
  { label: "🍎 Fruits", pct: 27, color: "var(--turmeric)" },
  { label: "🍚 Cooked food", pct: 19, color: "var(--ripe)" },
  { label: "🥛 Dairy", pct: 10, color: "var(--turmeric)" },
  { label: "🌾 Grains & bread", pct: 6, color: "#8B5E3C" },
];

export default function ImpactSection() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(true)),
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="section" id="impact" ref={ref}>
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("impactTag")}</div>
          <h2>{t("impactHeadline")}</h2>
        </div>
        <div className="impact-grid impact-grid-5">
          {STATS.map((s) => (
            <ImpactCard key={s.label} {...s} active={active} />
          ))}
        </div>

        <div className="waste-category-block">
          <div className="waste-category-head">
            <h3>Waste by category</h3>
            <span className="waste-category-compare">↓ 12% vs last week</span>
          </div>
          <div className="waste-category-bars">
            {CATEGORIES.map((c) => (
              <div className="wc-row" key={c.label}>
                <span className="wc-label">{c.label}</span>
                <div className="wc-track">
                  <div className="wc-fill" style={{ width: active ? `${c.pct}%` : "0%", background: c.color }}></div>
                </div>
                <span className="wc-val">{c.pct}%</span>
              </div>
            ))}
          </div>
          <div className="waste-category-note">
            Sample aggregate data across households — vegetables and fruit consistently make up the majority of avoidable waste, which is why the AI Food Scanner focuses there first.
          </div>
        </div>
      </div>
    </section>
  );
}

function ImpactCard({ target, suffix, prefix, label, active, decimal }: { target: number; suffix: string; prefix: string; label: string; active: boolean; decimal?: number }) {
  const val = useCountUp(target, active, decimal ?? 0);
  return (
    <div className="impact-card">
      <div className="impact-num">{prefix}{val.toLocaleString()}{suffix}</div>
      <div className="impact-label">{label}</div>
    </div>
  );
}
