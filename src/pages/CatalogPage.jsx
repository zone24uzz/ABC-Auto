import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Modals from '../components/Modals';

const ALL_BRANDS = [
  'Kia','Hyundai','Skoda','Volkswagen','Audi','Toyota','BMW','Mercedes',
  'Opel','Nissan','Mazda','Mitsubishi','Lada','Renault','Ford','Chevrolet',
  'Chery','Haval','Geely','SsangYong','Honda','Suzuki','Peugeot','Citroen',
  'Lifan','Datsun','FAW','UAZ',
];

const ITEMS_PER_PAGE = 6;

const CarCard = ({ car, isFav, isComp, onFav, onComp, onModal, activeTooltip, setActiveTooltip }) => {
  const fmt = n => n.toLocaleString('ru-RU');
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col relative group">
      {/* Fav / Compare */}
      <div className="absolute top-3 right-3 z-10 flex gap-1.5">
        {[
          { active: isComp, fn: onComp, path: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z', fill: false },
          { active: isFav, fn: onFav, path: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-7.682-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', fill: true },
        ].map((btn, i) => (
          <button key={i} onClick={btn.fn}
            className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm cursor-pointer transition-all ${btn.active ? 'bg-primary text-white' : 'bg-white/80 text-dark hover:text-primary'}`}>
            <svg className="w-4 h-4" fill={btn.active && btn.fill ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={btn.path}/>
            </svg>
          </button>
        ))}
      </div>
      {/* Image */}
      <Link to={`/car/${car.id}`} className="w-full h-44 bg-neutral-100 flex items-center justify-center p-4 relative overflow-hidden">
        <img src={car.image} alt={`${car.brand} ${car.model}`}
          className="max-w-[85%] max-h-[85%] object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500"/>
        <div className="absolute bottom-2 left-3 flex flex-col gap-1">
          {car.isOfferOfDay && <span className="bg-primary text-white text-[9px] font-black uppercase py-0.5 px-2 rounded-md">Предложение дня</span>}
          <span className="bg-white/90 text-primary text-[10px] font-black py-0.5 px-2 rounded-md shadow-sm">Выгода до {fmt(car.benefit)} ₽</span>
        </div>
      </Link>
      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <Link to={`/car/${car.id}`} className="hover:text-primary transition-colors">
          <h3 className="text-base font-black text-dark leading-snug">{car.brand} {car.model}</h3>
        </Link>
        <p className="text-xs text-gray-text font-bold mt-0.5">{car.version}</p>
        {/* Specs */}
        <div className="grid grid-cols-4 gap-1.5 mt-3 text-[10px] font-bold text-dark">
          {[
            { v: car.consumption, d: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5' },
            { v: car.power, d: 'M13 10V3L4 14h7v7l9-11h-7z' },
            { v: car.acceleration, d: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
            { v: car.speed, d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10' },
          ].map(({ v, d }, i) => (
            <div key={i} className="bg-neutral-100 rounded-md p-1.5 flex flex-col items-center gap-1 text-center">
              <svg className="w-3.5 h-3.5 text-gray-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={d}/>
              </svg>
              <span>{v}</span>
            </div>
          ))}
        </div>
        {/* Gifts */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-[10px] text-gray-text font-bold">Подарки:</span>
          <div className="flex gap-1">
            {car.gifts.map((gift, gi) => {
              const tid = `${car.id}-${gi}`;
              return (
                <div key={gift} className="relative" onMouseEnter={() => setActiveTooltip(tid)} onMouseLeave={() => setActiveTooltip(null)}>
                  <div className="w-5 h-5 bg-dark hover:bg-primary text-white rounded-full flex items-center justify-center cursor-pointer transition-colors">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                    </svg>
                  </div>
                  {activeTooltip === tid && (
                    <div className="absolute bottom-7 left-1/2 -translate-x-1/2 bg-dark text-white text-[10px] font-bold py-1 px-2 rounded shadow-lg whitespace-nowrap z-20">
                      {gift}<div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-dark"/>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        {/* Price */}
        <div className="mt-4 pt-3 border-t border-neutral-100 flex items-baseline justify-between">
          <div>
            <span className="text-xs text-gray-text line-through block">{fmt(car.oldPrice)} ₽</span>
            <span className="text-xl font-black text-dark leading-none mt-0.5 block">от {fmt(car.price)} ₽</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-gray-text uppercase tracking-wider block">В кредит от</span>
            <span className="text-xs font-black text-primary block mt-0.5">{fmt(car.creditMonthly)} ₽/мес.</span>
          </div>
        </div>
        {/* Buttons */}
        <div className="mt-4 grid grid-cols-3 gap-1.5 text-[10px] font-bold uppercase tracking-wider">
          <button onClick={() => onModal('booking')} className="bg-neutral-100 hover:bg-neutral-200 text-dark py-3 rounded-lg cursor-pointer border border-neutral-200 transition-colors">Резерв</button>
          <button onClick={() => onModal('callback')} className="bg-dark hover:bg-neutral-800 text-white py-3 rounded-lg cursor-pointer transition-colors">Детали</button>
          <button onClick={() => onModal('credit')} className="bg-primary hover:bg-primary-hover text-white py-3 rounded-lg cursor-pointer hover-glow transition-colors">Купить</button>
        </div>
      </div>
    </div>
  );
};

const FilterPanel = ({ activeBrand, setActiveBrand, priceRange, setPriceRange, bodyType, setBodyType, transmission, setTransmission, filteredCount, onClose }) => {
  const reset = () => { setActiveBrand('Все'); setPriceRange([0, 3000000]); setBodyType('Любой'); setTransmission('Любая'); };
  const fmtP = n => n >= 1000000 ? `${(n/1000000).toFixed(1).replace('.0','')} млн` : `${(n/1000).toFixed(0)} тыс`;
  return (
    <div className="flex flex-col gap-5">
      {/* Brands */}
      <div>
        <p className="text-xs font-black text-dark uppercase tracking-wider mb-3">Марка</p>
        <div className="grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-4 xl:grid-cols-5 gap-1.5">
          {ALL_BRANDS.map(b => (
            <button key={b} onClick={() => setActiveBrand(activeBrand === b ? 'Все' : b)}
              className={`text-[11px] font-bold py-2 px-1 rounded-lg cursor-pointer transition-all border text-center leading-none ${
                activeBrand === b ? 'bg-primary text-white border-primary' : 'bg-white text-dark border-neutral-200 hover:border-primary hover:text-primary'
              }`}>{b}</button>
          ))}
        </div>
      </div>
      {/* Price */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs font-bold text-dark">
          <span>Цена</span>
          <span className="text-primary font-black">до {fmtP(priceRange[1])} ₽</span>
        </div>
        <input type="range" min="500000" max="3000000" step="50000" value={priceRange[1]}
          onChange={e => setPriceRange([0, parseInt(e.target.value)])}
          className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary"/>
        <div className="flex justify-between text-[10px] text-gray-muted font-bold">
          {['0','500т','1м','2м','3м'].map(t => <span key={t}>{t}</span>)}
        </div>
      </div>
      {/* Selects */}
      <div className="grid grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-black text-dark uppercase tracking-wider">Кузов</label>
          <select value={bodyType} onChange={e => setBodyType(e.target.value)}
            className="w-full bg-neutral-50 text-xs font-semibold text-dark p-3 rounded-lg border border-neutral-200 cursor-pointer">
            {['Любой','Седан','Лифтбек','Внедорожник','Хэтчбек'].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-[10px] font-black text-dark uppercase tracking-wider">Коробка</label>
          <select value={transmission} onChange={e => setTransmission(e.target.value)}
            className="w-full bg-neutral-50 text-xs font-semibold text-dark p-3 rounded-lg border border-neutral-200 cursor-pointer">
            {['Любая','Механика','Автомат','Робот'].map(v => <option key={v} value={v}>{v}</option>)}
          </select>
        </div>
      </div>
      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <button onClick={reset} className="text-xs font-bold text-primary border border-primary py-3 px-5 rounded-lg hover:bg-primary hover:text-white transition-all cursor-pointer">
          Сбросить
        </button>
        <button onClick={onClose}
          className="flex-1 bg-primary text-white text-sm font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
          Показать {filteredCount} авто
        </button>
      </div>
    </div>
  );
};

const CatalogPage = () => {
  const {
    cars, favorites, comparison,
    toggleFavorite, toggleComparison,
    activeBrand, setActiveBrand,
    priceRange, setPriceRange,
    bodyType, setBodyType,
    transmission, setTransmission,
    setModal, setModalData,
  } = useApp();

  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [activeTooltip, setActiveTooltip] = useState(null);
  const [sortBy, setSortBy] = useState('default');
  const [filterOpen, setFilterOpen] = useState(false);

  const filtered = cars.filter(car => {
    const mb = activeBrand === 'Все' || car.brand.toLowerCase() === activeBrand.toLowerCase();
    const mp = car.price >= priceRange[0] && car.price <= priceRange[1];
    const mbo = bodyType === 'Любой' || car.body.toLowerCase() === bodyType.toLowerCase();
    const mt = transmission === 'Любая' || car.transmission.toLowerCase() === transmission.toLowerCase();
    return mb && mp && mbo && mt;
  });

  const sorted = [...filtered].sort((a, b) =>
    sortBy === 'price_asc' ? a.price - b.price : sortBy === 'price_desc' ? b.price - a.price : 0
  );

  const visible = sorted.slice(0, visibleCount);

  const openModal = (type, car) => {
    setModalData({ carId: car.id, carName: `${car.brand} ${car.model} ${car.version}`, price: car.price, creditMonthly: car.creditMonthly, image: car.image });
    setModal(type);
  };

  const hasActiveFilters = activeBrand !== 'Все' || priceRange[1] < 3000000 || bodyType !== 'Любой' || transmission !== 'Любая';

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-dark">
      <Header />

      {/* Mobile filter drawer backdrop */}
      {filterOpen && (
        <div className="fixed inset-0 z-40 bg-dark/60 backdrop-blur-sm lg:hidden" onClick={() => setFilterOpen(false)}/>
      )}

      {/* Mobile filter drawer */}
      <div className={`fixed inset-y-0 left-0 z-50 w-[85vw] max-w-sm bg-white shadow-2xl lg:hidden transition-transform duration-300 overflow-y-auto ${filterOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100 sticky top-0 bg-white z-10">
          <h2 className="text-base font-black text-dark">Фильтры</h2>
          <button onClick={() => setFilterOpen(false)} className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-primary hover:text-white flex items-center justify-center text-dark cursor-pointer transition-colors">
            <span className="text-lg font-black leading-none">×</span>
          </button>
        </div>
        <div className="p-5">
          <FilterPanel
            activeBrand={activeBrand} setActiveBrand={setActiveBrand}
            priceRange={priceRange} setPriceRange={setPriceRange}
            bodyType={bodyType} setBodyType={setBodyType}
            transmission={transmission} setTransmission={setTransmission}
            filteredCount={filtered.length}
            onClose={() => setFilterOpen(false)}
          />
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:py-8 lg:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-text font-semibold mb-4 sm:mb-6">
          <Link to="/" className="hover:text-primary transition-colors">Главная</Link>
          <span className="text-gray-muted">›</span>
          <span className="text-dark">Каталог авто</span>
        </nav>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-dark mb-5 sm:mb-7">Каталог авто</h1>

        {/* Desktop Filter Panel */}
        <div className="hidden lg:block bg-[#EFF0F0] rounded-2xl p-6 mb-8">
          <FilterPanel
            activeBrand={activeBrand} setActiveBrand={setActiveBrand}
            priceRange={priceRange} setPriceRange={setPriceRange}
            bodyType={bodyType} setBodyType={setBodyType}
            transmission={transmission} setTransmission={setTransmission}
            filteredCount={filtered.length}
            onClose={() => {}}
          />
        </div>

        {/* Toolbar: mobile filter btn + count + sort */}
        <div className="flex items-center justify-between gap-3 mb-5 sm:mb-6">
          <div className="flex items-center gap-3">
            {/* Mobile filter button */}
            <button onClick={() => setFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-dark text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-lg cursor-pointer hover:bg-neutral-800 transition-colors relative">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"/>
              </svg>
              Фильтры
              {hasActiveFilters && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary rounded-full text-[9px] font-black flex items-center justify-center">!</span>}
            </button>
            <p className="text-sm font-bold text-dark">
              <span className="text-primary font-black">{filtered.length}</span> авто
            </p>
          </div>
          {/* Sort */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs text-gray-text font-semibold">Сортировка:</span>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)}
              className="text-xs font-bold text-dark bg-neutral-100 border border-neutral-200 py-2.5 px-3 rounded-lg cursor-pointer">
              <option value="default">По умолчанию</option>
              <option value="price_asc">Дешевле</option>
              <option value="price_desc">Дороже</option>
            </select>
          </div>
        </div>

        {/* Active filters chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mb-5">
            {activeBrand !== 'Все' && (
              <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-bold py-1.5 px-3 rounded-full">
                {activeBrand}
                <button onClick={() => setActiveBrand('Все')} className="ml-0.5 hover:text-primary-hover font-black">×</button>
              </span>
            )}
            {bodyType !== 'Любой' && (
              <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-bold py-1.5 px-3 rounded-full">
                {bodyType}
                <button onClick={() => setBodyType('Любой')} className="ml-0.5 font-black">×</button>
              </span>
            )}
            {transmission !== 'Любая' && (
              <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-bold py-1.5 px-3 rounded-full">
                {transmission}
                <button onClick={() => setTransmission('Любая')} className="ml-0.5 font-black">×</button>
              </span>
            )}
          </div>
        )}

        {/* Grid */}
        {visible.length === 0 ? (
          <div className="bg-neutral-50 rounded-2xl p-10 sm:p-16 text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 bg-neutral-200 rounded-full flex items-center justify-center">
              <svg className="w-7 h-7 text-gray-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
            </div>
            <p className="text-base font-black text-dark">Автомобили не найдены</p>
            <p className="text-sm text-gray-text">Попробуйте изменить параметры фильтра</p>
            <button onClick={() => { setActiveBrand('Все'); setPriceRange([0,3000000]); setBodyType('Любой'); setTransmission('Любая'); }}
              className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-lg hover:bg-primary-hover cursor-pointer transition-colors">
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
              {visible.map(car => (
                <CarCard
                  key={car.id}
                  car={car}
                  isFav={favorites.includes(car.id)}
                  isComp={comparison.includes(car.id)}
                  onFav={() => toggleFavorite(car.id)}
                  onComp={() => toggleComparison(car.id)}
                  onModal={(type) => openModal(type, car)}
                  activeTooltip={activeTooltip}
                  setActiveTooltip={setActiveTooltip}
                />
              ))}
            </div>

            {/* Show more */}
            {visibleCount < sorted.length && (
              <div className="flex justify-center mt-8 sm:mt-10">
                <button onClick={() => setVisibleCount(v => v + ITEMS_PER_PAGE)}
                  className="bg-primary text-white text-sm font-bold uppercase tracking-wider py-4 px-10 sm:px-16 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                  Показать ещё ({sorted.length - visibleCount})
                </button>
              </div>
            )}
          </>
        )}

        {/* SEO Text */}
        <div className="mt-12 sm:mt-16 border-t border-neutral-100 pt-8 sm:pt-12">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-4">Каталог новых автомобилей в наличии</h2>
          <p className="text-sm text-gray-text font-medium leading-relaxed mb-5">
            Автосалон ABC AUTO предлагает широкий выбор новых автомобилей от ведущих мировых производителей. В нашем каталоге вы найдёте Skoda, Kia, Hyundai, Volkswagen, Toyota и многие другие марки по лучшим ценам с официальной гарантией. Все автомобили в наличии с ПТС, готовы к выдаче в день обращения.
          </p>
          <h3 className="text-base sm:text-lg font-black text-dark mb-3">Покупка в кредит от 1.9%</h3>
          <p className="text-sm text-gray-text font-medium leading-relaxed mb-5">
            Более 20 банков-партнёров, одобрение за 30 минут по 2 документам. Первоначальный взнос от 0%. Льготные программы: «Первый автомобиль», «Семейный автомобиль», «Экспресс-кредит».
          </p>
          <h3 className="text-base sm:text-lg font-black text-dark mb-3">Trade-in: обменяйте старый автомобиль</h3>
          <p className="text-sm text-gray-text font-medium leading-relaxed">
            Бесплатная оценка авто за 15 минут, стоимость идёт в зачёт покупки. Дополнительная скидка до 150 000 ₽ при обмене. Все документы оформляются в салоне.
          </p>
        </div>
      </main>

      <Footer />
      <Modals />
    </div>
  );
};

export default CatalogPage;
