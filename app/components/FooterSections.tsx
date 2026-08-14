"use client";
import { useI18n } from "./i18n";

export function FinalCta() {
  const { t } = useI18n();
  return (
    <section className="final-cta">
      <div className="wrap">
        <h2>{t("finalHeadline")}</h2>
        <p className="sub">Next.js frontend, Gemini AI backend — a prototype that scales from a coursework demo to a real household tool.</p>
        <a href="#how" className="btn btn-primary">Explore the modules</a>
      </div>
    </section>
  );
}

export function DisclaimerBanner() {
  return (
    <section className="disclaimer-banner">
      <div className="wrap">
        <span className="disclaimer-icon" aria-hidden="true">ℹ️</span>
        <p><strong>This is a prototype.</strong> AI predictions here are estimates and should not replace safe food-handling judgement — when in doubt, throw it out.</p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-top">
        <div className="footer-brand">
          <svg width="22" height="22" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="16" cy="16" r="15" stroke="var(--leaf)" strokeWidth="1.5" opacity="0.4" />
            <path d="M16 8c-4.5 0-7.5 3-7.5 7.5 0 3.2 1.9 5.8 4.7 6.9-.9-3-.1-7.4 4.8-10.4-1.6 2.6-2.2 5.8-2.2 8.3 4.1-1 6.2-4 6.2-7.3 0-2.9-2.9-5-6-5Z" fill="var(--leaf)" />
          </svg>
          <div>
            <div className="footer-title">Smart Kitchen AI</div>
            <div className="footer-sub">v1.2 · Nothing wasted</div>
          </div>
        </div>
        <div className="footer-credits">
          <div className="fc-label"><span className="fc-dot"></span>Build team</div>
          <div className="fc-names">Built with Claude</div>
        </div>
      </div>
      <div className="wrap">
        <span>Smart Kitchen AI — Nothing Wasted</span>
        <span>Food Science &amp; Technology · Prototype concept</span>
      </div>
    </footer>
  );
}
