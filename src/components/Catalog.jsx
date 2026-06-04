import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Catalog = () => {
  const { filteredCars, favorites, comparison, toggleFavorite, toggleComparison, setModal, setModalData, setActiveBrand, setPriceRange, setBodyType, setTransmission } = useApp();
  const [activeTooltip, setActiveTooltip] = useState(null);

  const fmt = (n) => n.toLocaleString('ru-RU');

  const resetFilters = () => {
    setActiveBrand('Все'); setPriceRange([0, 3000000]); setBodyType('Любой'); setTransmission('Любая');
  };

  const openModal = (type, car) => {
    setModalData({ carId: car.id, carName: `${car.brand} ${car.model} ${car.version}`, price: car.price, creditMonthly: car.creditMonthly, image: car.image });
    setModal(type);
  };

  return (
    <section id="catalog" className="w-full py-10 sm:py-16 bg-neutral-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark tracking-tight">Автомобили в наличии с ПТС</h2>
            <p className="text-xs sm:text-sm text-gray-text mt-1 font-semibold">Гарантия лучшей цены и одобрение кредита онлайн</p>
          </div>
          <div className="text-xs font-bold text-gray-text bg-white border border-neutral-200 py-2 px-4 rounded-lg self-start sm:self-auto">
            Показано: <span className="text-primary font-black">{filteredCars.length}</span> авто
          </div>
        </div>

        {filteredCars.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-neutral-200 flex flex-col items-center gap-4">
            <div className="w-14 h-14 bg-neutral-100 rounded-full flex items-center justify-center text-gray-muted">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-black text-dark">Автомобили не найдены</h3>
            <p className="text-sm text-gray-text max-w-sm">Попробуйте изменить параметры поиска</p>
            <button onClick={resetFilters} className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-lg hover:bg-primary-hover cursor-pointer transition-colors">
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {filteredCars.map(car => {
              const isFav = favorites.includes(car.id);
              const isComp = comparison.includes(car.id);
              return (
                <div key={car.id} className="bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1 relative group">

                  {/* Actions */}
                  <div className="absolute top-3 right-3 z-10 flex gap-1.5">
                    {[
                      { active: isComp, toggle: () => toggleComparison(car.id), icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z' },
                      { active: isFav, toggle: () => toggleFavorite(car.id), icon: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-7.682-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', filled: isFav },
                    ].map((btn, idx) => (
                      <button key={idx} onClick={btn.toggle}
                        className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm cursor-pointer transition-all ${btn.active ? 'bg-primary text-white' : 'bg-white/80 text-dark hover:text-primary backdrop-blur-sm'}`}>
                        <svg className="w-4 h-4" fill={btn.filled ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={btn.icon} />
                        </svg>
                      </button>
                    ))}
                  </div>

                  {/* Image — click goes to car page */}
                  <Link to={`/car/${car.id}`} className="w-full h-44 sm:h-52 bg-neutral-100 flex items-center justify-center p-4 relative overflow-hidden block">
                    <img src={car.image} alt={`${car.brand} ${car.model}`}
                      className="max-w-[85%] max-h-[85%] object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute bottom-3 left-3 flex flex-col gap-1">
                      {car.isOfferOfDay && (
                        <span className="bg-primary text-white text-[9px] font-black uppercase tracking-wider py-0.5 px-2 rounded-md">Предложение дня</span>
                      )}
                      <span className="bg-white/90 text-primary text-[10px] font-black py-0.5 px-2 rounded-md shadow-sm backdrop-blur-sm">Выгода до {fmt(car.benefit)} ₽</span>
                    </div>
                  </Link>

                  {/* Info */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col">
                    <Link to={`/car/${car.id}`} className="hover:text-primary transition-colors">
                      <h3 className="text-base sm:text-lg font-black text-dark leading-snug">{car.brand} {car.model}</h3>
                    </Link>
                    <p className="text-xs text-gray-text font-bold mt-0.5">{car.version}</p>

                    {/* Specs */}
                    <div className="grid grid-cols-4 gap-1.5 sm:gap-2 mt-3 text-[10px] text-dark font-bold">
                      {[
                        { val: car.consumption, icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4' },
                        { val: car.power, icon: 'M13 10V3L4 14h7v7l9-11h-7z' },
                        { val: car.acceleration, icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
                        { val: car.speed, icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2z' },
                      ].map(({ val, icon }, i) => (
                        <div key={i} className="bg-neutral-100 rounded-md p-1.5 flex flex-col items-center gap-1 text-center">
                          <svg className="w-3.5 h-3.5 text-gray-text" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon} />
                          </svg>
                          <span className="leading-tight">{val}</span>
                        </div>
                      ))}
                    </div>

                    {/* Gifts */}
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-[10px] text-gray-text font-bold">Подарки:</span>
                      <div className="flex gap-1">
                        {car.gifts.map((gift, gIdx) => {
                          const tid = `${car.id}-${gIdx}`;
                          return (
                            <div key={gift} className="relative" onMouseEnter={() => setActiveTooltip(tid)} onMouseLeave={() => setActiveTooltip(null)}>
                              <div className="w-5 h-5 bg-dark hover:bg-primary text-white rounded-full flex items-center justify-center cursor-pointer transition-colors">
                                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/>
                                </svg>
                              </div>
                              {activeTooltip === tid && (
                                <div className="absolute bottom-7 left-1/2 -translate-x-1/2 bg-dark text-white text-[10px] font-bold py-1 px-2 rounded shadow-lg whitespace-nowrap z-20">
                                  {gift}
                                  <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-dark"></div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Prices */}
                    <div className="mt-4 pt-3 border-t border-neutral-100 flex items-baseline justify-between">
                      <div>
                        <span className="text-xs text-gray-text line-through block">{fmt(car.oldPrice)} ₽</span>
                        <span className="text-xl sm:text-2xl font-black text-dark leading-none mt-0.5 block">от {fmt(car.price)} ₽</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-gray-text uppercase tracking-wider block">В кредит от</span>
                        <span className="text-xs font-black text-primary block mt-0.5">от {fmt(car.creditMonthly)} ₽/мес.</span>
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="mt-4 grid grid-cols-3 gap-1.5 sm:gap-2 text-[10px] font-bold uppercase tracking-wider">
                      <button onClick={() => openModal('booking', car)} className="bg-neutral-100 hover:bg-neutral-200 text-dark py-3 rounded-lg cursor-pointer transition-colors border border-neutral-200">Резерв</button>
                      <button onClick={() => openModal('callback', car)} className="bg-dark hover:bg-neutral-800 text-white py-3 rounded-lg cursor-pointer transition-colors">Детали</button>
                      <button onClick={() => openModal('credit', car)} className="bg-primary hover:bg-primary-hover text-white py-3 rounded-lg cursor-pointer transition-colors hover-glow">Купить</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default Catalog;
