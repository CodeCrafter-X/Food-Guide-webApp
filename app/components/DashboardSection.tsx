"use client";
import { useI18n } from "./i18n";

export default function DashboardSection() {
  const { t } = useI18n();
  return (
    <section className="section" id="dashboard">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("dashTag")}</div>
          <h2>{t("dashHeadline")}</h2>
        </div>
        <div className="dash-mock">
          <span className="hud-corner hud-corner-tl" aria-hidden="true"></span>
          <span className="hud-corner hud-corner-tr" aria-hidden="true"></span>
          <span className="hud-corner hud-corner-bl" aria-hidden="true"></span>
          <span className="hud-corner hud-corner-br" aria-hidden="true"></span>
          <div className="dash-stats">
            <div className="dash-stat"><div className="num">1</div><div className="label">Items stored</div></div>
            <div className="dash-stat"><div className="num">8</div><div className="label">Expiring soon</div></div>
            <div className="dash-stat"><div className="num">2.3kg</div><div className="label">Waste saved <span style={{ opacity: 0.5 }}>(sample)</span></div></div>
            <div className="dash-stat"><div className="num">86%</div><div className="label">Freshness score <span style={{ opacity: 0.5 }}>(sample)</span></div></div>
          </div>
          <div className="dash-row">
            <div className="dash-food"><span className="food-dot" style={{ background: "var(--leaf)" }}></span>Cooked rice</div>
            <span className="risk-pill low">LOW · consume by 2 PM</span>
          </div>
          <div className="dash-row">
            <div className="dash-food"><span className="food-dot" style={{ background: "var(--turmeric)" }}></span>Tomato (1kg)</div>
            <span className="risk-pill med">MEDIUM · 3 days left</span>
          </div>
          <div className="dash-row">
            <div className="dash-food"><span className="food-dot" style={{ background: "var(--ripe)" }}></span>Banana (6)</div>
            <span className="risk-pill high">HIGH · 12h left</span>
          </div>
          <div className="dash-row">
            <div className="dash-food"><span className="food-dot" style={{ background: "var(--leaf)" }}></span>Milk (1L)</div>
            <span className="risk-pill low">LOW · 4 days left</span>
          </div>
        </div>
      </div>
    </section>
  );
}
