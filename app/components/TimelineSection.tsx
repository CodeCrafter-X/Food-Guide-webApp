"use client";
import { useI18n } from "./i18n";

export default function TimelineSection() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="timeline-section">
        <span className="hud-corner hud-corner-tl" aria-hidden="true"></span>
        <span className="hud-corner hud-corner-tr" aria-hidden="true"></span>
        <span className="hud-corner hud-corner-bl" aria-hidden="true"></span>
        <span className="hud-corner hud-corner-br" aria-hidden="true"></span>
        <div className="section-tag">{t("timelineTag")}</div>
        <h2>{t("timelineHeadline")}</h2>
        <p className="sub">The same model, three different outcomes — because rice, banana, and milk don&apos;t decay the same way.</p>
        <div className="timeline-track"><div className="timeline-decay"></div></div>
        <div className="timeline-stops">
          <div className="stop risk-low">
            <div className="stop-dot"></div>
            <div className="stop-food">Cooked rice</div>
            <div className="stop-status">LOW · consume by 2 PM</div>
          </div>
          <div className="stop risk-med">
            <div className="stop-dot"></div>
            <div className="stop-food">Tomato</div>
            <div className="stop-status">MEDIUM · 3 days left</div>
          </div>
          <div className="stop risk-high">
            <div className="stop-dot"></div>
            <div className="stop-food">Banana</div>
            <div className="stop-status">HIGH · consume within 12h</div>
          </div>
        </div>
      </div>
    </section>
  );
}
