import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight, Compass } from 'lucide-react';
import { ViewType } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  currentView: ViewType;
  onNavigate: (view: ViewType, elementId?: string) => void;
  openContact: () => void;
}

export default function Navigation({ currentView, onNavigate, openContact }: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (view: ViewType, elementId?: string) => {
    setIsMenuOpen(false);
    onNavigate(view, elementId);
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-50 transition-all duration-500 flex justify-center px-4 md:px-8 ${
          isScrolled ? 'top-4' : 'top-0'
        }`}
      >
        <div className={`w-full max-w-6xl transition-all duration-500 flex justify-between items-center ${
          isScrolled
            ? 'liquid-glass-nav py-3 px-6 md:px-8 rounded-full'
            : 'bg-transparent py-6 border-b border-white/5 px-4 md:px-6'
        }`}>
          
          {/* Brand Wordmark left */}
          <button
            onClick={() => handleLinkClick('home')}
            className="text-left group focus:outline-none flex items-center space-x-3 cursor-pointer"
            aria-label="The Always Becoming Home"
          >
            {/* Visual indicator / logo mark */}
            <div className="relative w-5 h-5 flex items-center justify-center">
              <span className="absolute inset-0 bg-gradient-to-tr from-[#51D0A1] to-[#8FA283] rounded-full opacity-60 blur-xs group-hover:scale-125 transition-transform duration-300" />
              <span className="w-2 h-2 bg-[#FAF8F4] rounded-full relative z-10 group-hover:bg-[#51D0A1] transition-colors duration-300" />
            </div>
            <span className="font-sans text-[11px] md:text-xs tracking-[0.25em] uppercase font-bold text-[#FAF8F4] group-hover:text-[#8FA283] transition-colors duration-300">
              The Always Becoming
            </span>
          </button>

          {/* Right actions */}
          <div className="flex items-center space-x-6 md:space-x-8">
            <button
              onClick={() => handleLinkClick('journal')}
              className="hidden sm:flex items-center space-x-2 font-mono text-[10px] tracking-widest uppercase text-[#A39E95] hover:text-[#FAF8F4] transition-all duration-300 focus:outline-none border border-white/10 hover:border-[#8FA283]/40 px-5 py-2.5 relative overflow-hidden group rounded-full cursor-pointer"
            >
              <span className="relative z-10 font-bold">Read the Journal</span>
              <ArrowUpRight size={12} className="relative z-10 text-[#8FA283] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#8FA283]/10 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
            </button>

            {/* Hamburger icon with neon-tinged blur ring */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#FAF8F4] hover:text-[#8FA283] transition-colors duration-300 focus:outline-none p-2 rounded-full hover:bg-white/5 border border-transparent hover:border-white/5 flex items-center justify-center relative cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-out Full-Height Glassmorphic Menu Overlay (AnimatePresence supported) */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-[60] flex justify-end">
            
            {/* Backplate / Dimmer with subtle blur */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Drawer Menu Panel */}
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative w-full max-w-sm bg-[#0E0D11]/70 backdrop-blur-2xl h-full border-l border-white/10 p-10 flex flex-col justify-between shadow-[-10px_0_40px_rgba(0,0,0,0.6)] z-10"
            >
              {/* Close Button Inside Drawer Panel */}
              <button
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-6 right-6 text-[#A39E95] hover:text-[#FAF8F4] transition-colors focus:outline-none p-2 rounded-full hover:bg-white/5 border border-transparent hover:border-white/5 flex items-center justify-center cursor-pointer z-20"
                aria-label="Close menu"
              >
                <X size={18} />
              </button>

              {/* Ambient indicator glowing ring inside the drawer */}
              <div className="absolute top-20 right-10 w-48 h-48 rounded-full bg-[#8FA283]/10 blur-3xl pointer-events-none" />

              <div className="mt-16 relative z-10">
                <span className="block eyebrow mb-10 text-[9px] font-bold">SYSTEM PATHS</span>
                
                <nav className="flex flex-col space-y-6">
                  {[
                    { label: 'Home', view: 'home' as ViewType },
                    { label: 'Pillars', view: 'home' as ViewType, elementId: 'pillars' },
                    { label: 'About', view: 'about' as ViewType },
                    { label: 'Journal', view: 'journal' as ViewType }
                  ].map((item, index) => {
                    const isActive = currentView === item.view && !item.elementId;
                    return (
                      <button
                        key={index}
                        onClick={() => handleLinkClick(item.view, item.elementId)}
                        className={`text-left font-display text-3xl group relative py-1 focus:outline-none w-fit cursor-pointer ${
                          isActive ? 'text-[#8FA283]' : 'text-[#FAF8F4]'
                        }`}
                      >
                        <span className="relative z-10 group-hover:text-[#51D0A1] transition-colors duration-300 font-light">
                          {item.label}
                        </span>
                        {/* Neon underline effect on hover */}
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#8FA283] to-[#51D0A1] group-hover:w-full transition-all duration-300" />
                      </button>
                    );
                  })}
                  
                  <button
                    onClick={() => {
                      setIsMenuOpen(false);
                      openContact();
                    }}
                    className="text-left font-display text-3xl group relative py-1 focus:outline-none w-fit cursor-pointer text-[#FAF8F4]"
                  >
                    <span className="relative z-10 group-hover:text-[#51D0A1] transition-colors duration-300 font-light">
                      Contact
                    </span>
                    <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-[#8FA283] to-[#51D0A1] group-hover:w-full transition-all duration-300" />
                  </button>
                </nav>
              </div>

              {/* Overlay Footer */}
              <div className="border-t border-white/10 pt-8 relative z-10">
                <p className="font-sans text-[11px] text-[#A39E95] tracking-widest uppercase mb-1 font-bold">
                  The Always Becoming
                </p>
                <p className="font-mono text-[9px] text-[#A39E95]/60">
                  SYSTEMS OVER SHORTCUTS.
                </p>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
