import { useState, useEffect } from 'react';
import { useLang } from '../i18n/LangContext';
import './Navbar.css';

const LANGS = ['en', 'pt', 'es'];
const LANG_LABELS = { en: 'EN', pt: 'PT', es: 'ES' };

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { lang, setLang, tr } = useLang();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: tr.nav.services,  id: 'serviços'    },
    { label: tr.nav.about,     id: 'sobre'        },
    { label: tr.nav.projects,  id: 'projetos'     },
    { label: tr.nav.tech,      id: 'tecnologias'  },
    { label: tr.nav.contact,   id: 'contato'      },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <div className="logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="logo-mag">Mag</span>
          <span className="logo-tech">Tech</span>
          <span className="logo-dot">.</span>
        </div>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.id}>
              <button onClick={() => scrollTo(item.id)}>{item.label}</button>
            </li>
          ))}
          <li>
            <button className="nav-cta" onClick={() => scrollTo('contato')}>
              {tr.nav.cta}
            </button>
          </li>

          <li className="lang-switcher">
            {LANGS.map((l) => (
              <button
                key={l}
                className={`lang-btn ${lang === l ? 'active' : ''}`}
                onClick={() => { setLang(l); setMenuOpen(false); }}
              >
                {LANG_LABELS[l]}
              </button>
            ))}
          </li>
        </ul>

        <div className="navbar-right">
          <div className="lang-switcher lang-switcher--desktop">
            {LANGS.map((l) => (
              <button
                key={l}
                className={`lang-btn ${lang === l ? 'active' : ''}`}
                onClick={() => setLang(l)}
              >
                {LANG_LABELS[l]}
              </button>
            ))}
          </div>

          <button className={`hamburger ${menuOpen ? 'active' : ''}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
