import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';

const SpecialOffers = () => {
  const { assets } = useApp();
  const scrollRef = useRef(null);

  const offers = [
    { title: 'Экспресс-кредит', rate: '1,9% по льготной ставке', image: assets.offerExpressImg, desc: 'Одобрение по 2 документам' },
    { title: 'Первый автомобиль', rate: '1,9% по льготной ставке', image: assets.offerFirstImg, desc: 'Доп. скидка 10% от государства' },
    { title: 'Семейный автомобиль', rate: '1,9% по льготной ставке', image: assets.offerFamilyImg, desc: 'Льготный кредит для семей с детьми' },
  ];

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    scrollRef.current.scrollTo({ left: scrollLeft + (dir === 'left' ? -clientWidth / 2 : clientWidth / 2), behavior: 'smooth' });
  };

  const goCalc = () => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="special-offers" className="w-full py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark">Спецпредложения</h2>
            <p className="text-xs sm:text-sm text-gray-text mt-1 font-semibold">Государственные программы льготного кредитования</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => scroll('left')} className="w-9 h-9 sm:w-10 sm:h-10 bg-neutral-100 hover:bg-neutral-200 text-dark rounded-lg flex items-center justify-center cursor-pointer transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button onClick={() => scroll('right')} className="w-9 h-9 sm:w-10 sm:h-10 bg-primary text-white hover:bg-primary-hover rounded-lg flex items-center justify-center cursor-pointer transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-4 sm:gap-6 overflow-x-auto pb-3 snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
          {offers.map(o => (
            <div key={o.title} className="min-w-[85%] sm:min-w-[45%] lg:min-w-[31%] bg-[#EFF0F0] rounded-2xl p-5 sm:p-6 relative overflow-hidden flex flex-col justify-between h-48 sm:h-56 snap-start border border-neutral-200 group hover:shadow-md transition-all">
              <div className="absolute right-[-10px] bottom-[-20px] w-44 h-44 rounded-full bg-white/50 pointer-events-none group-hover:scale-105 transition-transform" />
              <img src={o.image} alt={o.title} className="absolute right-2 bottom-2 w-36 sm:w-44 h-auto object-contain pointer-events-none drop-shadow-md z-10 group-hover:scale-105 transition-transform duration-500" />
              <div className="relative z-10">
                <h3 className="text-base sm:text-lg font-black text-dark">{o.title}</h3>
                <p className="text-[10px] text-gray-text font-black uppercase tracking-wider mt-1">{o.desc}</p>
                <p className="text-xs font-bold text-primary mt-2">{o.rate}</p>
              </div>
              <button onClick={goCalc} className="relative z-10 mt-auto self-start bg-neutral-200 hover:bg-neutral-300 text-dark text-[10px] font-black uppercase tracking-wider py-2.5 px-5 rounded-lg transition-all cursor-pointer">
                Узнать больше
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
