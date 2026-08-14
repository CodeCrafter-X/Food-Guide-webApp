"use client";
import { useState } from "react";
import { useI18n } from "./i18n";

export function EmotionSection() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("emotionTag")}</div>
          <h2>{t("emotionHeadline")}</h2>
        </div>
        <div className="emotion-grid">
          <div className="emotion-card normal">
            <span className="em-emoji">✅</span>
            <h4>Normal reminder</h4>
            <p>Calm, low-key nudges — &quot;Fresh pick, good to buy or keep as is.&quot; No urgency, just information.</p>
          </div>
          <div className="emotion-card warning">
            <span className="em-emoji">⏱</span>
            <h4>Warning alert</h4>
            <p>Noticeably more direct — &quot;Quality is dropping, use within 24 hours&quot; — timed to still leave room to act.</p>
          </div>
          <div className="emotion-card critical">
            <span className="em-emoji">⚠️</span>
            <h4>Critical danger alert</h4>
            <p>Unmistakable and immediate — &quot;High spoilage risk, do not consume&quot; — for the moment hesitation isn&apos;t safe.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const WEATHER_SAMPLES = [
  { temp: "31°C", text: "Hot and humid today — cooked rice at room temperature will spoil roughly 40% faster than usual. Refrigerate within 1 hour instead of 2." },
  { temp: "27°C", text: "Mild conditions today — normal spoilage rates apply. Cooked rice is safe at room temperature for about 2 hours." },
  { temp: "34°C", text: "Very hot today — perishables spoil significantly faster. Move cooked food to the fridge within 30–45 minutes." },
];

export function WeatherSection() {
  const { t } = useI18n();
  const [result, setResult] = useState<string | null>(null);

  const check = () => {
    const sample = WEATHER_SAMPLES[Math.floor(Math.random() * WEATHER_SAMPLES.length)];
    setResult(`${sample.temp} — ${sample.text}`);
  };

  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("weatherTag")}</div>
          <h2>{t("weatherHeadline")}</h2>
        </div>
        <div className="weather-card">
          <p style={{ marginBottom: 14, color: "var(--ink-soft)", fontSize: 14.5 }}>
            Uses your device location and live weather to adjust how fast cooked rice spoils at room temperature.
          </p>
          <button className="weather-btn" onClick={check}>Check today&apos;s weather</button>
          {result && (
            <div className="weather-result show">
              <div className="weather-temp">{result.split(" — ")[0]}</div>
              <div>{result.split(" — ")[1]}</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const MORE = [
  { e: "🧊", h: "Smart Storage Guide", p: "After a scan, get the ideal storage method — e.g. mango at room temp until ripe, then refrigerate." },
  { e: "🍌", h: "Ripeness Detector", p: "Beyond fresh/spoiled — classifies fruit as Unripe, Ready to Eat, Overripe, or Spoiled." },
  { e: "📸", h: "Smart Receipt Scanner", p: "OCR-scans a supermarket receipt and adds every purchased item to the inventory automatically." },
  { e: "🥫", h: "Barcode Scanner", p: "Scan packaged food barcodes to pull product name, expiry date, and storage tips." },
  { e: "🤖", h: "AI Kitchen Chatbot", p: "Ask \"Can I eat this chicken?\" or \"How long can rice stay outside?\" and get an instant answer." },
  { e: "🎮", h: "Gamification", p: "Earn badges like Waste Warrior and Zero Waste Champion for cutting household food waste." },
  { e: "❤️", h: "Donate Instead of Waste", p: "Food that's still safe but close to expiry gets suggested for donation to nearby food banks." },
  { e: "🥗", h: "Nutrition Information", p: "Calories, vitamins, and health benefits shown alongside every scanned or logged item." },
  { e: "📷", h: "AI Meal Portion Estimator", p: "Photograph leftovers and the AI estimates quantity, servings, and safe storage time." },
  { e: "📅", h: "Meal Planner", p: "A weekly meal plan built from what's already in the kitchen, prioritizing what expires soonest." },
  { e: "📊", h: "Waste Analytics+", p: "Money saved, carbon footprint reduced, and most-wasted category — beyond the basic kg count." },
  { e: "👨‍👩‍👧", h: "Family Notifications", p: "Every household member gets pinged when something in the shared pantry is about to expire." },
];

export function MoreFeaturesSection() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("moreTag")}</div>
          <h2>{t("moreHeadline")}</h2>
        </div>
        <div className="more-grid">
          {MORE.map((m) => (
            <div className="more-card" key={m.h}>
              <span className="em-emoji">{m.e}</span>
              <h4>{m.h}</h4>
              <p>{m.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
