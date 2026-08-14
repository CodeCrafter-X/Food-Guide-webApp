"use client";
import { useI18n } from "./i18n";

const FEATURES = [
  { n: "01", h: "AI Food Scanner", p: "Scans fruits and vegetables using the camera, analyzes freshness, ripeness, and quality, and gives a Buy / Use Soon / Avoid recommendation on the spot." },
  { n: "02", h: "Smart Pantry Tracker", p: "Tracks stored and cooked food items, recording cooking or purchase time and storage type for every entry." },
  { n: "03", h: "Pre-Spoilage Alert System", p: "Predicts food spoilage time and sends alerts 1–2 hours before food becomes unsafe to eat." },
  { n: "04", h: "Smart Recipe Suggestion System", p: "Suggests recipes based on what's already in the pantry, helping ingredients get used before they turn." },
  { n: "05", h: "Smart Shopping List Manager", p: "Auto-generates a grocery list and removes items you already have, so nothing gets bought twice." },
  { n: "06", h: "Food Waste Tracking System", p: "Tracks wasted food items over time and rolls them up into monthly waste reports." },
  { n: "07", h: "Emotion-Based Smart Notifications", p: "Three alert tiers — normal reminders, warning alerts, and critical danger alerts — each with tone and emojis matched to urgency." },
  { n: "08", h: "Family Sharing Mode", p: "Shared access for household members over the same pantry, so nobody buys what's already in the fridge." },
  { n: "09", h: "Multi-Language Support", p: "English, Sinhala, and Tamil, switchable anytime in settings — every alert, notification, and UI label is localized." },
];

export default function FeaturesGrid() {
  const { t } = useI18n();
  return (
    <section className="section" id="how">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("featuresTag")}</div>
          <h2>{t("featuresHeadline")}</h2>
        </div>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.n}>
              <span className="feature-num">{f.n}</span>
              <h3>{f.h}</h3>
              <p>{f.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
