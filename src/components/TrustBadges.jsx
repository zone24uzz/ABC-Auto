import React from 'react';
import { useApp } from '../context/AppContext';

const TrustBadges = () => {
  const { assets } = useApp();

  const ratings = [
    { name: 'Отзовик', type: 'Сайт отзывов', rating: '4.5', recommend: 'Рекомендуют 90%', bg: 'bg-white border border-neutral-200' },
    { name: 'Yandex Maps', type: 'Карты и навигация', rating: '4.1', recommend: 'Рекомендуют 88%', isYandex: true, bg: 'bg-[#EFF0F0]' },
    { name: 'Google Maps', type: 'Поиск и локация', rating: '4.5', recommend: 'Рекомендуют 92%', isGoogle: true, bg: 'bg-[#EFF0F0]' },
  ];

  return (
    <section className="w-full py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl sm:text-2xl font-black text-dark mb-6 sm:mb-8">Нам доверяют</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {ratings.map((r, i) => (
            <div key={i} className={`rounded-2xl p-5 sm:p-6 flex flex-col justify-between h-36 sm:h-44 shadow-sm hover:shadow-md transition-all ${r.bg}`}>
              <div className="flex justify-between items-start gap-3">
                <div>
                  {r.isYandex ? (
                    <img src={assets.yandexMapsLogo} alt="Yandex Maps" className="h-6 sm:h-7 w-auto object-contain mb-1" />
                  ) : r.isGoogle ? (
                    <div className="flex items-center gap-1.5 mb-1">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
                      </svg>
                      <span className="text-sm font-black text-dark">Google Maps</span>
                    </div>
                  ) : (
                    <h3 className="text-sm sm:text-base font-black text-dark leading-none">{r.name}</h3>
                  )}
                  <span className="text-[10px] text-gray-text font-bold uppercase tracking-wider block mt-1">{r.type}</span>
                </div>
                <div className="bg-[#55BC6B] text-white text-xs sm:text-sm font-black py-1.5 px-2.5 sm:px-3 rounded-lg leading-none shadow-sm flex-shrink-0">{r.rating}</div>
              </div>

              <div className="flex items-center justify-between border-t border-neutral-200/50 pt-3 mt-3">
                <div className="flex gap-0.5">
                  {[1,2,3,4].map(s => (
                    <svg key={s} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFB800]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  ))}
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-neutral-300" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-dark">{r.recommend}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBadges;
