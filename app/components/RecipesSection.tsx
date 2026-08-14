"use client";
import { useI18n } from "./i18n";

const RECIPES = [
  { uses: "Uses: ripe bananas", h: "Banana smoothie", p: "Blend with yogurt and a spoon of honey — ready in 5 minutes, uses up fruit that's a day from spoiling." },
  { uses: "Uses: soft tomatoes", h: "Tomato curry", p: "Softening tomatoes cook down faster and taste sweeter — perfect for a quick kitchen curry base." },
  { uses: "Uses: leftover rice", h: "Vegetable fried rice", p: "Day-old rice plus whatever vegetables are expiring soon — one pan, one wok, nothing wasted." },
  { uses: "Uses: wilting spinach or mukunuwenna", h: "Green mallung", p: "Shredded leafy greens, grated coconut, and a squeeze of lime cooked down in minutes — the classic use-it-now Sri Lankan side." },
  { uses: "Uses: overripe mango", h: "Mango lassi", p: "Blend with yogurt, a little sugar, and cardamom — the softer the mango, the sweeter the lassi." },
  { uses: "Uses: soft carrots & onions", h: "Quick vegetable soup", p: "Root vegetables past their crunch are perfect simmered down — texture doesn't matter once it's blended." },
];

export default function RecipesSection() {
  const { t } = useI18n();
  return (
    <section className="section" id="recipes">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("recipesTag")}</div>
          <h2>{t("recipesHeadline")}</h2>
        </div>
        <div className="recipe-grid">
          {RECIPES.map((r) => (
            <div className="recipe-card" key={r.h}>
              <div className="recipe-uses">{r.uses}</div>
              <h3>{r.h}</h3>
              <p>{r.p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
