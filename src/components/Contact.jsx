import { useState } from 'react';
import { useLang } from '../i18n/LangContext';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [sent, setSent] = useState(false);
  const { tr } = useLang();
  const c = tr.contact;

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };

  return (
    <section className="contact" id="contato">
      <div className="container">
        <div className="contact-layout">
          <div className="contact-info">
            <p className="section-label">{c.label}</p>
            <h2 className="section-title">
              {c.title1}<br />
              <span className="green-text">{c.title2}</span>
            </h2>
            <p className="contact-desc">{c.desc}</p>

            <div className="contact-cards">
              <div className="contact-card">
                <div className="contact-card-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 5h14a1 1 0 011 1v8a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1z" stroke="#00ff88" strokeWidth="1.5"/>
                    <path d="M2 6l8 5 8-5" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <span className="contact-card-label">{c.emailLabel}</span>
                  <span className="contact-card-value">contato@magtech.com</span>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 4h3l1.5 3.5L6 9a11 11 0 005 5l1.5-1.5L16 14v3a1 1 0 01-1 1A14 14 0 012 5a1 1 0 011-1z" stroke="#00ff88" strokeWidth="1.5" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <span className="contact-card-label">{c.phoneLabel}</span>
                  <span className="contact-card-value">(407) 634-8441</span>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle cx="10" cy="8" r="4" stroke="#00ff88" strokeWidth="1.5"/>
                    <path d="M3 17c0-3.3 3.1-6 7-6s7 2.7 7 6" stroke="#00ff88" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </div>
                <div>
                  <span className="contact-card-label">{c.locationLabel}</span>
                  <span className="contact-card-value">{c.locationValue}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            {sent ? (
              <div className="contact-success">
                <div className="success-icon">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <circle cx="20" cy="20" r="18" stroke="#00ff88" strokeWidth="2"/>
                    <path d="M12 20l6 6 10-12" stroke="#00ff88" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3>{c.successTitle}</h3>
                <p>{c.successDesc}</p>
                <button className="btn-outline" onClick={() => setSent(false)}>
                  {c.successBtn}
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={submit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>{c.formName}</label>
                    <input type="text" name="name" placeholder={c.formNamePh} value={form.name} onChange={handle} required />
                  </div>
                  <div className="form-group">
                    <label>{c.formEmail}</label>
                    <input type="email" name="email" placeholder={c.formEmailPh} value={form.email} onChange={handle} required />
                  </div>
                </div>
                <div className="form-group">
                  <label>{c.formCompany}</label>
                  <input type="text" name="company" placeholder={c.formCompanyPh} value={form.company} onChange={handle} />
                </div>
                <div className="form-group">
                  <label>{c.formMessage}</label>
                  <textarea name="message" placeholder={c.formMessagePh} rows="5" value={form.message} onChange={handle} required />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                  {c.formBtn}
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M2 8h12M10 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
