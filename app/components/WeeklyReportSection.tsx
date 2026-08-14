"use client";
import { useState } from "react";
import { useI18n } from "./i18n";

export default function WeeklyReportSection() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);

  return (
    <section className="section" id="weekly-report">
      <div className="wrap">
        <div className="section-head" style={{ textAlign: "center", margin: "0 auto 40px" }}>
          <div className="section-tag">{t("reportTag")}</div>
          <h2>{t("reportHeadline")}</h2>
        </div>
        <div className="report-shell">
          <button className="report-generate-btn" onClick={() => setShow(true)}>📊 Generate this week&apos;s report</button>
          {show && (
            <div className="report-body show">
              <div className="report-stats">
                <div className="report-stat"><div className="num">6 items</div><div className="label">Foods saved</div></div>
                <div className="report-stat"><div className="num">1.4 kg</div><div className="label">Foods wasted</div></div>
                <div className="report-stat"><div className="num">Rs. 1850</div><div className="label">Money saved</div></div>
              </div>
              <div className="report-section">
                <h5>Suggested shopping list</h5>
                <ul className="report-list"><li>Milk</li><li>Eggs</li><li>Onions</li><li>Yogurt</li></ul>
              </div>
              <div className="report-section">
                <h5>Recipes for next week</h5>
                <ul className="report-list"><li>Banana smoothie</li><li>Tomato curry</li><li>Vegetable fried rice</li></ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
