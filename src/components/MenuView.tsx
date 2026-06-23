import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MenuItem } from '../types';
import { Sparkles, ShoppingBag } from 'lucide-react';

export default function MenuView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Hepsi');
  const filterRef = React.useRef<HTMLDivElement>(null);

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    if (filterRef.current) {
      const elementRect = filterRef.current.getBoundingClientRect();
      const absoluteElementTop = elementRect.top + window.scrollY;
      const offset = 80; // offset to account for top sticky navigation
      window.scrollTo({
        top: absoluteElementTop - offset,
        behavior: 'smooth'
      });
    }
  };

  const categories = [
    'Hepsi',
    'Soğuk Kahveler',
    'Soğuk Matcha Latteler',
    'Sandviçler',
    'Tatlılar'
  ];

  const menuItems: MenuItem[] = [
    // Soğuk Kahveler
    {
      id: 'iced-americano',
      title: 'Iced Americano',
      price: '₺220',
      description: 'Zengin aromalı, serinletici ve keskin bir filtre kahve klasiği.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86958525/7ee99bf3-c470-4db7-8803-7d93250de123.jpg?width=400',
      category: 'Soğuk Kahveler'
    },
    {
      id: 'iced-latte',
      title: 'Iced Latte',
      price: '₺300',
      description: 'Usta ellerde pürüzsüzleştirilmiş ipeksi süt köpüğü ve taze espresso uyumu.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86958536/52671848-ae43-4350-a3a0-bd463ca29743.jpg?width=400',
      category: 'Soğuk Kahveler',
      badge: 'KLASİK'
    },
    {
      id: 'iced-mocha',
      title: 'Iced Mocha',
      price: '₺340',
      description: 'Zengin Belçika çikolatası aromalı espresso ve soğuk sütün eşsiz birleşimi.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86958532/296646cc-3313-4587-9b3e-7e6d289d791f.jpg?width=400',
      category: 'Soğuk Kahveler'
    },
    {
      id: 'iced-blondie-latte',
      title: 'Iced Blondie Latte',
      price: '₺340',
      description: 'Yumuşak içimli sarışın espresso kavurması ve tatlı vanilya dokunuşu.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86958492/24794668-6628-49cd-a454-7f01cbb6a1ae.jpg?width=400',
      category: 'Soğuk Kahveler',
      badge: 'YUMUŞAK İÇİM'
    },
    {
      id: 'iced-coconut-mocha',
      title: 'Iced Coconut Mocha',
      price: '₺360',
      description: 'Hindistan cevizi rüzgarı ile tatlandırılmış, çikolatalı ve serinletici mocha.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86958510/782e4820-1c60-47ed-bb36-6eb64de5df76.jpg?width=400',
      category: 'Soğuk Kahveler'
    },
    {
      id: 'iced-white-mocha',
      title: 'Iced White Mocha',
      price: '₺300',
      description: 'Beyaz çikolata sosu, taze espresso ve soğuk süt ile hazırlanan tatlı esinti.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86958558/a30e8b81-3457-4bf5-b8cd-f77f7d03f89c.jpg?width=400',
      category: 'Soğuk Kahveler'
    },
    {
      id: 'iced-salted-caramel-latte',
      title: 'Iced Salted Caramel Latte',
      price: '₺336',
      description: 'Tuzlu karamelin o bağımlılık yapan tatlı-tuzlu dengesi, buz gibi espresso ile.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86958507/a9bab4d0-3431-444a-868b-cc3ebb1bb3a0.jpg?width=400',
      category: 'Soğuk Kahveler',
      badge: 'ÇOK POPÜLER'
    },
    {
      id: 'iced-lotus-latte',
      title: 'Iced Lotus Latte',
      price: '₺336',
      description: 'Efsanevi Lotus Biscoff kreması ve bisküvi parçalarıyla zenginleştirilmiş özel latte.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86958515/18a05d81-87e5-4dfd-b391-fc6a93beaa37.jpg?width=400',
      category: 'Soğuk Kahveler'
    },
    {
      id: 'iced-tiramisu-latte',
      title: 'Iced Tiramisu Latte',
      price: '₺336',
      description: 'İtalyan klasiği tiramisu lezzetini fincanınıza taşıyan, mascarpone aromalı kahve keyfi.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86958521/0f9bde3c-c0d7-486e-a15e-e86048335396.jpg?width=400',
      category: 'Soğuk Kahveler'
    },
    // Soğuk Matcha Latteler
    {
      id: 'iced-early-grey-matcha',
      title: 'Iced Early Grey Matcha Latte',
      price: '₺430',
      description: 'Earl grey bergamot aroması ile seremoniyel matcha yeşil çayının sıra dışı harmonisi.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87041062/f2a7d6c6-7869-4e79-825c-e154a57badb7.jpg?width=400',
      category: 'Soğuk Matcha Latteler'
    },
    {
      id: 'iced-strawberry-matcha',
      title: 'Iced Strawberry Matcha Latte',
      price: '₺430',
      description: 'Taze çilek püresi, soğuk süt ve üst katmanda birinci sınıf matcha yeşili.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86954346/43bc4074-2051-40dc-bb34-c46a17e4f044.jpg?width=400',
      category: 'Soğuk Matcha Latteler',
      badge: 'ÇOK SATAN'
    },
    {
      id: 'iced-blue-strawberry-matcha',
      title: 'Iced Blue Strawberry Matcha Latte',
      price: '₺430',
      description: 'Mavi kelebek sarmaşığı çiçeği (blue spirulina), tatlı çilek ve matcha katmanları.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87041061/a63de87f-b6ff-4553-a671-3ecaff68848b.jpg?width=400',
      category: 'Soğuk Matcha Latteler',
      badge: 'ÖZEL SUNUM'
    },
    {
      id: 'iced-matcha-basic',
      title: 'Iced Matcha Latte',
      price: '₺423',
      description: 'Özenle elenmiş saf seremoniyel matcha çayının pürüzsüz soğuk sütle dansı.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86955185/bf7d3315-9110-405b-9124-2d7ed2accec0.jpg?width=400',
      category: 'Soğuk Matcha Latteler'
    },
    {
      id: 'iced-coconut-matcha',
      title: 'Iced Coconut Matcha Latte',
      price: '₺430',
      description: 'Matcha çayının ferahlığını tropikal hindistan cevizi sütü aromasıyla taçlandırın.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87041064/f897c4f4-10d8-4ed9-84f8-05a7e09b4f4d.jpg?width=400',
      category: 'Soğuk Matcha Latteler'
    },
    {
      id: 'iced-raspberry-matcha',
      title: 'Iced Raspberry Matcha Latte',
      price: '₺420',
      description: 'Mayhoş frambuaz sosu katmanı üzerinde soğuk süt ve kadifemsi matcha bitişi.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87041067/71492411-0281-47ee-9402-1442b102cee3.jpg?width=400',
      category: 'Soğuk Matcha Latteler'
    },
    {
      id: 'iced-peanut-butter-jelly-matcha',
      title: 'Iced Peanut Butter Jelly Matcha Latte',
      price: '₺430',
      description: 'Zengin fıstık ezmesi dokusu ve meyveli jöle lezzetinin matcha ile şaşırtıcı uyumu.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87041068/7c75a0f9-f891-493d-9acb-63286e843cfd.jpg?width=400',
      category: 'Soğuk Matcha Latteler',
      badge: 'İMZA DENEYİM'
    },
    {
      id: 'iced-blondie-matcha',
      title: 'Iced Blondie Matcha Latte',
      price: '₺445',
      description: 'Hafif kavruk karamelize beyaz çikolata aroması ile zenginleştirilmiş gurme matcha.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/86954998/c2cd0ba4-ca92-4153-b867-d91325a874f0.jpg?width=400',
      category: 'Soğuk Matcha Latteler'
    },
    {
      id: 'iced-milkjam-matcha',
      title: 'Iced Süt Reçeli Matcha Latte',
      price: '₺430',
      description: 'Geleneksel yoğun karamelli süt reçeli ile tatlandırılmış efsanevi imza lezzet.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87046146/4b6d2aa7-58f7-42e2-ae6d-aa7080ae5471.jpg?width=400',
      category: 'Soğuk Matcha Latteler',
      badge: 'İMZA TARİF'
    },
    // Sandviçler
    {
      id: 'ege-sandwich',
      title: 'Ege Sandviç',
      price: '₺550',
      description: 'Ezine peyniri, kurutulmuş domates ve ev yapımı taze pesto soslu ekşi maya ekmek keyfi.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87046992/d42478e9-7885-4580-a103-4a8a2caf1a4c.jpg?width=400',
      category: 'Sandviçler',
      badge: 'GÜNLÜK TAZE'
    },
    {
      id: 'truf-sandwich',
      title: 'Trüf Sandviç',
      price: '₺470',
      description: 'Özel trüflü mayonez sosu ve kaliteli şarküteri malzemeleriyle gurme bir öğle arası.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/vj4c/product/87130191/0d7ee047-0454-48f8-af84-325fc186d43c.jpg?width=400',
      category: 'Sandviçler'
    },
    // Tatlılar
    {
      id: 'cookie-sticks',
      title: 'Cookie Sticks (4 Adet)',
      price: '₺490',
      description: 'Dışı çıtır, içi yumuşacık akışkan çikolatalı ve fındıklı özel bisküvi çubukları.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87073691/438e073e-66e6-4922-a910-03c453d63261.jpg?width=400',
      category: 'Tatlılar',
      badge: 'EV YAPIMI'
    },
    {
      id: 'chocolate-egg',
      title: 'Chocolate Egg (Adet)',
      price: '₺460',
      description: 'Ağızda eriyen yoğun Belçika çikolatalı yumurta formunda eşsiz bir gurme tatlı.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87073693/17443d99-452b-48f9-a956-1cb0e45fdbd9.jpg?width=400',
      category: 'Tatlılar'
    },
    {
      id: 'fit-brownie',
      title: 'Fit Brownie (Dilim)',
      price: '₺450',
      description: 'Şeker ilavesiz, yüksek lifli ve unsuz, çikolata krizlerinizi masumca çözen dilim.',
      image: 'https://images.deliveryhero.io/image/fd-tr/Products/78279418.jpg?width=400',
      category: 'Tatlılar',
      badge: 'FİT DOSTU'
    },
    {
      id: 'beyaz-cikolatali-brownie',
      title: 'Beyaz Çikolatalı Brownie (Dilim)',
      price: '₺440',
      description: 'Klasik yoğun çikolatalı brownie üzerinde pürüzsüz beyaz çikolata kaplaması ve sosu.',
      image: 'https://images.deliveryhero.io/image/global-menu-service/YS_TR/vendor/eziv/product/87073690/b1081894-2e6e-405d-908b-61b6d66deafd.jpg?width=400',
      category: 'Tatlılar'
    }
  ];

  const filteredItems = selectedCategory === 'Hepsi'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="w-full pt-28 pb-12 bg-background">
      {/* Hero Title Section */}
      <section className="px-6 md:px-margin-desktop max-w-container-max mx-auto py-12 text-center">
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
          <h1 className="font-headline-xl text-5xl md:text-6xl text-primary font-bold tracking-tight">
            Nitelikli Menümüz
          </h1>
          <p className="text-on-surface-variant max-w-2xl mx-auto font-body-lg text-lg md:text-xl">
            Taze malzemelerle titizlikle hazırlanmış imza kahvelerimiz, özgün sandviçlerimiz ve el yapımı özel tatlılarımız.
          </p>
        </motion.div>
      </section>

      {/* Category Filter (Sticky Navigation) */}
      <div 
        ref={filterRef}
        className="sticky top-[72px] bg-background/95 backdrop-blur-md z-40 border-b-2 border-primary mb-12"
      >
        <div className="max-w-container-max mx-auto px-6 md:px-margin-desktop">
          <div className="flex flex-wrap items-center justify-center gap-3 py-5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`font-label-md text-sm transition-all px-5 py-2.5 cursor-pointer select-none border-2 border-primary shadow-[3px_3px_0px_0px_rgba(20,19,18,1)] active:translate-y-0.5 active:shadow-[1px_1px_0px_0px_rgba(20,19,18,1)] duration-150 ${
                    isActive
                      ? 'bg-secondary text-white font-bold'
                      : 'bg-surface-container text-primary hover:bg-tertiary hover:text-on-tertiary font-semibold'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Content Grid */}
      <div className="px-6 md:px-margin-desktop max-w-container-max mx-auto pb-section-gap">
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group bg-surface-container-low border-2 border-primary p-5 flex flex-col justify-between h-full shadow-[6px_6px_0px_0px_rgba(20,19,18,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all duration-300"
              >
                <div>
                  <div className="aspect-square w-full mb-5 overflow-hidden relative border-2 border-primary bg-surface-container">
                    <img 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                      referrerPolicy="no-referrer"
                      alt={item.title}
                      src={item.image}
                    />
                    {item.badge && (
                      <div className="absolute top-3 left-3 bg-tertiary text-on-tertiary px-3.5 py-1.5 font-bold font-label-sm text-xs uppercase tracking-wider border border-primary shadow-[2px_2px_0px_0px_rgba(20,19,18,1)]">
                        {item.badge}
                      </div>
                    )}
                  </div>
                  
                  <div className="flex justify-between items-start mb-3 gap-4">
                    <h3 className="font-headline-md text-2xl text-primary font-bold group-hover:text-secondary transition-colors leading-tight">
                      {item.title}
                    </h3>
                    <span className="font-label-md text-base text-secondary font-extrabold whitespace-nowrap bg-secondary-container px-3 py-1 border border-secondary/20 rounded-md">
                      {item.price}
                    </span>
                  </div>
                  
                  <p className="text-on-surface-variant font-body-md text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant/30 flex items-center justify-between text-xs font-bold text-primary">
                  <span className="bg-surface-container px-3 py-1 rounded border border-primary/10">
                    {item.category}
                  </span>
                  <div className="flex items-center gap-1 text-secondary">
                    <ShoppingBag className="w-4 h-4" />
                    <span>Şubede Hazır</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* If no items found */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 text-on-surface-variant font-bold">
            Bu kategoride henüz ürün bulunmamaktadır.
          </div>
        )}

        {/* Security & Payment Footer info */}
        <div className="mt-20 pt-8 border-t-2 border-primary flex flex-col md:flex-row justify-between items-center gap-6">
          <span className="font-label-md text-xs text-on-surface-variant tracking-wide font-medium">
            ⚡ Tüm şubelerimizde ödemelerinizi hızlı ve temassız şekilde gerçekleştirebilirsiniz. Vibe check her zaman tam puan!
          </span>
          <div className="flex gap-4">
            <img 
              className="h-6 opacity-80 border border-primary/10 p-0.5 bg-white" 
              referrerPolicy="no-referrer"
              alt="Payment Methods"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdSRZgMqjXL4L4PwBcHxzd7GGYZY869BZ00XIumDjZC1CsMs44l07eLIh3uyChcxziIHNWf9JyK-7uMFK9jrpTwuku1-77MTONJ8PRmQvAdCpb1H1j3dZIsomDF020JV8wWuJxbzh8yAsYI_niI1VrmPHi_Rybi1AaR74U7HerYQoFKkwKhctWrXSM9RzG50xLGnwbolW6y1J-rXHr1vTfCLBoJuMOXC2O5knH1sBKGUVAMWxVCTPvaDCbYoAPZBEsulFgCE-Ey4oH"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
