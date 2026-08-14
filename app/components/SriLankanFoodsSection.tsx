"use client";
import { useState } from "react";
import { useI18n } from "./i18n";

const FOODS: Record<string, { emoji: string; name: string; storage: string; shelfLife: string; useItIn: string }> = {
  kos: { emoji: "🥭", name: "Jackfruit (Kos)", storage: "Keep whole at room temperature until it softens and smells sweet; refrigerate cut pieces wrapped tightly.", shelfLife: "3–5 days once cut", useItIn: "Kos curry or kos chips" },
  del: { emoji: "🍞", name: "Breadfruit (Del)", storage: "Store at room temperature; refrigerate only once ripe to slow further softening.", shelfLife: "2–4 days once ripe", useItIn: "Del curry" },
  gotukola: { emoji: "🌿", name: "Gotukola", storage: "Wrap loosely in a damp cloth and refrigerate — avoid sealed plastic, which speeds up wilting.", shelfLife: "2–3 days", useItIn: "Gotukola sambol" },
  mukunuwenna: { emoji: "🌿", name: "Mukunuwenna", storage: "Refrigerate unwashed in a paper bag; wash just before cooking.", shelfLife: "2–3 days", useItIn: "Mukunuwenna mallung" },
  kankun: { emoji: "🌿", name: "Kankun", storage: "Keep stems in a little water at room temp, or refrigerate loosely wrapped.", shelfLife: "2 days", useItIn: "Kankun theldala" },
  murunga: { emoji: "🌳", name: "Murunga", storage: "Refrigerate in a perforated bag; leaves separately from pods.", shelfLife: "3–4 days", useItIn: "Murunga leaf curry" },
  polos: { emoji: "🥒", name: "Polos (young jackfruit)", storage: "Refrigerate once cut — the exposed flesh oxidizes and browns quickly at room temperature.", shelfLife: "2–3 days once cut", useItIn: "Polos curry — a classic Sri Lankan \"meat substitute\" curry." },
  ambulBanana: { emoji: "🍌", name: "Ambul banana", storage: "Keep at room temperature away from direct sun until ripe.", shelfLife: "4–6 days", useItIn: "Eaten fresh or in curries" },
  divul: { emoji: "🍈", name: "Wood apple (Divul)", storage: "Store at room temperature — the hard shell keeps the pulp fine for weeks.", shelfLife: "2–3 weeks whole", useItIn: "Divul juice" },
  karapincha: { emoji: "🌿", name: "Curry leaves", storage: "Refrigerate in a dry container, or freeze for long-term storage.", shelfLife: "1–2 weeks refrigerated", useItIn: "Tempering (thel dala) for almost any curry" },
  pathola: { emoji: "🥒", name: "Snake gourd", storage: "Refrigerate in a perforated bag.", shelfLife: "4–5 days", useItIn: "Pathola curry" },
  aluKesel: { emoji: "🍌", name: "Ash plantain", storage: "Store at room temperature until use; peel just before cooking to avoid browning.", shelfLife: "3–5 days", useItIn: "Ala kesel curry" },
};

export default function SriLankanFoodsSection() {
  const { t } = useI18n();
  const [active, setActive] = useState<string | null>(null);
  const food = active ? FOODS[active] : null;

  return (
    <section className="section" id="sri-lankan-foods">
      <div className="local-shell">
        <div className="section-tag">{t("localTag")}</div>
        <h2>{t("localHeadline")}</h2>
        <p className="sub">Storage methods, shelf life, and a use-it-up recipe for each — tap a food to see the details.</p>
        <div className="local-food-grid">
          {Object.entries(FOODS).map(([key, f]) => (
            <button
              key={key}
              className={`local-food-card ${active === key ? "active" : ""}`}
              onClick={() => setActive(key === active ? null : key)}
            >
              <span className="lf-emoji">{f.emoji}</span>
              <span className="lf-name">{f.name}</span>
            </button>
          ))}
        </div>
        {food && (
          <div className="local-food-detail" style={{ display: "block" }}>
            <div className="lf-detail-title">{food.name}</div>
            <div className="lf-detail-row"><span className="lf-detail-label">Storage</span><span className="lf-detail-val">{food.storage}</span></div>
            <div className="lf-detail-row"><span className="lf-detail-label">Shelf life</span><span className="lf-detail-val">{food.shelfLife}</span></div>
            <div className="lf-detail-row"><span className="lf-detail-label">Use it in</span><span className="lf-detail-val">{food.useItIn}</span></div>
          </div>
        )}
      </div>
    </section>
  );
}
