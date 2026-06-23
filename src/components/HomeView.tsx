import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ArrowRight, Sparkles, Smile, Coffee, Leaf } from 'lucide-react';
import { ActiveView } from '../types';

interface HomeViewProps {
  setCurrentView: (view: ActiveView) => void;
}

export default function HomeView({ setCurrentView }: HomeViewProps) {
  const handleScrollToExplore = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('explore');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full bg-background">
      {/* Full-screen Hero Section with High Vibe Energy */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div 
            className="w-full h-full bg-cover bg-center scale-102" 
            style={{ 
              backgroundImage: `url('https://i.imgur.com/q2LyXch.png')` 
            }}
          />
          <div className="absolute inset-0 hero-gradient" />
        </div>
        
        <div className="relative z-10 text-center px-6 md:px-margin-desktop">
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-6"
          >
            {/* The Vibe Pill */}
            <div className="inline-flex items-center gap-2 bg-secondary/90 text-white font-semibold text-xs uppercase tracking-[0.2em] px-5 py-2.5 rounded-full border border-white/10 shadow-lg">
              <Sparkles className="w-3.5 h-3.5" />
              Not just a cafe, It's a vibe.
            </div>

            <h1 className="font-headline-xl text-7xl sm:text-8xl md:text-9xl text-white tracking-tighter leading-none font-extrabold select-none">
              Brun
            </h1>
            
            <p className="font-headline-md text-xl md:text-2xl text-white/95 max-w-2xl mx-auto font-medium tracking-tight">
              Sıradanlığı geride bırakın; nitelikli yeni nesil kahve ve gerçek Uji matcha deneyimine katılın.
            </p>

            <div className="pt-6">
              <a 
                href="#explore"
                onClick={handleScrollToExplore}
                className="inline-flex items-center gap-2 bg-white text-primary hover:bg-tertiary hover:text-on-tertiary px-10 py-4.5 font-bold font-label-md text-label-md uppercase tracking-widest transition-all duration-300 active:scale-95 shadow-xl shadow-black/20 group border-2 border-primary"
              >
                Keşfedin
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bounce Icon */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer z-10">
          <a href="#explore" onClick={handleScrollToExplore} aria-label="Explore Down">
            <ChevronDown className="text-white w-8 h-8 opacity-90 hover:opacity-100 transition-opacity" />
          </a>
        </div>
      </section>

      {/* Cool Intro Section */}
      <section 
        id="explore" 
        className="py-24 px-6 md:px-margin-desktop max-w-[900px] mx-auto text-center scroll-mt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <div className="inline-flex bg-tertiary/20 text-secondary border border-secondary/20 rounded-full px-4 py-1.5 text-xs font-bold font-label-md uppercase tracking-wider">
            ☕ YENİ NESİL KAHVE KÜLTÜRÜ
          </div>
          <h2 className="font-headline-xl text-3xl md:text-5xl text-primary font-bold leading-tight">
            Her fincanda başka bir enerji, her köşede ayrı bir ilham.
          </h2>
          <p className="font-body-lg text-lg md:text-xl text-on-surface-variant max-w-3xl mx-auto leading-relaxed">
            Zanaatın ve saflığın buluştuğu noktada, her çekirdeğin hikayesini en yalın haliyle fincanınıza taşıyoruz. 
            Modern minimalizm ve yüksek kalite standartlarımızla, kahve içme eylemini genç ve dinamik bir ritüele dönüştürüyoruz.
          </p>
          <div className="flex justify-center gap-4 pt-4">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary" />
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          </div>
        </motion.div>
      </section>

      {/* High-Vibe Bento Grid Section */}
      <section className="py-20 px-6 md:px-margin-desktop max-w-container-max mx-auto border-t border-outline-variant/30">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <span className="font-label-md text-sm text-secondary uppercase tracking-[0.2em] font-bold block mb-2">
              Seçtiklerimiz
            </span>
            <h2 className="font-headline-xl text-4xl md:text-5xl text-primary font-bold tracking-tight">
              Günün Öne Çıkanları
            </h2>
          </div>
          <button 
            onClick={() => {
              setCurrentView('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1.5 font-label-md text-label-md text-primary font-bold border-2 border-primary bg-surface-container hover:bg-secondary hover:text-white transition-all px-6 py-2.5 shadow-[4px_4px_0px_0px_rgba(20,19,18,1)] cursor-pointer"
          >
            Tümünü Gör <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          {/* Item 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="group cursor-pointer bg-surface-container border-2 border-primary p-6 shadow-[8px_8px_0px_0px_rgba(20,19,18,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300 flex flex-col justify-between"
            onClick={() => {
              setCurrentView('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div>
              <div className="relative aspect-[4/5] overflow-hidden mb-6 border-2 border-primary bg-background">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  referrerPolicy="no-referrer"
                  alt="Iced Earl Grey Matcha"
                  src="https://i.imgur.com/cTUB12d.png"
                />
                <div className="absolute top-4 left-4 bg-tertiary text-on-tertiary font-bold px-3 py-1 font-label-sm text-xs uppercase border border-primary">
                  Özenle Seçilmiş
                </div>
              </div>
              
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-headline-md text-2xl text-primary font-bold mb-1">
                    Iced Earl Grey Matcha
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                    Earl grey bergamot aroması ile seremoniyel matcha yeşil çayının sıra dışı harmonisi.
                  </p>
                </div>
                <span className="font-label-md text-lg text-secondary font-extrabold whitespace-nowrap bg-secondary-container px-3 py-1 border border-secondary/20">
                  ₺430
                </span>
              </div>
            </div>
          </motion.div>

          {/* Item 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="group cursor-pointer bg-surface-container border-2 border-primary p-6 shadow-[8px_8px_0px_0px_rgba(20,19,18,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300 md:mt-12 flex flex-col justify-between"
            onClick={() => {
              setCurrentView('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <div>
              <div className="relative aspect-[4/5] overflow-hidden mb-6 border-2 border-primary bg-background">
                <img 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  referrerPolicy="no-referrer"
                  alt="Iced Milk Jam Matcha"
                  src="https://i.imgur.com/aaj326e.png"
                />
                <div className="absolute top-4 left-4 bg-secondary text-white font-bold px-3 py-1 font-label-sm text-xs uppercase border border-primary">
                  İmza Tarif
                </div>
              </div>
              
              <div className="flex justify-between items-start gap-4">
                <div>
                  <h3 className="font-headline-md text-2xl text-primary font-bold mb-1">
                    Iced Milk Jam Matcha
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                    Geleneksel yoğun süt reçeli ile tatlandırılmış efsanevi matcha deneyimi.
                  </p>
                </div>
                <span className="font-label-md text-lg text-secondary font-extrabold whitespace-nowrap bg-secondary-container px-3 py-1 border border-secondary/20">
                  ₺430
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <button 
            onClick={() => {
              setCurrentView('menu');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-primary text-on-primary hover:bg-secondary hover:text-white px-12 py-5 font-bold font-label-md text-base uppercase tracking-[0.15em] transition-all duration-300 active:scale-95 border-2 border-primary cursor-pointer"
          >
            Menüyü Keşfet
          </button>
        </div>
      </section>

      {/* Funky Philosophy Details Section */}
      <section className="bg-surface-container-low py-24 border-t border-b border-outline-variant/30">
        <div className="px-6 md:px-margin-desktop max-w-container-max mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5 order-2 md:order-1 space-y-6">
            <span className="font-label-md text-sm text-secondary uppercase tracking-[0.25em] font-bold block">
              Felsefemiz
            </span>
            <h2 className="font-headline-lg text-3xl sm:text-4xl lg:text-5xl text-primary font-bold leading-tight">
              Sadece nitelikli kahve değil, saf ve kaliteli bir matcha deneyimi.
            </h2>
            <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed">
              Japonya'nın Uji bölgesinden gelen birinci sınıf seremoniyel matcha yeşil çaylarimizi özenle hazırlıyoruz. Doğal ve canlandirici L-theanine enerjisini, nitelikli kahve uzmanliğimizla birleştirerek her gün taze bir şekilde sunuyoruz.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-background border border-outline-variant/30 p-4 rounded-xl">
                <Leaf className="w-6 h-6 text-secondary mb-2" />
                <h4 className="font-bold text-sm text-primary uppercase">Gerçek Matcha</h4>
                <p className="text-xs text-on-surface-variant mt-1">Uji'den ithal seremoniyel kalite.</p>
              </div>
              <div className="bg-background border border-outline-variant/30 p-4 rounded-xl">
                <Sparkles className="w-6 h-6 text-tertiary mb-2" />
                <h4 className="font-bold text-sm text-primary uppercase">Modern Sunum</h4>
                <p className="text-xs text-on-surface-variant mt-1">Sıra dışı kombinasyonlar ve imza tarifler.</p>
              </div>
            </div>
          </div>
          
          <div className="md:col-span-7 order-1 md:order-2">
            <div className="relative h-[300px] sm:h-[450px] w-full overflow-hidden border-2 border-primary shadow-[8px_8px_0px_0px_rgba(20,19,18,1)]">
              <img 
                src="https://i.imgur.com/qLFG1my.png"
                alt="Premium Matcha & Specialty Coffee"
                className="w-full h-full object-cover transition-transform duration-[8000ms] hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 bg-primary text-white font-semibold text-xs uppercase px-4 py-2 border border-white/20">
                Craft & Vibe
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Do Your Own Matcha Section */}
      <section className="py-24 px-6 md:px-margin-desktop max-w-container-max mx-auto border-b border-outline-variant/30">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Content block */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-label-md text-sm text-secondary uppercase tracking-[0.25em] font-bold block">
              Kendi Tarifini Yarat
            </span>
            <h2 className="font-headline-xl text-4xl md:text-5xl text-primary font-bold leading-tight">
              Do Your Own Matcha
            </h2>
            <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed">
              Uji bölgesinin en seçkin çay yapraklarından elde edilen seremoniyel matchamızı kendi zevkine göre kişiselleştir.
            </p>
            
            <div className="space-y-4 pt-4">
              <div className="flex gap-4 items-start">
                <span className="bg-secondary/10 text-secondary w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-sm shrink-0">1</span>
                <div>
                  <h4 className="font-bold text-primary text-base">Süt Tabanını Belirle</h4>
                  <p className="text-sm text-on-surface-variant">Yulaf sütü, badem sütü, hindistan cevizi sütü veya klasik süt seçenekleriyle dilediğin kıvamı yakala.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="bg-secondary/10 text-secondary w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-sm shrink-0">2</span>
                <div>
                  <h4 className="font-bold text-primary text-base">Sıcaklığı Seç</h4>
                  <p className="text-sm text-on-surface-variant">Ferahlatıcı buzlu (iced) bir enerji mi yoksa ipeksi köpüğüyle sıcacık (hot) bir matcha keyfi mi?</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="bg-secondary/10 text-secondary w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-sm shrink-0">3</span>
                <div>
                  <h4 className="font-bold text-primary text-base">Doğal Tatlandırıcı Ekle</h4>
                  <p className="text-sm text-on-surface-variant">Brun'ın imza yoğun süt reçeli, organik süzme bal veya egzotik vanilya şuruplarıyla matchanı tatlandır.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <span className="bg-secondary/10 text-secondary w-8 h-8 rounded-full flex items-center justify-center font-extrabold text-sm shrink-0">4</span>
                <div>
                  <h4 className="font-bold text-primary text-base">Ekstra Dokunuş</h4>
                  <p className="text-sm text-on-surface-variant">Matchanın gücünü artırmak için ekstra matcha tozu veya kahveyle buluşturmak için espresso shot (Dirty Matcha) ekle.</p>
                </div>
              </div>
            </div>

            <div className="pt-6">
              <button 
                onClick={() => {
                  setCurrentView('menu');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-primary text-on-primary hover:bg-secondary hover:text-white px-8 py-4 font-bold font-label-md text-sm uppercase tracking-wider transition-all border-2 border-primary cursor-pointer shadow-[4px_4px_0px_0px_rgba(20,19,18,1)]"
              >
                Menüde İncele <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Video side */}
          <div className="lg:col-span-7">
            <div className="relative h-[350px] sm:h-[500px] w-full overflow-hidden border-2 border-primary shadow-[8px_8px_0px_0px_rgba(20,19,18,1)] rounded-2xl bg-surface-container">
              <video 
                src="https://i.imgur.com/hdEqTtH.mp4"
                className="w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              />
              <div className="absolute top-4 left-4 bg-secondary text-white font-bold text-xs uppercase px-3 py-1 tracking-wider border border-primary">
                Do Your Own Matcha
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
