import React from 'react';
import { useApp } from '../context/AppContext';

const BlogSection = () => {
  const { addToast, assets } = useApp();

  const articles = [
    { id: 1, title: 'Тест Skoda Karoq Scout — городской карлик или настоящий скаут', date: '25 октября', image: assets.blogSkodaImg, category: 'Тест-драйв' },
    { id: 2, title: 'Обзор обновлённого кроссовера Kia Sportage NEW 2026', date: '18 октября', image: assets.blogKiaImg, category: 'Обзор' },
    { id: 3, title: 'Hyundai Creta против конкурентов: подробное сравнение', date: '12 октября', image: assets.blogHyundaiImg, category: 'Сравнение' },
    { id: 4, title: 'Какое масло выбрать для двигателя Volkswagen Polo зимой?', date: '05 октября', image: assets.blogVolkswagenImg, category: 'Советы' },
  ];

  return (
    <section className="w-full py-10 sm:py-16 bg-[#EFF0F0]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-4 mb-8 sm:mb-10">
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark">Блог автосалона</h2>
            <p className="text-xs sm:text-sm text-gray-text mt-1 font-semibold">Свежие обзоры, тест-драйвы и советы</p>
          </div>
          <button onClick={() => addToast('Переход к блогу', 'info')}
            className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-2.5 sm:py-3 px-5 sm:px-6 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all flex items-center gap-1.5 flex-shrink-0">
            Все статьи
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
          </button>
        </div>

        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {articles.map(art => (
            <div key={art.id} onClick={() => addToast(`Загрузка: "${art.title.substring(0, 30)}..."`, 'info')}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col h-72 sm:h-80 group hover:-translate-y-1 border border-neutral-200/50">
              <div className="h-40 sm:h-44 overflow-hidden relative bg-neutral-100">
                <img src={art.image} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-dark/70 backdrop-blur-sm text-white text-[9px] sm:text-[10px] font-black uppercase tracking-wider py-1 px-2 rounded-md">
                  {art.category}
                </span>
              </div>
              <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                <h3 className="text-xs sm:text-sm font-black text-dark leading-snug line-clamp-3 group-hover:text-primary transition-colors">{art.title}</h3>
                <div className="flex justify-between items-center text-[10px] text-gray-muted font-bold pt-2 border-t border-neutral-100 mt-2">
                  <span>{art.date}</span>
                  <span className="text-primary">Читать →</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
