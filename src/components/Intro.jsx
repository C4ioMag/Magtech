import { useEffect, useState } from 'react';
import './Intro.css';

export default function Intro() {
  const [phase, setPhase] = useState('start');

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('in'),   300);
    const t2 = setTimeout(() => setPhase('glow'), 1700);
    const t3 = setTimeout(() => setPhase('exit'), 2800);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  return (
    <div className={`intro intro--${phase}`} aria-hidden="true">
      <div className="intro-bg" />
      <div className="intro-grid" />

      <div className="intro-content">
        <div className="intro-logo">
          <span className="intro-mag">Mag</span>
          <span className="intro-tech">Tech</span>
          <span className="intro-dot">.</span>
        </div>
        <div className="intro-bar">
          <div className="intro-bar-fill" />
        </div>
        <p className="intro-tagline">Building the future, one line at a time.</p>
      </div>

      <div className="intro-corner intro-corner--tl" />
      <div className="intro-corner intro-corner--tr" />
      <div className="intro-corner intro-corner--bl" />
      <div className="intro-corner intro-corner--br" />
    </div>
  );
}
