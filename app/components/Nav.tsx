"use client";

import { useState } from "react";
import { useI18n } from "./i18n";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const { lang, setLang, t } = useI18n();

  return (
    <nav>
      <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 68 }}>
        <div className="brand">
          <svg className="brand-mark" viewBox="0 0 26 26" fill="none" aria-hidden="true">
            <circle cx="13" cy="13" r="12" stroke="var(--leaf)" strokeWidth="1.6" />
            <path
              d="M13 6C13 6 8 9.5 8 14C8 16.76 10.24 19 13 19C15.76 19 18 16.76 18 14C18 9.5 13 6 13 6Z"
              fill="var(--leaf)"
            />
          </svg>
          <span className="brand-text">Smart Kitchen AI</span>
        </div>

        <div className={`nav-links ${open ? "open" : ""}`} id="navLinks">
          <a href="#scan" onClick={() => setOpen(false)}>{t("navScanner")}</a>
          <a href="#digital-twin" onClick={() => setOpen(false)}>{t("navFridge")}</a>
          <a href="#how" onClick={() => setOpen(false)}>{t("navFeatures")}</a>
          <a href="#dashboard" onClick={() => setOpen(false)}>{t("navDashboard")}</a>
          <a href="#research-mode" onClick={() => setOpen(false)}>{t("navResearch")}</a>
          <a href="#language" onClick={() => setOpen(false)}>{t("navLanguages")}</a>
        </div>

        <button
          className={`nav-burger ${open ? "open" : ""}`}
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="navLinks"
          onClick={() => setOpen((v) => !v)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className="lang-toggle" role="group" aria-label="Choose language">
          <button className={lang === "en" ? "active" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>
            EN
          </button>
          <button className={lang === "si" ? "active" : ""} aria-pressed={lang === "si"} onClick={() => setLang("si")}>
            සි
          </button>
          <button className={lang === "ta" ? "active" : ""} aria-pressed={lang === "ta"} onClick={() => setLang("ta")}>
            தமிழ்
          </button>
        </div>
      </div>
    </nav>
  );
}
