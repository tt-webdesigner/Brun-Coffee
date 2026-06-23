import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { ActiveView } from '../types';

interface TopNavBarProps {
  currentView: ActiveView;
  setCurrentView: (view: ActiveView) => void;
}

export default function TopNavBar({ currentView, setCurrentView }: TopNavBarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: ActiveView; label: string }[] = [
    { id: 'home', label: 'Anasayfa' },
    { id: 'story', label: 'Hikaye' },
    { id: 'menu', label: 'Menü' },
    { id: 'contact', label: 'Ulaşım & İletişim' }
  ];

  const handleNavClick = (view: ActiveView) => {
    setCurrentView(view);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b transition-all duration-300 ${
        isScrolled 
          ? 'py-2 border-outline-variant/30 shadow-sm' 
          : 'py-4 border-outline-variant/10'
      }`}
    >
      <nav className="flex justify-between items-center px-6 md:px-margin-desktop max-w-container-max mx-auto h-16">
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')}
          className="cursor-pointer select-none flex items-center relative h-16 w-32 md:w-44 group"
        >
          <img 
            src="https://i.imgur.com/Xvp1Xwu.png" 
            alt="Brun Coffee" 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-14 md:h-18 w-auto max-w-none object-contain transition-transform duration-300 group-hover:scale-102" 
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-label-md text-label-md transition-all duration-300 pb-1 cursor-pointer select-none border-b-2 ${
                  isActive
                    ? 'text-secondary border-secondary font-bold'
                    : 'text-on-surface-variant border-transparent hover:text-secondary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-primary hover:text-secondary transition-colors p-1 cursor-pointer"
            aria-label="Menu Toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b border-outline-variant/30 shadow-lg px-6 py-6 space-y-4">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left font-label-md text-base transition-all py-1.5 cursor-pointer ${
                    isActive
                      ? 'text-secondary font-bold border-l-2 border-secondary pl-3'
                      : 'text-on-surface-variant pl-3 hover:text-secondary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-2 border-t border-outline-variant/20">
              <span className="text-[11px] font-label-md uppercase tracking-wider bg-secondary-container text-secondary px-3.5 py-1.5 rounded-full inline-block font-semibold">
                Not just a cafe, It's a vibe.
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
