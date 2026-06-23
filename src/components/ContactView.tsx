import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Clock, Instagram, ArrowRight, Sparkles } from 'lucide-react';

export default function ContactView() {
  const mapQueryUrl = "https://maps.google.com/?q=Caddebostan+Hamam+Sk.+No:32/b+Kadıköy+İstanbul";

  return (
    <div className="w-full pt-28 pb-12 bg-background">
      {/* Hero Section */}
      <section className="px-6 md:px-margin-desktop max-w-container-max mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-4"
        >
          <div className="inline-flex items-center gap-1.5 bg-tertiary text-on-tertiary px-4 py-1.5 font-bold text-xs uppercase tracking-wider border-2 border-primary shadow-[2px_2px_0px_0px_rgba(20,19,18,1)]">
            <Sparkles className="w-3.5 h-3.5" />
            Not just a cafe, It's a vibe.
          </div>
          <h1 className="font-headline-xl text-5xl md:text-7xl text-primary font-extrabold tracking-tight">
            Ulaşım &amp; İletişim
          </h1>
          <p className="font-body-lg text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed">
            Sizleri İstanbul'un en tatlı köşelerinden birinde, taze kavrulmuş kahve kokuları ve yüksek enerjiyle bekliyoruz.
          </p>
        </motion.div>
      </section>

      {/* Online Sipariş Section */}
      <section className="px-6 md:px-margin-desktop max-w-container-max mx-auto mb-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="bg-surface-container p-6 md:p-8 border-2 border-primary shadow-[6px_6px_0px_0px_rgba(20,19,18,1)] rounded-2xl"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-headline-lg text-2xl md:text-3xl text-primary font-bold tracking-tight flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-secondary" />
                Online Sipariş
              </h2>
              <p className="font-body-md text-sm md:text-base text-on-surface-variant mt-1 font-medium">
                En sevdiğiniz kahve ve matcha lezzetleri kapınızda! Aşağıdaki platformlardan kolayca sipariş verebilirsiniz.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <a 
                href="https://www.yemeksepeti.com/restaurant/vj4c/brun-matcha-vj4c" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white font-bold transition-all hover:scale-105 active:scale-95 text-sm shadow-md"
                style={{ backgroundColor: '#ea004d' }}
              >
                <span>🍔 Yemeksepeti</span>
              </a>
              
              <a 
                href="https://getir.com/yemek/restoran/brun-coffee-caddebostan-mah-kadikoy-istanbul/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-white font-bold transition-all hover:scale-105 active:scale-95 text-sm shadow-md"
                style={{ backgroundColor: '#5d3ebc' }}
              >
                <span className="text-[#fdbb11]">💜 GetirYemek</span>
              </a>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Main Content: Bento Grid Layout */}
      <section className="px-6 md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Info Cards Column */}
          <div className="md:col-span-5 space-y-8">
            
            {/* Address Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-surface-container p-8 md:p-10 border-2 border-primary shadow-[6px_6px_0px_0px_rgba(20,19,18,1)]"
            >
              <div className="flex items-start gap-4">
                <MapPin className="text-secondary w-6 h-6 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <h3 className="font-label-md text-xs text-secondary font-bold mb-3 uppercase tracking-widest">
                    Adres 📍
                  </h3>
                  <p className="font-body-md text-base text-primary leading-relaxed font-semibold">
                    Caddebostan, Hamam Sk.<br />
                    No:32/b, Kadıköy/İstanbul
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Contact Details Card */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-surface-container p-8 md:p-10 border-2 border-primary shadow-[6px_6px_0px_0px_rgba(20,19,18,1)]"
            >
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <Phone className="text-secondary w-6 h-6 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-label-md text-xs text-secondary font-bold mb-2 uppercase tracking-widest">
                      Telefon 📞
                    </h3>
                    <p className="font-body-md text-base text-primary font-bold">
                      0537 469 89 42
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="text-secondary w-6 h-6 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-label-md text-xs text-secondary font-bold mb-2 uppercase tracking-widest">
                      Çalışma Saatleri ⚡
                    </h3>
                    <p className="font-body-md text-base text-primary leading-normal font-bold">
                      Her gün 08:00 – 01:00
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Social Card */}
            <motion.a 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              href="https://instagram.com/brun_coffee" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block bg-secondary text-white p-8 md:p-10 border-2 border-primary shadow-[6px_6px_0px_0px_rgba(20,19,18,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all group"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <Instagram className="w-8 h-8 shrink-0 text-white" />
                  <div>
                    <h3 className="font-label-md text-xs text-white/85 mb-1 uppercase tracking-widest">
                      Instagram 📸
                    </h3>
                    <p className="font-headline-md text-xl font-bold tracking-tight text-white">
                      @brun_coffee
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-2 transition-transform duration-300" />
              </div>
            </motion.a>
          </div>

          {/* Map Section */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="md:col-span-7 h-[400px] overflow-hidden border-2 border-primary shadow-[8px_8px_0px_0px_rgba(20,19,18,1)] bg-surface-container rounded-2xl"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3012.5965025125406!2d29.0703989!3d40.9684174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14cac7e1449d0ccb%3A0x92da5e86f9301ec4!2sBRUN%20COFFEE!5e0!3m2!1str!2str!4v1782243445079!5m2!1str!2str" 
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700" 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>
        </div>
      </section>

      {/* Lifestyle Imagery / Visual Separator */}
      <section className="px-6 md:px-margin-desktop max-w-container-max mx-auto mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[320px] sm:h-[450px]">
          <motion.div 
            initial={{ opacity: 0, x: -15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden border-2 border-primary shadow-[8px_8px_0px_0px_rgba(20,19,18,1)] bg-surface-container"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
              referrerPolicy="no-referrer"
              alt="Cozy coffee corner in Caddebostan"
              src="https://i.imgur.com/K1NR4lm.png"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 15 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden border-2 border-primary shadow-[8px_8px_0px_0px_rgba(127,210,78,1)] bg-surface-container"
          >
            <img 
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" 
              referrerPolicy="no-referrer"
              alt="Barista hands pouring latte art"
              src="https://i.imgur.com/ONTD4TF.png"
            />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
