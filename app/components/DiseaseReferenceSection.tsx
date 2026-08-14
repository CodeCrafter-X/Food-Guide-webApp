"use client";
import { useI18n } from "./i18n";

const DISEASES = [
  { name: "Anthracnose", type: "fungal", affects: "Mango, papaya, banana, chili", symptom: "Dark, sunken, circular spots that spread and merge as the fruit ripens — very common on mango in humid storage." },
  { name: "Powdery Mildew", type: "fungal", affects: "Pumpkin, cucumber, bitter gourd", symptom: "A white, powdery coating across leaves and skin — spreads fast in warm, dry conditions." },
  { name: "Blossom End Rot", type: "physiological", affects: "Tomato, capsicum", symptom: "A dark, leathery, sunken patch at the base of the fruit — caused by calcium deficiency and irregular watering, not a pathogen." },
  { name: "Bacterial Soft Rot", type: "bacterial", affects: "Potato, carrot, cabbage, onion", symptom: "Water-soaked, mushy tissue with a distinct foul smell — spreads quickly to neighbouring produce in storage." },
  { name: "Black Spot", type: "fungal", affects: "Banana, citrus, guava", symptom: "Small dark lesions on the peel that enlarge over time — usually cosmetic at first but a sign of accelerating decay." },
  { name: "Downy Mildew", type: "fungal", affects: "Gotukola, mukunuwenna, leafy greens", symptom: "Yellow patches on top of leaves with a fuzzy grey-purple growth underneath — thrives in damp storage bags." },
  { name: "Late Blight", type: "fungal", affects: "Potato, tomato", symptom: "Dark, greasy-looking patches that spread rapidly in cool, damp storage — can turn a whole batch within days." },
  { name: "Fusarium Wilt", type: "fungal", affects: "Tomato, banana, brinjal", symptom: "Yellowing and wilting starting from the lower leaves, often with brown internal discoloration in the stem." },
  { name: "Bacterial Wilt", type: "bacterial", affects: "Brinjal, tomato, chili", symptom: "Sudden wilting of the whole plant or fruit stem without yellowing first — a cut stem oozes a milky bacterial ooze." },
  { name: "Alternaria Rot", type: "fungal", affects: "Tomato, citrus, papaya", symptom: "Dark, leathery, concentric-ringed lesions — often starts at the stem end and spreads inward." },
  { name: "Rhizopus Soft Rot", type: "fungal", affects: "Bread, cooked rice, sweet potato", symptom: "Fuzzy grey-black mold with a watery, collapsed texture underneath — spreads fast in warm, humid storage." },
];

export default function DiseaseReferenceSection() {
  const { t } = useI18n();
  return (
    <section className="section" id="disease-detector">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("diseaseTag")}</div>
          <h2>{t("diseaseHeadline")}</h2>
        </div>
        <div className="disease-grid">
          {DISEASES.map((d) => (
            <div className="disease-card" key={d.name}>
              <div className="disease-head">
                <div className="disease-name">{d.name}</div>
                <div className={`disease-type ${d.type}`}>{d.type}</div>
              </div>
              <div className="disease-affects">{d.affects}</div>
              <div className="disease-symptom">{d.symptom}</div>
            </div>
          ))}
        </div>
        <div className="disease-disclaimer">
          This is a general reference guide, not a diagnosis from the scanner above — the freshness scan estimates overall spoilage from color and texture, but doesn&apos;t identify a specific pathogen. For food safety decisions, when in doubt, throw it out.
        </div>
      </div>
    </section>
  );
}
