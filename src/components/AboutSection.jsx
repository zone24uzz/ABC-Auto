import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const AboutSection = () => {
  const { setModal, setModalData, assets } = useApp();
  const [tab, setTab] = useState('salon');

  const tabs = {
    salon: {
      label: 'Автосалон',
      title: 'О компании ABC AUTO',
      text: 'Автосалон ABC AUTO работает более 10 лет, предоставляя высокий уровень сервиса и честные цены. Мы располагаем торговой площадкой более 5000 квадратных метров с постоянным наличием не менее 300 автомобилей. В штате работают сертифицированные профессионалы, знающие особенности каждого автомобиля.'
    },
    tradein: {
      label: 'Трейд-ин',
      title: 'Выгодный Trade-in',
      text: 'Trade-in от ABC AUTO — самый быстрый способ обменять старый автомобиль на новый. Полная техническая и юридическая оценка за 15 минут бесплатно. Оцененная стоимость идёт в зачёт нового автомобиля, а при обмене вы получаете дополнительную скидку до 150 000 ₽!'
    },
    purchase: {
      label: 'Покупка',
      title: 'Условия покупки и гарантия',
      text: 'Каждый автомобиль проходит строгую техническую и юридическую проверку. Официальная дилерская гарантия на все машины. Наличный расчёт, безналичный перевод, кредит или рассрочка. Эксклюзивная ставка от 1.9% и ценные подарки при покупке в кредит.'
    }
  };

  const playPromo = () => { setModalData({ videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', title: 'Презентация ABC AUTO' }); setModal('video'); };

  return (
    <section id="about" className="w-full py-10 sm:py-16 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4">

        {/* Tabs */}
        <div className="flex border-b border-neutral-200 mb-7 sm:mb-8 overflow-x-auto gap-0" style={{ scrollbarWidth: 'none' }}>
          {Object.entries(tabs).map(([key, t]) => (
            <button key={key} onClick={() => setTab(key)}
              className={`py-3.5 sm:py-4 px-4 sm:px-6 text-xs sm:text-sm font-bold uppercase tracking-wider cursor-pointer border-b-4 transition-all whitespace-nowrap ${tab === key ? 'border-primary text-primary font-black' : 'border-transparent text-gray-text hover:text-dark'}`}>
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

          {/* Text */}
          <div className="lg:col-span-7 flex flex-col gap-4 order-2 lg:order-1">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark leading-tight">{tabs[tab].title}</h2>
            <p className="text-sm sm:text-base text-gray-text font-medium leading-relaxed">{tabs[tab].text}</p>
            <div className="flex flex-wrap gap-3 mt-2">
              <button onClick={() => setModal('callback')}
                className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-3.5 sm:py-4 px-6 sm:px-8 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                Получить консультацию
              </button>
              <button onClick={playPromo}
                className="bg-dark hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-wider py-3.5 sm:py-4 px-6 sm:px-8 rounded-lg cursor-pointer transition-all flex items-center gap-2">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                Смотреть презентацию
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden shadow-md group cursor-pointer aspect-video flex items-center justify-center order-1 lg:order-2" onClick={playPromo}>
            <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url(${assets.aboutImage})` }} />
            <div className="absolute inset-0 bg-dark/30 group-hover:bg-dark/20 transition-colors" />
            <div className="relative z-10 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-white translate-x-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </div>
            <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-white/30 animate-pulse-slow" />
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
