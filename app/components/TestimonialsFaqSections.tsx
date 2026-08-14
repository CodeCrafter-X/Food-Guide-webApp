"use client";
import { useState } from "react";
import { useI18n } from "./i18n";

const TESTIMONIALS = [
  { quote: "I used to throw out half a bag of vegetables every week. Now I get a nudge before anything turns, and I've actually started cooking more.", name: "Priyanka", role: "Colombo", bg: "var(--leaf)", initial: "P" },
  { quote: "The Sinhala voice alerts are what sold me — my parents actually use it because it talks to them in their own language.", name: "Nirosh", role: "Kandy", bg: "var(--turmeric)", initial: "N" },
  { quote: "Family sharing mode stopped three separate trips to buy rice we already had. Small thing, but it adds up fast.", name: "Tharushi", role: "Galle", bg: "var(--ripe)", initial: "T" },
  { quote: "I run a small catering business, and the shelf-life predictions help me plan purchases so nothing sits in the walk-in past its window.", name: "Ravindu", role: "Negombo", bg: "var(--turmeric)", initial: "R" },
  { quote: "The local food database is what won me over — finally an app that knows what gotukola and murunga actually are, not just generic \"leafy greens.\"", name: "Dilani", role: "Jaffna", bg: "#8B5E3C", initial: "D" },
];

export function TestimonialsSection() {
  const { t } = useI18n();
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("testiTag")}</div>
          <h2>{t("testiHeadline")}</h2>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((p) => (
            <div className="testi-card" key={p.name}>
              <div className="testi-quote">{p.quote}</div>
              <div className="testi-person">
                <div className="testi-avatar" style={{ background: p.bg }}>{p.initial}</div>
                <div>
                  <div className="testi-name">{p.name}</div>
                  <div className="testi-role">{p.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  { q: "Does the scanner work on any fruit or vegetable?", a: "It works best on single, clearly visible items in good light — apples, bananas, tomatoes, leafy greens, and most common produce. Mixed or heavily packaged items are harder to read accurately." },
  { q: "Does my photo get uploaded anywhere?", a: "Your photo is sent securely to the AI model to be analyzed and is not stored afterward." },
  { q: "Which languages does the app support?", a: "English, Sinhala, and Tamil — across the interface, alerts, notifications, and the voice assistant. Spoken output depends on whether your device has a Sinhala or Tamil voice installed." },
  { q: "Can more than one family member use the same pantry?", a: "Yes — Family Sharing Mode gives every household member access to the same live inventory, so nobody buys something that's already stocked." },
  { q: "Is this a finished product or a prototype?", a: "This site is a working concept and demo — the AI Food Scanner is fully functional here, while other modules are shown as previews of the planned full build." },
];

export function FaqSection() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="section">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("faqTag")}</div>
          <h2>{t("faqHeadline")}</h2>
        </div>
        <div className="faq-list">
          {FAQS.map((f, i) => (
            <div className={`faq-item ${open === i ? "open" : ""}`} key={f.q}>
              <button className="faq-q" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <span>{f.q}</span>
                <span className="faq-icon">+</span>
              </button>
              <div className="faq-a" style={{ maxHeight: open === i ? 200 : 0 }}>
                <p>{f.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
