"use client";
import { useI18n } from "./i18n";

export default function LanguageSection() {
  const { t } = useI18n();
  return (
    <section className="section" id="language">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("langTag")}</div>
          <h2>{t("langHeadline")}</h2>
        </div>
        <div className="lang-showcase" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
          <div className="lang-card" style={{ background: "var(--paper-dim)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: 28 }}>
            <div className="flag-label">English</div>
            <div className="phrase">Fresh Food</div>
            <div className="translit">Interface default</div>
          </div>
          <div className="lang-card" style={{ background: "var(--paper-dim)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: 28 }}>
            <div className="flag-label">Sinhala</div>
            <div className="phrase si">නැවුම් ආහාර</div>
            <div className="translit">Nævum āhāra</div>
          </div>
          <div className="lang-card" style={{ background: "var(--paper-dim)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 18, padding: 28 }}>
            <div className="flag-label">Tamil</div>
            <div className="phrase ta">புதிய உணவு</div>
            <div className="translit">Putiya uṇavu</div>
          </div>
        </div>
      </div>
    </section>
  );
}
