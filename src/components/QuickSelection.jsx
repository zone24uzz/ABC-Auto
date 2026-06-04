import React from 'react';
import { useApp } from '../context/AppContext';
import { BRANDS } from '../data/brandsData';

const QuickSelection = () => {
  const { activeBrand, setActiveBrand, priceRange, setPriceRange, bodyType, setBodyType, transmission, setTransmission, filteredCars, assets } = useApp();

  const popularBrands = [
    { name: 'Skoda',      logo: assets.rectangle_280_3 },
    { name: 'Kia',        logo: assets.rectangle_281_4 },
    { name: 'Hyundai',    logo: assets.rectangle_280   },
    { name: 'Volkswagen', logo: assets.rectangle_280_1 },
    { name: 'Toyota',     logo: assets.rectangle_280_2 },
    { name: 'Opel',       logo: assets.rectangle_285_2 },
    { name: 'Nissan',     logo: assets.rectangle_285_1 },
    { name: 'Mazda',      logo: assets.rectangle_285   },
  ];

  const priceTicks = [
    { label: '0', val: 0 }, { label: '500т', val: 500000 }, { label: '800т', val: 800000 },
    { label: '1.1м', val: 1100000 }, { label: '1.4м', val: 1400000 }, { label: '2м', val: 2000000 }, { label: '3м', val: 3000000 },
  ];

  const formatPrice = (n) => {
    if (!n) return '0 ₽';
    if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace('.0', '')} млн ₽`;
    return `${(n / 1000).toFixed(0)} тыс ₽`;
  };

  return (
    <section id="quick-select" className="w-full py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-[#EFF0F0] rounded-2xl p-4 sm:p-6 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

          {/* Brands */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            <h2 className="text-xl sm:text-2xl font-black text-dark">Быстрый подбор авто</h2>
            <div className="grid grid-cols-4 sm:grid-cols-4 gap-2 sm:gap-3">
              {popularBrands.map((b) => (
                <button key={b.name} onClick={() => setActiveBrand(activeBrand === b.name ? 'Все' : b.name)}
                  className={`flex flex-col items-center justify-center p-2 sm:p-4 bg-white rounded-xl cursor-pointer transition-all border-2 ${activeBrand === b.name ? 'border-primary ring-2 ring-primary/20 scale-105' : 'border-transparent hover:border-neutral-200 hover:shadow-sm'}`}>
                  <img src={b.logo} alt={b.name} className="h-7 sm:h-9 w-auto object-contain mb-1 sm:mb-2" />
                  <span className="text-[10px] sm:text-xs font-bold text-dark">{b.name}</span>
                </button>
              ))}
            </div>
            {activeBrand !== 'Все' && (
              <button onClick={() => setActiveBrand('Все')} className="self-start text-xs font-semibold text-primary hover:underline flex items-center gap-1">
                Сбросить выбор ({activeBrand}) <span className="font-bold">×</span>
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="lg:col-span-5 bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-neutral-100 flex flex-col gap-5">
            {/* Price */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center text-sm font-bold text-dark">
                <span>Цена</span>
                <span className="text-primary font-black">до {formatPrice(priceRange[1])}</span>
              </div>
              <input type="range" min="500000" max="3000000" step="50000" value={priceRange[1]}
                onChange={e => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary" />
              <div className="flex justify-between text-[10px] text-gray-muted font-bold">
                {priceTicks.map(t => (
                  <button key={t.label} onClick={() => setPriceRange([0, t.val])} className="hover:text-primary transition-colors">{t.label}</button>
                ))}
              </div>
            </div>

            {/* Dropdowns */}
            <div className="grid grid-cols-1 xs:grid-cols-2 gap-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-dark">Тип кузова</label>
                <select value={bodyType} onChange={e => setBodyType(e.target.value)}
                  className="w-full bg-neutral-50 text-xs font-semibold text-dark p-3 rounded-lg border border-neutral-200 cursor-pointer">
                  <option value="Любой">Любой кузов</option>
                  <option value="Седан">Седан</option>
                  <option value="Лифтбек">Лифтбек</option>
                  <option value="Внедорожник">Внедорожник</option>
                  <option value="Хэтчбек">Хэтчбек</option>
                </select>
              </div>
              <div className="flex flex-col gap-1">
                <label className="text-xs font-bold text-dark">Коробка</label>
                <select value={transmission} onChange={e => setTransmission(e.target.value)}
                  className="w-full bg-neutral-50 text-xs font-semibold text-dark p-3 rounded-lg border border-neutral-200 cursor-pointer">
                  <option value="Любая">Любая</option>
                  <option value="Механика">Механика</option>
                  <option value="Автомат">Автомат</option>
                  <option value="Робот">Робот</option>
                </select>
              </div>
            </div>

            <a
              href={activeBrand !== 'Все' && BRANDS[activeBrand.toLowerCase()] ? `/brand/${activeBrand.toLowerCase()}` : '/catalog'}
              className="bg-primary text-white text-center text-sm font-bold uppercase tracking-wider py-3.5 px-6 rounded-lg hover:bg-primary-hover hover-glow transition-all flex items-center justify-center gap-2 w-full">
              Показать {filteredCars.length} авто
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default QuickSelection;
