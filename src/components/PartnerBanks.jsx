import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';

const PartnerBanks = () => {
  const { assets } = useApp();
  const scrollRef = useRef(null);

  const banks = [
    { name: 'Сбербанк', rate: 'от 1.9%', approval: '98%' },
    { name: 'ВТБ', rate: 'от 2.5%', approval: '95%' },
    { name: 'Альфа-Банк', rate: 'от 2.9%', approval: '93%' },
    { name: 'Тинькофф', rate: 'от 3.5%', approval: '97%' },
    { name: 'Совкомбанк', rate: 'от 1.9%', approval: '96%' },
    { name: 'Росбанк', rate: 'от 3.2%', approval: '91%' },
  ];

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    scrollRef.current.scrollTo({ left: scrollLeft + (dir === 'left' ? -clientWidth / 2 : clientWidth / 2), behavior: 'smooth' });
  };

  return (
    <section className="w-full py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-dark">Банки-партнеры</h2>
            <p className="text-xs text-gray-text font-bold mt-1">Более 20 надёжных банков для быстрого одобрения</p>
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

        <div ref={scrollRef} className="flex gap-3 sm:gap-4 overflow-x-auto pb-3 snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
          {banks.map((b, i) => (
            <div key={i} className="min-w-[55%] xs:min-w-[45%] sm:min-w-[30%] lg:min-w-[22%] bg-[#EFF0F0] hover:bg-white hover:border-neutral-200 border border-transparent rounded-xl p-4 sm:p-5 flex flex-col items-center justify-center gap-3 text-center snap-start transition-all hover:shadow-md h-32 sm:h-36">
              <img src={assets.sberbankLogo} alt={b.name} className="h-8 sm:h-10 w-auto object-contain" />
              <div>
                <div className="text-xs font-black text-dark">{b.name}</div>
                <div className="text-[10px] text-gray-text font-bold mt-0.5">
                  <span className="text-primary font-black">{b.rate}</span> · <span className="text-green-600 font-black">{b.approval}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerBanks;
