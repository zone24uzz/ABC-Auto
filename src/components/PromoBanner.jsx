import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const PromoBanner = () => {
  const { addToast, assets } = useApp();
  const [phone, setPhone] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!phone) { addToast('Введите ваш номер телефона', 'error'); return; }
    addToast(`Заявка принята! Перезвоним по номеру ${phone}`, 'success');
    setPhone('');
  };

  return (
    <section className="w-full py-8 sm:py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-[#262626] rounded-2xl relative overflow-hidden px-5 py-8 sm:px-8 sm:py-10 lg:px-12 flex flex-col lg:flex-row items-center gap-6 lg:gap-8 justify-between">
          <div className="absolute right-0 bottom-0 w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
          <div className="absolute -left-10 -top-10 w-56 h-56 rounded-full bg-primary/10 blur-2xl pointer-events-none" />

          {/* Car + text */}
          <div className="flex flex-col sm:flex-row items-center gap-5 relative z-10 w-full lg:w-3/5">
            <div className="w-44 sm:w-64 lg:w-80 flex-shrink-0 animate-float">
              <img src={assets.promoCarImage} alt="Promo Car" className="w-full h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)]" />
            </div>
            <div className="flex flex-col text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                Перебьем предложения от конкурентов!
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 font-semibold mt-2 leading-relaxed">
                Скидки от <span className="text-primary font-black">10% до 25%</span> на стоимость нового автомобиля в наличии.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="w-full lg:w-2/5 max-w-md relative z-10">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="flex flex-col xs:flex-row gap-2">
                <input type="tel" placeholder="Ваш телефон" value={phone} onChange={e => setPhone(e.target.value)}
                  className="flex-1 bg-white text-sm p-3.5 rounded-lg text-dark placeholder-gray-text font-semibold" required />
                <button type="submit" className="bg-primary text-white text-xs font-black uppercase tracking-wider py-3.5 px-5 rounded-lg hover:bg-primary-hover hover-glow transition-all cursor-pointer whitespace-nowrap">
                  Отправить
                </button>
              </div>
              <p className="text-[10px] text-gray-muted leading-normal text-center lg:text-left">
                Нажимая "Отправить", Вы даёте согласие на обработку персональных данных.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
