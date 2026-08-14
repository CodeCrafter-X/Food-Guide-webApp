"use client";
import { useState } from "react";
import { useI18n } from "./i18n";
import { useScan } from "./ScanContext";

const OUTCOME_OPTIONS = ["—", "Matched prediction", "Spoiled earlier", "Lasted longer", "Discarded"];

export default function ResearchModeSection() {
  const { t } = useI18n();
  const { history, setOutcome } = useScan();
  const [show, setShow] = useState(false);

  const outcomesLogged = history.filter((h) => h.outcome !== "—").length;
  const matched = history.filter((h) => h.outcome === "Matched prediction").length;
  const accuracy = outcomesLogged > 0 ? `${Math.round((matched / outcomesLogged) * 100)}%` : "—";
  const wasted = history.filter((h) => h.outcome === "Discarded").length;

  const exportCsv = () => {
    const rows = [
      ["Time", "Food", "Predicted", "Freshness", "Disease", "Outcome"],
      ...history.map((h) => [h.time, h.detectedItem, h.condition, `${h.freshnessScore}%`, h.diseaseDetected ? h.diseaseName ?? "yes" : "none", h.outcome]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "scan-log.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="section" id="research-mode">
      <div className="wrap">
        <div className="section-head">
          <div className="section-tag">{t("researchTag")}</div>
          <h2>{t("researchHeadline")}</h2>
          <p className="sub" style={{ marginTop: 8 }}>
            Every scan you run above gets logged here with a place to record what actually happened, so predicted vs. observed shelf life becomes real data, not a guess.
          </p>
        </div>
        <button className="research-toggle" onClick={() => setShow((s) => !s)}>
          📋 {show ? "Hide scan log" : "Show scan log"}
        </button>
        {show && (
          <div className="research-body">
            <div className="research-stats">
              <div className="research-stat"><div className="rnum">{history.length}</div><div className="rlabel">Total scans</div></div>
              <div className="research-stat"><div className="rnum">{outcomesLogged}</div><div className="rlabel">Outcomes logged</div></div>
              <div className="research-stat"><div className="rnum">{accuracy}</div><div className="rlabel">Prediction accuracy</div></div>
              <div className="research-stat"><div className="rnum">{wasted}</div><div className="rlabel">Marked wasted</div></div>
            </div>
            <div className="research-table-wrap">
              <table className="research-table">
                <thead>
                  <tr>
                    <th>Time</th><th>Food</th><th>Predicted</th><th>Freshness</th><th>Safety risk</th><th>Actual outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {history.length === 0 ? (
                    <tr><td colSpan={6} className="research-empty-cell">No scans yet this session — scan something above to start logging.</td></tr>
                  ) : (
                    history.map((h, i) => (
                      <tr key={i}>
                        <td>{h.time}</td>
                        <td style={{ textTransform: "capitalize" }}>{h.detectedItem}</td>
                        <td style={{ textTransform: "capitalize" }}>{h.condition}</td>
                        <td>{h.freshnessScore}%</td>
                        <td>{h.diseaseDetected ? h.diseaseName : "None"}</td>
                        <td>
                          <select
                            className="research-outcome-select"
                            value={h.outcome}
                            onChange={(e) => setOutcome(i, e.target.value)}
                          >
                            {OUTCOME_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <button className="research-export-btn" onClick={exportCsv}>⬇ Export scan log as CSV</button>
            <p className="research-note">
              Methodology note: &quot;accuracy&quot; here compares the predicted tier against what you record as the actual outcome — a simple self-reported check, not a validated study measure. Data lives only in this browser tab and resets on reload.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
