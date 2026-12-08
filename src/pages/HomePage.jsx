import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/Hero';
import HighlightStrip from '../components/HighlightStrip';
import Collection from '../components/Collection';
import CustomTeamwear from '../components/CustomTeamwear';
import About from '../components/About';
import Contact from '../components/Contact';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.state?.scrollTo || (location.hash ? location.hash.slice(1) : null);
    if (targetId) {
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [location.state, location.hash]);

  return (
    <main>
      <Hero />
      <HighlightStrip />
      <Collection />
      <CustomTeamwear />
      <About />
      <Contact />
    </main>
  );
}
