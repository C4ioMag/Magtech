import { useLang } from '../i18n/LangContext';
import './Tech.css';

const techs = [
  { name: 'React',      category: 'Frontend' },
  { name: 'Next.js',    category: 'Frontend' },
  { name: 'TypeScript', category: 'Frontend' },
  { name: 'Vue.js',     category: 'Frontend' },
  { name: 'Node.js',    category: 'Backend'  },
  { name: 'Python',     category: 'Backend'  },
  { name: 'Go',         category: 'Backend'  },
  { name: 'GraphQL',    category: 'Backend'  },
  { name: 'React Native', category: 'Mobile' },
  { name: 'Flutter',    category: 'Mobile'   },
  { name: 'AWS',        category: 'Cloud'    },
  { name: 'Docker',     category: 'DevOps'   },
  { name: 'Kubernetes', category: 'DevOps'   },
  { name: 'PostgreSQL', category: 'Database' },
  { name: 'MongoDB',    category: 'Database' },
  { name: 'Redis',      category: 'Database' },
];

export default function Tech() {
  const { tr } = useLang();
  const tech = tr.tech;

  return (
    <section className="tech" id="tecnologias">
      <div className="container">
        <div className="tech-header">
          <p className="section-label">{tech.label}</p>
          <h2 className="section-title">
            {tech.title1}<br />
            <span className="green-text">{tech.title2}</span>
          </h2>
        </div>

        <div className="tech-grid">
          {techs.map((t) => (
            <div className="tech-item" key={t.name}>
              <span className="tech-name">{t.name}</span>
              <span className="tech-cat">{tech.categories[t.category]}</span>
            </div>
          ))}
        </div>

        <div className="process-section">
          <h3 className="process-title">{tech.processTitle}</h3>
          <div className="process-grid">
            {tech.process.map((p, i) => (
              <div className="process-step" key={i}>
                <div className="process-num">{String(i + 1).padStart(2, '0')}</div>
                <div className="process-line" />
                <h4 className="process-step-title">{p.title}</h4>
                <p className="process-step-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
