import { useState, useEffect } from 'react';
import './App.css';
import { LangProvider } from './i18n/LangContext';
import Intro from './components/Intro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Projects from './components/Projects';
import Tech from './components/Tech';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [showSite, setShowSite]   = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShowSite(true),  2800);
    const t2 = setTimeout(() => setShowIntro(false), 4300);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <LangProvider>
      {showIntro && <Intro />}
      <div className={showSite ? 'site-visible' : 'site-hidden'}>
        <Navbar />
        <Hero />
        <Services />
        <About />
        <Projects />
        <Tech />
        <Contact />
        <Footer />
      </div>
    </LangProvider>
  );
}

export default App;
