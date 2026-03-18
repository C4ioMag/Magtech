import { useState } from 'react';
import { useLang } from '../i18n/LangContext';
import './Projects.css';

const projectsMeta = [
  { title: 'FinanceFlow', tags: ['React', 'Node.js', 'PostgreSQL'], color: '#00ff88' },
  { title: 'DeliveryX',   tags: ['React Native', 'Firebase', 'Maps API'], color: '#00ccff' },
  { title: 'StyleStore',  tags: ['Next.js', 'Stripe', 'AI/ML'], color: '#ff6b6b' },
  { title: 'HRCloud',     tags: ['Vue.js', 'Python', 'AWS'], color: '#ffcc00' },
];

export default function Projects() {
  const [active, setActive] = useState(0);
  const { tr } = useLang();

  const items = tr.projects.items.map((item, i) => ({
    ...projectsMeta[i],
    ...item,
  }));

  const p = items[active];

  return (
    <section className="projects" id="projetos">
      <div className="container">
        <div className="projects-header">
          <p className="section-label">{tr.projects.label}</p>
          <h2 className="section-title">
            {tr.projects.title1}<br />
            <span className="green-text">{tr.projects.title2}</span>
          </h2>
        </div>

        <div className="projects-layout">
          <div className="projects-list">
            {items.map((proj, i) => (
              <button
                key={i}
                className={`project-item ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
              >
                <span className="project-item-cat">{proj.category}</span>
                <span className="project-item-title">{proj.title}</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="project-item-arrow">
                  <path d="M5 10h10M11 6l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            ))}
          </div>

          <div className="project-detail" key={`${active}-${tr.projects.label}`}>
            <div className="project-detail-inner">
              <div className="project-category-tag" style={{ borderColor: p.color, color: p.color }}>
                {p.category}
              </div>
              <h3 className="project-name">{p.title}</h3>
              <p className="project-description">{p.description}</p>

              <div className="project-metrics">
                {p.metrics.map((m) => (
                  <div key={m} className="project-metric">
                    <span className="metric-dot" style={{ background: p.color }} />
                    {m}
                  </div>
                ))}
              </div>

              <div className="project-stack">
                {p.tags.map((t) => (
                  <span key={t} className="project-stack-tag">{t}</span>
                ))}
              </div>
            </div>

            <div className="project-mockup">
              <div className="mockup-screen">
                <div className="mockup-bar" />
                <div className="mockup-content">
                  <div className="mockup-header" style={{ background: `${p.color}15` }}>
                    <div className="mockup-title" style={{ color: p.color }}>{p.title}</div>
                  </div>
                  <div className="mockup-body">
                    {[1,2,3].map(n => (
                      <div key={n} className="mockup-line">
                        <div className="mockup-line-short" style={{ width: `${40 + n*15}%`, background: `${p.color}20` }} />
                      </div>
                    ))}
                    <div className="mockup-chart">
                      {[40,70,55,90,60,85,75].map((h, i) => (
                        <div key={i} className="chart-bar" style={{ height: `${h}%`, background: p.color, opacity: 0.6 + i * 0.04 }} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
