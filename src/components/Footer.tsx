import React from 'react';
import { Coffee, Heart } from 'lucide-react';
import { ActiveView } from '../types';

interface FooterProps {
  setCurrentView: (view: ActiveView) => void;
}

export default function Footer({ setCurrentView }: FooterProps) {
  const handleNavClick = (view: ActiveView) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-container w-full py-16 border-t-2 border-primary mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-start px-6 md:px-margin-desktop max-w-container-max mx-auto gap-8">
        {/* Brand column */}
        <div className="flex flex-col gap-4 max-w-[340px]">
          <div 
            onClick={() => handleNavClick('home')}
            className="cursor-pointer select-none"
          >
            <img 
              src="https://i.imgur.com/Xvp1Xwu.png" 
              alt="Brun Coffee" 
              className="h-10 w-auto object-contain hover:opacity-95 transition-opacity" 
              referrerPolicy="no-referrer"
            />
          </div>
          <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
            Nitelikli kahve kültürünü modern ve rafine bir estetikle harmanlayan yeni nesil yaşam alanı. <br />
            <span className="text-secondary font-bold block mt-2">"Not just a cafe, It's a vibe."</span>
          </p>
        </div>

        {/* Links grid */}
        <div className="grid grid-cols-2 gap-12 mt-8 md:mt-0">
          <div className="flex flex-col gap-4">
            <span className="font-label-md text-xs text-primary uppercase tracking-wider font-extrabold">
              Navigasyon
            </span>
            <button 
              onClick={() => handleNavClick('home')} 
              className="text-left font-body-md text-sm font-semibold text-on-surface-variant hover:text-secondary transition-all cursor-pointer"
            >
              Anasayfa
            </button>
            <button 
              onClick={() => handleNavClick('story')} 
              className="text-left font-body-md text-sm font-semibold text-on-surface-variant hover:text-secondary transition-all cursor-pointer"
            >
              Hikaye
            </button>
            <button 
              onClick={() => handleNavClick('menu')} 
              className="text-left font-body-md text-sm font-semibold text-on-surface-variant hover:text-secondary transition-all cursor-pointer"
            >
              Menü
            </button>
            <button 
              onClick={() => handleNavClick('contact')} 
              className="text-left font-body-md text-sm font-semibold text-on-surface-variant hover:text-secondary transition-all cursor-pointer"
            >
              Ulaşım &amp; İletişim
            </button>
          </div>

          <div className="flex flex-col gap-4">
            <span className="font-label-md text-xs text-primary uppercase tracking-wider font-extrabold">
              Sosyal
            </span>
            <a 
              href="https://instagram.com/brun_coffee" 
              target="_blank" 
              rel="noopener noreferrer"
              className="font-body-md text-sm font-semibold text-on-surface-variant hover:text-secondary transition-all"
            >
              Instagram 📸
            </a>
          </div>
        </div>
      </div>

      {/* Footer bottom */}
      <div className="mt-12 px-6 md:px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t-2 border-primary/20 opacity-80 gap-4">
        <span className="font-label-sm text-xs text-on-surface-variant font-bold">
          © 2026 Brun Coffee. Tüm Hakları Saklıdır.
        </span>

        <div className="flex items-center gap-6 text-on-surface-variant">
          <div className="flex items-center gap-2">
            <Coffee className="w-4 h-4 text-secondary" />
            <span className="font-label-sm text-xs font-bold">Not just a cafe, It's a vibe. ☕</span>
          </div>
          <div className="flex gap-4">
            <button className="hover:text-secondary transition-colors cursor-pointer" aria-label="Favorite">
              <Heart className="w-4 h-4 fill-secondary text-secondary" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
