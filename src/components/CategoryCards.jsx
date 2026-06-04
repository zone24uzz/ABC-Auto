import React from 'react';
import { useApp } from '../context/AppContext';

const CategoryCards = () => {
  const { setBodyType, assets } = useApp();

  const cats = [
    { title: 'Семейные автомобили', image: assets.catFamilyImg, filter: 'Лифтбек', desc: 'Вместительный салон и безопасность' },
    { title: 'Городские автомобили', image: assets.catCityImg, filter: 'Седан', desc: 'Экономичность и лёгкая парковка' },
    { title: 'Авто для путешествий', image: assets.catTravelImg, filter: 'Внедорожник', desc: 'Высокий клиренс и полный привод' },
  ];

  const go = (filter) => {
    setBodyType(filter);
    document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="w-full py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {cats.map(cat => (
            <div key={cat.title} onClick={() => go(cat.filter)}
              className="group relative rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-end p-5 sm:p-6 h-56 sm:h-72 lg:h-80 hover:shadow-lg transition-all duration-500 hover:-translate-y-1">
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-110"
                style={{ backgroundImage: `url(${cat.image})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/95 via-dark/40 to-transparent" />
              <div className="relative z-10 flex flex-col gap-1.5 group-hover:-translate-y-2 transition-transform duration-500">
                <h3 className="text-lg sm:text-xl font-black text-white leading-tight">{cat.title}</h3>
                <p className="text-xs text-neutral-300 font-semibold">{cat.desc}</p>
                <span className="mt-1 inline-block self-start bg-primary text-white text-[10px] font-black uppercase tracking-wider py-2 px-5 rounded-md hover:bg-primary-hover transition-colors">
                  Посмотреть
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryCards;
