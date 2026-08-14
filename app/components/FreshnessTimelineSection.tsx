"use client";
import { useI18n } from "./i18n";

const ROWS = [
  { food: "🍅 Tomato", days: "Day 2 of 5", pct: 40, from: "var(--leaf)", to: "var(--turmeric)", labels: ["Purchased", "Today", "Expiry"] },
  { food: "🍌 Banana", days: "Day 3 of 3.5", pct: 86, from: "var(--turmeric)", to: "var(--ripe)", labels: ["Purchased", "Today", "Expiry"] },
  { food: "🥛 Milk", days: "Day 4 of 7", pct: 57, from: "var(--leaf)", to: "var(--turmeric)", labels: ["Purchased", "Today", "Expiry"] },
  { food: "🍚 Cooked rice", days: "Hour 3 of 4", pct: 75, from: "var(--turmeric)", to: "var(--ripe)", labels: ["Cooked", "Now", "Unsafe"] },
];

export default function FreshnessTimelineSection() {
  const { t } = useI18n();
  return (
    <section className="section" id="freshness-timeline">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("ftimelineTag")}</div>
          <h2>{t("ftimelineHeadline")}</h2>
        </div>
        <div className="ftimeline-list">
          {ROWS.map((r) => (
            <div className="ftimeline-row" key={r.food}>
              <div className="ftimeline-head">
                <span className="ftimeline-food">{r.food}</span>
                <span className="ftimeline-days">{r.days}</span>
              </div>
              <div className="ftimeline-track">
                <div className="ftimeline-fill" style={{ width: `${r.pct}%`, background: `linear-gradient(90deg,${r.from},${r.to})` }}></div>
                <div className="ftimeline-marker" style={{ left: `${r.pct}%` }}></div>
              </div>
              <div className="ftimeline-labels">
                <span>{r.labels[0]}</span><span>{r.labels[1]}</span><span>{r.labels[2]}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
