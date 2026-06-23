import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, RefreshCw, Star } from 'lucide-react';

export default function StoryView() {
  return (
    <div className="w-full pt-28 pb-12 overflow-x-hidden bg-background">
      {/* Editorial Story Layout */}
      <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop my-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-stretch">
          {/* Left: Large Vertical Photo */}
          <div className="md:col-span-5 relative group">
            <motion.div 
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              animate={{ clipPath: 'inset(0 0 0 0)' }}
              transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
              className="aspect-[3/4] md:h-full w-full overflow-hidden border-2 border-primary shadow-[10px_10px_0px_0px_rgba(127,210,78,1)] bg-surface-container"
            >
              <img 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms] ease-out" 
                referrerPolicy="no-referrer"
                alt="Specialty coffee and premium matcha"
                src="https://i.imgur.com/e063J4y.png"
              />
            </motion.div>
          </div>

          {/* Right: Brand Story Content */}
          <div className="md:col-span-7 lg:col-span-6 lg:col-start-7 flex flex-col justify-center pt-8 md:pt-0">
            <motion.header 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4"
            >
              <span className="font-label-md text-sm text-secondary uppercase tracking-[0.2em] font-bold block">
                ZANAAT, TUTKU & MATCHA ENERJİSİ
              </span>
              <h1 className="font-headline-xl text-4xl md:text-6xl text-primary font-extrabold leading-tight mb-6">
                Bizim Hikayemiz
              </h1>
            </motion.header>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-6"
            >
              <p className="font-body-lg text-lg md:text-xl text-primary font-semibold leading-relaxed">
                Brun, sadece bir fincan nitelikli kahve değil; tazeleyici, saf L-theanine enerjisi barındıran en üst kalite matcha ile birlikte ilham verici bir yaşam alanı yaratma tutkusuyla doğdu.
              </p>
              
              <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">
                Nitelikli kahve dünyasındaki uzmanlığımızı, geleneksel Japon çayı matcha ile harmanlıyoruz. Özel çiftliklerden seçilen çekirdeklerimizi butik yöntemlerle kavururken, Japonya'nın Uji bölgesinden gelen seremoniyel matcha yeşil çaylarımızı da aynı hassasiyetle hazırlıyoruz.
              </p>
              
              <p className="text-on-surface-variant leading-relaxed text-sm md:text-base">
                Sıra dışı tatları modern ve canlandırıcı bir atmosferde sunarken, gereksiz her türlü karmaşadan uzak, saf kaliteye odaklanıyoruz. Bizimle her yudum bir zanaat, her an bir deneyimdir: <strong className="text-secondary font-bold">"Not just a cafe, It's a vibe."</strong>
              </p>

              <div className="pt-6 border-t-2 border-primary flex items-center gap-4">
                <span className="w-10 h-[2px] bg-secondary" />
                <span className="font-headline-md text-xl text-primary font-bold">
                  Brun Crew ✌️
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Secondary Visual Detail Section with Bento Box Styling */}
      <section className="mt-20 bg-surface-container-low py-20 border-t-2 border-b-2 border-primary">
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Detail Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8 }}
              className="space-y-4 bg-background p-5 border-2 border-primary shadow-[6px_6px_0px_0px_rgba(20,19,18,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300"
            >
              <div className="h-60 w-full overflow-hidden border border-primary bg-surface-container">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                  alt="Seçki"
                  src="https://i.imgur.com/3zMHdTv.png"
                />
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-secondary" />
                <h3 className="font-headline-md text-xl text-primary font-bold">
                  Sürdürülebilir Seçki
                </h3>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Dünya çapında adil tarım yapan, çalışan haklarına saygılı lokal çiftliklerden en saf mahsulleri titizlikle seçiyoruz.
              </p>
            </motion.div>

            {/* Detail Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="space-y-4 bg-background p-5 border-2 border-primary shadow-[6px_6px_0px_0px_rgba(20,19,18,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300 md:mt-6"
            >
              <div className="h-60 w-full overflow-hidden border border-primary bg-surface-container">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                  alt="Atölye"
                  src="https://i.imgur.com/2fHOSYy.png"
                />
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw className="w-5 h-5 text-secondary animate-spin-slow" />
                <h3 className="font-headline-md text-xl text-primary font-bold">
                  Atölye Kavurma
                </h3>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Kavurma atölyemizde her hasat için özel eğriler oluşturarak asidite ve o gövdeli, ferahlatıcı dengesini kuruyoruz.
              </p>
            </motion.div>

            {/* Detail Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-4 bg-background p-5 border-2 border-primary shadow-[6px_6px_0px_0px_rgba(20,19,18,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300"
            >
              <div className="h-60 w-full overflow-hidden border border-primary bg-surface-container">
                <img 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
                  referrerPolicy="no-referrer"
                  alt="Deneyim"
                  src="https://i.imgur.com/A24TIaL.png"
                />
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-secondary" />
                <h3 className="font-headline-md text-xl text-primary font-bold">
                  Vibe Alanı
                </h3>
              </div>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Burası sıradan bir kahve dükkanı değil; fikirlerinizi büyütebileceğiniz, dostlarınızla eğlenebileceğiniz tam bir yaşam alanı.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
