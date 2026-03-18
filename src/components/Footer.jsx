import { useLang } from '../i18n/LangContext';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();
  const { tr } = useLang();
  const f = tr.footer;

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const sectionIds = ['serviços', 'serviços', 'serviços', 'serviços', 'serviços'];
  const companyIds = ['sobre', 'projetos', 'tecnologias', 'contato'];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <span>Mag</span><span style={{ color: '#00ff88' }}>Tech</span><span style={{ color: '#00ff88' }}>.</span>
            </div>
            <p className="footer-tagline">
              {f.tagline.split('\n').map((line, i) => (
                <span key={i}>{line}{i === 0 && <br />}</span>
              ))}
            </p>
            <div className="footer-socials">
              {['GitHub', 'LinkedIn', 'Instagram', 'Twitter'].map((s) => (
                <a key={s} href="#" className="social-link">{s[0]}</a>
              ))}
            </div>
          </div>

          <div className="footer-links-grid">
            <div className="footer-col">
              <h4>{f.colServices}</h4>
              <ul>
                {f.serviceLinks.map((link, i) => (
                  <li key={i}><button onClick={() => scrollTo(sectionIds[i])}>{link}</button></li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>{f.colCompany}</h4>
              <ul>
                {f.companyLinks.map((link, i) => (
                  <li key={i}><button onClick={() => scrollTo(companyIds[i])}>{link}</button></li>
                ))}
              </ul>
            </div>

            <div className="footer-col">
              <h4>{f.colContact}</h4>
              <ul>
                <li><span>contato@magtech.com</span></li>
                <li><span>(407) 634-8441</span></li>
                <li><span>Orlando, FL — USA</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {year} MagTech. {f.rights}</span>
          <div className="footer-bottom-links">
            <a href="#">{f.privacy}</a>
            <a href="#">{f.terms}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
