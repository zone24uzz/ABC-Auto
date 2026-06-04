import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const LoanCalculator = () => {
  const { handleCreditSubmit, addToast, assets } = useApp();
  const [brand, setBrand] = useState('Skoda');
  const [model, setModel] = useState('Octavia');
  const [trim, setTrim] = useState('Active');
  const [amount, setAmount] = useState(1615000);
  const [term, setTerm] = useState(48);
  const [down, setDown] = useState(300000);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const modelData = {
    Skoda: { models: ['Octavia', 'Rapid', 'Karoq', 'Kodiaq'], trims: ['Active', 'Ambition', 'Style'] },
    Kia: { models: ['Rio', 'Sportage', 'Sorento', 'K5'], trims: ['Classic', 'Comfort', 'Prestige'] },
    Hyundai: { models: ['Solaris', 'Creta', 'Tucson', 'Santa Fe'], trims: ['Active', 'Family', 'Style'] },
    Volkswagen: { models: ['Polo', 'Tiguan', 'Touareg', 'Passat'], trims: ['Trendline', 'Comfortline', 'Highline'] },
    Toyota: { models: ['Camry', 'RAV4', 'Land Cruiser'], trims: ['Standard', 'Elegance', 'Prestige'] },
  };

  useEffect(() => { setModel(modelData[brand].models[0]); setTrim(modelData[brand].trims[0]); }, [brand]);
  useEffect(() => { if (down >= amount) setDown(Math.round(amount * 0.8)); }, [amount]);

  const rate = 0.019 / 12;
  const principal = amount - down;
  const monthly = principal > 0 ? Math.round((principal * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1)) : 0;
  const downPct = Math.round((down / amount) * 100) || 0;
  const fmt = (n) => n.toLocaleString('ru-RU');

  const onSubmit = (e) => {
    if (!name || !phone) { addToast('Заполните все поля', 'error'); return; }
    handleCreditSubmit(e, { name, phone, carName: `${brand} ${model}`, amount, downPayment: down, term });
    setName(''); setPhone('');
  };

  return (
    <section id="calculator" className="w-full py-10 sm:py-16 bg-[#EFF0F0] scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark mb-6 sm:mb-8">Заявка на автокредит</h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

          {/* Calculator */}
          <div className="lg:col-span-8 bg-white p-5 sm:p-8 rounded-2xl border border-neutral-200/60 shadow-sm flex flex-col gap-5 sm:gap-6">

            {/* Dropdowns */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {[
                { label: 'Марка', val: brand, set: setBrand, opts: Object.keys(modelData) },
                { label: 'Модель', val: model, set: setModel, opts: modelData[brand].models },
                { label: 'Комплектация', val: trim, set: setTrim, opts: modelData[brand].trims },
              ].map(({ label, val, set, opts }) => (
                <div key={label} className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-dark">{label}</label>
                  <select value={val} onChange={e => set(e.target.value)}
                    className="w-full bg-neutral-50 text-xs font-semibold text-dark p-3 sm:p-3.5 rounded-lg border border-neutral-200 cursor-pointer">
                    {opts.map(o => <option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
              ))}
            </div>

            {/* Car + payment + sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-5 flex flex-col gap-4 items-center sm:items-start text-center sm:text-left">
                <img src={assets.calcCarImage} alt="Car" className="max-w-[70%] sm:max-w-full h-auto object-contain" />
                <div>
                  <span className="text-[10px] text-gray-text font-black uppercase tracking-wider">Ежемесячный платеж</span>
                  <div className="text-2xl sm:text-3xl font-black text-primary mt-1 leading-none">
                    {fmt(monthly)} ₽ <span className="text-sm font-bold text-dark">/мес</span>
                  </div>
                  <span className="text-[10px] text-green-600 font-extrabold">Промо-ставка: 1.9%</span>
                </div>
              </div>

              <div className="sm:col-span-7 flex flex-col gap-5">
                {[
                  { label: 'Сумма кредита, руб', val: amount, set: setAmount, min: 300000, max: 3000000, step: 50000, ticks: ['300т', '1м', '2м', '3м'] },
                  { label: `Первоначальный взнос (${downPct}%)`, val: down, set: setDown, min: 0, max: Math.round(amount * 0.8), step: 20000, ticks: ['0%', '20%', '50%', '80%'] },
                  { label: `Срок: ${term} месяцев`, val: term, set: setTerm, min: 6, max: 84, step: 6, ticks: ['6 мес', '24', '48', '72', '84'] },
                ].map(({ label, val, set, min, max, step, ticks }) => (
                  <div key={label} className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-xs font-bold text-dark">
                      <span>{label}</span>
                      <span className="font-black">{label.includes('Срок') ? '' : `${fmt(val)} ₽`}</span>
                    </div>
                    <input type="range" min={min} max={max} step={step} value={val} onChange={e => set(parseInt(e.target.value))}
                      className="w-full h-1.5 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary" />
                    <div className="flex justify-between text-[9px] text-gray-muted font-bold">
                      {ticks.map(t => <span key={t}>{t}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bar */}
            <div className="flex flex-col gap-2">
              <div className="w-full h-2.5 bg-neutral-200 rounded-full flex overflow-hidden">
                <div className="bg-primary transition-all duration-300" style={{ width: `${downPct}%` }} />
                <div className="bg-neutral-400 transition-all duration-300" style={{ width: `${100 - downPct}%` }} />
              </div>
              <div className="flex flex-col xs:flex-row justify-between text-[10px] font-bold text-gray-text gap-1">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-primary rounded-full" />
                  <span>Взнос: <strong className="text-dark">{downPct}%</strong> ({fmt(down)} ₽)</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-neutral-400 rounded-full" />
                  <span>Остаток: <strong className="text-dark">{100 - downPct}%</strong> ({fmt(principal)} ₽)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-4 bg-white p-5 sm:p-8 rounded-2xl border border-neutral-200/60 shadow-md">
            <h3 className="text-lg font-black text-dark leading-snug">
              Получить выгоду <span className="text-primary">300 000 ₽</span>
            </h3>
            <p className="text-xs text-gray-text font-bold mt-1">Заявка на одобрение кредита под 1.9%</p>

            <form onSubmit={onSubmit} className="flex flex-col gap-4 mt-5">
              {[
                { label: 'Ваше имя', val: name, set: setName, type: 'text', placeholder: 'Иван Иванов' },
                { label: 'Ваш телефон', val: phone, set: setPhone, type: 'tel', placeholder: '+7 (999) 999-99-99' },
              ].map(({ label, val, set, type, placeholder }) => (
                <div key={label} className="flex flex-col gap-1">
                  <label className="text-xs font-bold text-dark">{label}</label>
                  <input type={type} placeholder={placeholder} value={val} onChange={e => set(e.target.value)}
                    className="w-full bg-neutral-50 border border-neutral-200 text-sm p-3.5 rounded-lg font-semibold" required />
                </div>
              ))}
              <button type="submit" className="w-full bg-primary text-white text-xs font-black uppercase tracking-wider py-4 rounded-lg hover:bg-primary-hover hover-glow transition-all cursor-pointer mt-1">
                Отправить заявку
              </button>
              <p className="text-[10px] text-gray-muted text-center">Нажимая кнопку, Вы даёте согласие на обработку персональных данных.</p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default LoanCalculator;
