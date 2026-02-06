import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Shield, Clock, ChevronRight, ArrowRight } from 'lucide-react';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.classList.add('mobile-menu-open');
    } else {
      document.body.classList.remove('mobile-menu-open');
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: 'Solutions', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Our Team', href: '#team' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled 
          ? 'bg-[#0f172a]/95 backdrop-blur-2xl py-3 border-b border-white/5 shadow-2xl' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          {/* Brand Identity */}
          <a href="#" className="flex items-center space-x-3 group relative z-10">
            <div className="relative">
              <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-700 rounded-lg group-hover:rotate-[360deg] transition-transform duration-1000 shadow-lg shadow-orange-900/40">
                <Shield className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-white leading-none">PHOENIX</span>
              <span className="text-[8px] tracking-[0.3em] font-bold text-orange-500 uppercase mt-1">Infrastructure</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-orange-500 transition-all group-hover:w-full" />
              </a>
            ))}
            
            <div className="flex items-center space-x-6 pl-6 border-l border-white/10">
              <a href="tel:1-800-PHOENIX" className="flex flex-col items-end group">
                <span className="text-[9px] font-bold text-orange-500 uppercase tracking-wider flex items-center mb-0.5">
                  <Clock className="w-2.5 h-2.5 mr-1" /> 24/7 Hotline
                </span>
                <span className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors">
                  (800) PHOENIX
                </span>
              </a>
              <a 
                href="#contact" 
                className="px-6 py-3 bg-orange-600 hover:bg-orange-500 text-white rounded-lg font-bold text-[10px] uppercase tracking-[0.2em] transition-all shadow-lg active:scale-95"
              >
                Dispatch Tech
              </a>
            </div>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center space-x-4">
             <a href="tel:1-800-PHOENIX" className="p-2.5 bg-orange-600 text-white rounded-lg shadow-lg active:scale-90 transition-transform">
               <Phone className="w-5 h-5 fill-current" />
             </a>
             <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="p-2.5 text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors border border-white/10"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar/Drawer Mobile Navigation */}
      <div 
        className={`fixed inset-0 z-[200] lg:hidden transition-all duration-500 ${
          isMobileMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Blurred Backdrop */}
        <div 
          className={`absolute inset-0 bg-[#0f172a]/95 backdrop-blur-sm transition-opacity duration-500 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />
        
        {/* Drawer Panel */}
        <div 
          className={`absolute top-0 right-0 bottom-0 w-[80%] max-w-sm bg-[#1e293b] shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] border-l border-white/5 ${
            isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col h-full uppercase">
            <div className="flex items-center justify-between p-6 border-b border-white/5">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-orange-600 rounded-lg">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="text-lg font-black text-white tracking-tight">PHOENIX</span>
              </div>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 bg-white/5 hover:bg-red-500/20 rounded-lg text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-grow p-8 flex flex-col space-y-4">
              {navLinks.map((link, idx) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className={`flex items-center justify-between p-4 rounded-xl bg-white/5 text-lg font-bold text-white transition-all transform active:scale-95 ${
                    isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-12 opacity-0'
                  }`}
                  style={{ transitionDelay: `${idx * 100}ms` }}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <span className="tracking-widest">{link.name}</span>
                  <ArrowRight className="w-5 h-5 text-orange-500" />
                </a>
              ))}
            </nav>

            <div className="p-8 border-t border-white/5 bg-[#0f172a]/50">
              <p className="text-slate-500 text-[8px] font-bold uppercase tracking-[0.4em] mb-2">Emergency Hub</p>
              <a href="tel:1-800-PHOENIX" className="text-2xl font-black text-orange-500 block mb-6 tracking-tight">
                (800) PHOENIX
              </a>
              <a 
                href="#contact" 
                className="w-full py-4 bg-orange-600 text-white font-bold text-center rounded-xl uppercase tracking-[0.2em] text-xs shadow-xl active:scale-95 transition-all block"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Dispatch Tech
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};