import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const Hero = () => {
  const { setModal, assets } = useApp();
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Грандиозная распродажа тестового парка!",
      description: "Узнайте свою специальную цену на покупку Skoda Octavia в наличии с ПТС! Выгода до 300 000 ₽, КАСКО и резина в подарок.",
      tag: "Осталось всего 10 авто!",
      image: assets.heroCarImg,
      cta: "Узнать свою цену"
    },
    {
      title: "Автокредит от 1.9% по государственной программе",
      description: "Одобрение за 30 минут без первоначального взноса! Более 20 банков-партнеров. Гарантированный подарок при покупке.",
      tag: "Ставка 1.9% гарантирована!",
      image: assets.heroCarImg,
      cta: "Оформить кредит онлайн"
    },
    {
      title: "Обменяйте старый автомобиль на новый по Trade-in",
      description: "Оценка вашего авто выше рынка за 15 минут! Получите дополнительную скидку до 150 000 ₽ на новый автомобиль.",
      tag: "Выгодный обмен!",
      image: assets.heroCarImg,
      cta: "Оценить по Trade-in"
    }
  ];

  const next = () => setCurrentSlide(p => (p + 1) % slides.length);
  const prev = () => setCurrentSlide(p => (p - 1 + slides.length) % slides.length);

  useEffect(() => {
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="w-full bg-[#EFF0F0] overflow-hidden relative flex items-center min-h-[420px] sm:min-h-[480px] lg:min-h-[560px] py-8 sm:py-10 md:py-0">
      <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-8 relative z-10">

        {/* Text */}
        <div className="flex flex-col justify-center order-2 lg:order-1 text-center lg:text-left">
          <span className="inline-block self-center lg:self-start bg-primary text-white text-xs font-black uppercase tracking-wider px-3 py-1.5 rounded-md mb-4">
            {slides[currentSlide].tag}
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-dark tracking-tight leading-tight min-h-[80px] sm:min-h-[100px] lg:min-h-[130px]">
            {slides[currentSlide].title}
          </h1>
          <p className="text-sm text-gray-text mt-3 font-medium leading-relaxed min-h-[60px] max-w-xl mx-auto lg:mx-0">
            {slides[currentSlide].description}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center lg:justify-start">
            <button onClick={() => setModal('credit')}
              className="bg-primary text-white text-xs sm:text-sm font-bold uppercase tracking-wider py-3.5 sm:py-4 px-6 sm:px-8 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
              {slides[currentSlide].cta}
            </button>
            <a href="#catalog"
              className="border-2 border-dark text-dark text-xs sm:text-sm font-bold uppercase tracking-wider py-3 sm:py-3.5 px-6 sm:px-8 rounded-lg hover:bg-dark hover:text-white transition-all">
              Смотреть каталог
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="relative flex justify-center items-center order-1 lg:order-2">
          <div className="absolute w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-primary/10 blur-3xl"></div>
          <img src={slides[currentSlide].image} alt="Car"
            className="max-w-[85%] sm:max-w-full h-auto object-contain max-h-[200px] sm:max-h-[280px] lg:max-h-[400px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-700" />
        </div>
      </div>

      {/* Arrows — only sm+ */}
      <button onClick={prev}
        className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 bg-white hover:bg-neutral-100 rounded-full hidden sm:flex items-center justify-center text-dark hover:text-primary shadow-md hover:scale-110 transition-all z-20 cursor-pointer">
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button onClick={next}
        className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 bg-white hover:bg-neutral-100 rounded-full hidden sm:flex items-center justify-center text-dark hover:text-primary shadow-md hover:scale-110 transition-all z-20 cursor-pointer">
        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrentSlide(i)}
            className={`rounded-full cursor-pointer transition-all ${i === currentSlide ? 'w-5 h-2.5 bg-primary' : 'w-2.5 h-2.5 bg-gray-muted hover:bg-gray-text'}`} />
        ))}
      </div>
    </section>
  );
};

export default Hero;
