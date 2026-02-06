
import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Portfolio } from './components/Portfolio';
import { Team } from './components/Team';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Phone, ArrowUp } from 'lucide-react';

const App: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#0f172a] overflow-x-hidden selection:bg-orange-500/30">
      <Header />
      
      <main>
        <Hero />
        <div className="bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a]">
          <Services />
          <Portfolio />
          <Team />
        </div>
        <Contact />
      </main>

      <Footer />

      {/* Persistent Controls */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        {showScrollTop && (
          <button
            onClick={scrollToTop}
            className="p-4 bg-orange-600 shadow-2xl text-white rounded-2xl hover:bg-orange-500 transition-all transform hover:scale-110 border border-orange-400/20"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default App;
