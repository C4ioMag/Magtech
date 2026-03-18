import { useLang } from '../i18n/LangContext';
import './Services.css';

const icons = [
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="2" y="4" width="24" height="16" rx="2" stroke="#00ff88" strokeWidth="1.5"/>
    <path d="M9 20v4M19 20v4M6 24h16" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round"/>
    <path d="M8 10l3 3-3 3M14 13h6" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect x="8" y="2" width="12" height="24" rx="3" stroke="#00ff88" strokeWidth="1.5"/>
    <circle cx="14" cy="22" r="1" fill="#00ff88"/>
    <path d="M11 7h6M11 10h4" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>,
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path d="M14 3L4 8v6c0 5.5 4.3 10.7 10 12 5.7-1.3 10-6.5 10-12V8L14 3z" stroke="#00ff88" strokeWidth="1.5" strokeLinejoin="round"/>
    <path d="M10 14l3 3 5-5" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>,
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <circle cx="14" cy="14" r="4" stroke="#00ff88" strokeWidth="1.5"/>
    <path d="M14 4v4M14 20v4M4 14h4M20 14h4M6.34 6.34l2.83 2.83M18.83 18.83l2.83 2.83M6.34 21.66l2.83-2.83M18.83 9.17l2.83-2.83" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>,
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path d="M4 20l5-5 4 4 5-6 6 7" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <rect x="2" y="4" width="24" height="20" rx="2" stroke="#00ff88" strokeWidth="1.5"/>
  </svg>,
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <path d="M6 8h16M6 14h10M6 20h7" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round"/>
    <circle cx="22" cy="20" r="4" stroke="#00ff88" strokeWidth="1.5"/>
    <path d="M20.5 20h3M22 18.5v3" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round"/>
  </svg>,
];

export default function Services() {
  const { tr } = useLang();

  return (
    <section className="services" id="serviços">
      <div className="container">
        <div className="services-header">
          <p className="section-label">{tr.services.label}</p>
          <h2 className="section-title">
            {tr.services.title1}<br />
            <span className="green-text">{tr.services.title2}</span>
          </h2>
          <p className="section-subtitle">{tr.services.subtitle}</p>
        </div>

        <div className="services-grid">
          {tr.services.items.map((s, i) => (
            <div className="service-card" key={i}>
              <div className="service-icon">{icons[i]}</div>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.description}</p>
              <div className="service-tags">
                {tr.services.tags[i].map((tag) => (
                  <span key={tag} className="service-tag">{tag}</span>
                ))}
              </div>
              <div className="service-arrow">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M4 10h12M12 6l4 4-4 4" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
