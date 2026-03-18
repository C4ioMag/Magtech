import { useLang } from '../i18n/LangContext';
import './About.css';

function CodeBlock({ a }) {
  const s = a.codeSpecialties;
  return (
    <div className="about-code-block">
      <div className="code-header">
        <div className="code-dots">
          <span style={{ background: '#ff5f56' }} />
          <span style={{ background: '#ffbd2e' }} />
          <span style={{ background: '#27c93f' }} />
        </div>
        <span className="code-filename">magtech.config.ts</span>
      </div>
      <pre className="code-body">
        <span className="code-dim">{'const MagTech = {\n'}</span>
        <span className="code-dim">{'  mission: '}</span><span className="code-green">{"\"Turn ideas into\n    digital reality\""}</span><span className="code-dim">{',\n\n'}</span>
        <span className="code-dim">{'  location: '}</span><span className="code-green">{`"${a.codeLocation}"`}</span><span className="code-dim">{',\n\n'}</span>
        <span className="code-dim">{'  specialties: [\n'}</span>
        {s.map((item, i) => (
          <span key={i}><span className="code-dim">{'    '}</span><span className="code-green">{`"${item}"`}</span><span className="code-dim">{',\n'}</span></span>
        ))}
        <span className="code-dim">{'  ],\n\n'}</span>
        <span className="code-dim">{'  status: '}</span><span className="code-green">{'"always_building"'}</span><span className="code-dim">{',\n};\n'}</span>
      </pre>
    </div>
  );
}

export default function About() {
  const { tr } = useLang();
  const a = tr.about;

  return (
    <section className="about" id="sobre">
      <div className="container">
        <div className="about-layout">
          <div className="about-visual">
            <CodeBlock a={a} />
          </div>

          <div className="about-text">
            <p className="section-label">{a.label}</p>
            <h2 className="section-title">
              {a.title1}<br />
              <span className="green-text">{a.title2}</span>
            </h2>
            <p className="about-desc">{a.desc1}</p>
            <p className="about-desc">{a.desc2}</p>

            <div className="about-values">
              {a.values.map((v) => (
                <div className="about-value" key={v.title}>
                  <div className="value-dot" />
                  <div>
                    <strong>{v.title}</strong>
                    <span>{v.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              className="btn-primary"
              onClick={() => document.getElementById('contato').scrollIntoView({ behavior: 'smooth' })}
            >
              {a.btn}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
