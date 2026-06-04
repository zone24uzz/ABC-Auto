import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Modals from '../components/Modals';

const fmt = (n) => n.toLocaleString('ru-RU');

const BANKS = [
  { name: 'Сбербанк', rate: '1.9%', approval: '98%' },
  { name: 'ВТБ', rate: '2.5%', approval: '95%' },
  { name: 'Альфа-Банк', rate: '2.9%', approval: '93%' },
  { name: 'Тинькофф', rate: '3.5%', approval: '97%' },
  { name: 'Совкомбанк', rate: '1.9%', approval: '96%' },
  { name: 'Росбанк', rate: '3.2%', approval: '91%' },
  { name: 'Газпромбанк', rate: '2.7%', approval: '94%' },
  { name: 'Открытие', rate: '3.0%', approval: '92%' },
];

import heroBg from '../assets/hero-bg-2.jpg';

export default function TaxiCreditPage() {
  const { assets, setModal, setModalData, addToast, contacts } = useApp();

  // Lead form
  const [form, setForm] = useState({ name: '', phone: '', brand: 'Skoda', model: 'Octavia' });

  // Calculator
  const [amount, setAmount]   = useState(1615000);
  const [down, setDown]       = useState(300000);
  const [term, setTerm]       = useState(48);
  const [program, setProgram] = useState('standard');

  const rates = { standard: 0.049, льготная: 0.019, taxi: 0.029 };
  const rate      = rates[program] / 12;
  const principal = amount - down;
  const monthly   = principal > 0
    ? Math.round((principal * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1))
    : 0;
  const downPct = Math.round((down / amount) * 100);

  const submitForm = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { addToast('Заполните все поля', 'error'); return; }
    addToast(`Заявка принята! Перезвоним по номеру ${form.phone}`, 'success');
    setForm(p => ({ ...p, name: '', phone: '' }));
  };

  const fmtP = (n) => n >= 1000000 ? `${(n/1000000).toFixed(1).replace('.0','')} млн` : `${(n/1000).toFixed(0)} тыс`;

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-dark">
      <Header />
      <main>

        {/* ── HERO ── */}
        <section className="w-full relative overflow-hidden min-h-[420px] sm:min-h-[500px] flex flex-col justify-between">
          {/* Background photo */}
          <img src={heroBg} alt="Hero" className="absolute inset-0 w-full h-full object-cover object-center"/>
          {/* Dark gradient overlay — left side only */}
          <div className="absolute inset-0 bg-gradient-to-r from-dark/85 via-dark/50 to-transparent"/>

          <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 sm:pt-10 pb-6 w-full flex-1 flex flex-col justify-between">
            {/* Top: breadcrumb + title + badge + icons */}
            <div className="max-w-xl flex flex-col gap-5">
              <nav className="flex flex-wrap items-center gap-1.5 text-xs text-white/70 font-semibold">
                <Link to="/" className="hover:text-white transition-colors">Главная</Link>
                <span>›</span>
                <Link to="/taxi-credit" className="hover:text-white transition-colors">Кредит и рассрочка</Link>
                <span>›</span>
                <span className="text-white">Экспресс-кредит</span>
              </nav>

              <div>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white leading-tight">
                  Экспресс-кредит
                </h1>
                <p className="text-sm sm:text-base text-white/80 font-medium leading-relaxed mt-3 max-w-md">
                  Воплотите мечту о новом автомобиле уже сегодня с выгодным предложением. Заполните заявку, чтобы получить уникальное предложение.
                </p>
              </div>

              {/* Rate badge */}
              <div className="inline-flex items-center gap-3 self-start">
                <div className="bg-primary text-white px-5 py-3 rounded-xl flex items-center gap-2">
                  <span className="text-2xl sm:text-3xl font-black leading-none">от 1,9%</span>
                </div>
                <span className="text-white text-sm font-bold leading-snug">По льготной<br/>ставке</span>
              </div>

              {/* 3 benefits */}
              <div className="flex flex-wrap gap-5 sm:gap-8">
                {[
                  { icon: 'M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5', text: 'Компенсируем дорогу до автосалона всем покупателям' },
                  { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', text: 'Быстрое оформление КАСКО и ОСАГО за 15 минут' },
                  { icon: 'M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z', text: 'Скидка 30 000 рублей' },
                ].map(({ icon, text }) => (
                  <div key={text} className="flex items-start gap-2.5 max-w-[160px]">
                    <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon}/>
                      </svg>
                    </div>
                    <span className="text-[11px] text-white/80 font-semibold leading-snug">{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom: white form bar */}
            <form onSubmit={submitForm} className="bg-white rounded-2xl shadow-2xl mt-6 sm:mt-8 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-end gap-4">
              <div className="flex flex-col gap-1 shrink-0">
                <span className="text-sm font-black text-dark">Получите специальную цену</span>
                <span className="bg-primary text-white text-[10px] font-black px-2.5 py-1 rounded-md self-start">Только до 10.10.21</span>
              </div>
              <div className="flex flex-col xs:flex-row gap-2.5 flex-1 w-full">
                <input placeholder="Ваше имя" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  className="flex-1 bg-neutral-50 border border-neutral-200 text-sm p-3.5 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-primary" required/>
                <input type="tel" placeholder="Ваш телефон" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                  className="flex-1 bg-neutral-50 border border-neutral-200 text-sm p-3.5 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-primary" required/>
              </div>
              <div className="flex flex-col gap-1 w-full sm:w-auto">
                <button type="submit"
                  className="bg-primary text-white text-xs font-black uppercase tracking-wider py-4 px-6 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all whitespace-nowrap w-full sm:w-auto">
                  Получить предложение
                </button>
                <p className="text-[9px] text-gray-muted leading-tight max-w-[200px]">
                  Нажимая кнопку "Получить скидку" Вы даёте согласие на обработку своих персональных данных
                </p>
              </div>
            </form>
          </div>
        </section>

        {/* ── ПРЕИМУЩЕСТВА ── */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-7 text-center sm:text-left">Преимущества программы</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', title: 'Быстро', desc: 'Одобрение за 30 минут' },
              { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Надёжно', desc: 'Официальные банки РФ' },
              { icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', title: 'Выгодно', desc: 'Ставка от 1.9%' },
              { icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z', title: 'Просто', desc: 'По 2 документам' },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-[#EFF0F0] rounded-2xl p-5 flex flex-col items-center text-center gap-3 border border-neutral-200 hover:shadow-md transition-all">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon}/>
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-black text-dark">{title}</p>
                  <p className="text-xs text-gray-text font-semibold mt-0.5">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── ПРОГРАММЫ КРЕДИТА ── */}
        <section className="w-full bg-[#EFF0F0] py-8 sm:py-14">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl sm:text-2xl font-black text-dark mb-7">Программы кредитования</h2>
            <div className="flex flex-col gap-5">

              {/* Программа 1 */}
              {[
                {
                  title: 'Без первого взноса',
                  badge: 'Популярное',
                  rate: '4.9%',
                  down: '0 ₽',
                  term: '84 мес.',
                  features: ['Без первоначального взноса', 'Одобрение по 2 документам', 'Страховка включена в платёж', 'Досрочное погашение без штрафов'],
                  img: assets.heroCarImg,
                  price: '1 615 000',
                  monthly: '22 400',
                },
                {
                  title: 'Кредит в зачёт',
                  rate: '3.9%',
                  down: 'от 10%',
                  term: '60 мес.',
                  features: ['Ваш старый авто засчитывается как взнос', 'Специальная ставка для Trade-in', 'Быстрое оформление без справок', 'Допродажа авто по выгодной цене'],
                  img: assets.heroCarImg,
                  price: '1 615 000',
                  monthly: '19 800',
                },
                {
                  title: 'Господдержка 10%',
                  rate: '1.9%',
                  down: 'от 20%',
                  term: '60 мес.',
                  features: ['Льготная государственная ставка', 'Для первого или семейного авто', 'Скидка 10% на весь ассортимент', 'Только для автомобилей в наличии'],
                  img: assets.heroCarImg,
                  price: '1 615 000',
                  monthly: '14 200',
                },
                {
                  title: 'Онлайн-решение',
                  rate: '5.9%',
                  down: 'от 0%',
                  term: '72 мес.',
                  features: ['Заявка онлайн без визита в салон', 'Решение за 15 минут', 'Доставка авто на дом', 'Электронный договор'],
                  img: assets.heroCarImg,
                  price: '1 615 000',
                  monthly: '24 600',
                },
              ].map((prog, i) => (
                <div key={prog.title} className="bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-md transition-all">
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-0">
                    {/* Car image */}
                    <div className="sm:col-span-3 bg-[#EFF0F0] flex items-center justify-center p-5 min-h-[140px]">
                      <img src={prog.img} alt={prog.title}
                        className="max-h-28 w-auto object-contain drop-shadow-md"/>
                    </div>
                    {/* Info */}
                    <div className="sm:col-span-6 p-5 flex flex-col gap-3">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-base font-black text-dark">{prog.title}</h3>
                        {prog.badge && <span className="bg-primary text-white text-[9px] font-black uppercase tracking-wider px-2 py-1 rounded-md">{prog.badge}</span>}
                      </div>
                      <div className="flex flex-wrap gap-3">
                        {[['Ставка', prog.rate],['Первый взнос', prog.down],['Срок', prog.term]].map(([l,v]) => (
                          <div key={l} className="flex flex-col gap-0.5">
                            <span className="text-[9px] text-gray-text font-semibold uppercase tracking-wider">{l}</span>
                            <span className="text-sm font-black text-primary">{v}</span>
                          </div>
                        ))}
                      </div>
                      <ul className="flex flex-col gap-1.5">
                        {prog.features.map(f => (
                          <li key={f} className="flex items-center gap-2 text-xs text-dark font-semibold">
                            <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center shrink-0">
                              <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                              </svg>
                            </div>
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    {/* Price + CTA */}
                    <div className="sm:col-span-3 p-5 flex flex-col justify-center gap-3 border-t sm:border-t-0 sm:border-l border-neutral-100">
                      <div>
                        <div className="text-[10px] text-gray-text font-semibold uppercase tracking-wider">Стоимость авто</div>
                        <div className="text-lg font-black text-dark mt-0.5">{prog.price} ₽</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-gray-text font-semibold uppercase tracking-wider">Платёж в месяц</div>
                        <div className="text-xl font-black text-primary mt-0.5">от {prog.monthly} ₽</div>
                      </div>
                      <button onClick={() => { setModalData(null); setModal('credit'); }}
                        className="w-full bg-primary text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                        Оформить
                      </button>
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* ── ПРОЦЕНТ ОДОБРЕНИЙ ── */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-7">Процент одобрений</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { pct: '9%', desc: 'Отказывают клиентам с плохой КИ', color: 'bg-red-50 border-red-200 text-red-600' },
              { pct: '15%', desc: 'Одобряют только с официальным доходом', color: 'bg-yellow-50 border-yellow-200 text-yellow-600' },
              { pct: '76%', desc: 'Одобряем без справок и поручителей', color: 'bg-green-50 border-green-200 text-green-600' },
              { pct: '98%', desc: 'Общий процент одобрения в нашем салоне', color: 'bg-primary/5 border-primary/20 text-primary' },
            ].map(({ pct, desc, color }) => (
              <div key={pct} className={`rounded-2xl border p-5 flex flex-col gap-2 ${color}`}>
                <span className="text-3xl sm:text-4xl font-black">{pct}</span>
                <span className="text-xs font-semibold leading-snug">{desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── УСЛОВИЯ ── */}
        <section className="w-full bg-[#EFF0F0] py-8 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="flex flex-col gap-5">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark leading-tight">
                Условия получения кредита
              </h2>
              <ul className="flex flex-col gap-3">
                {[
                  'Гражданство Российской Федерации',
                  'Возраст от 21 до 65 лет на момент погашения кредита',
                  'Постоянная регистрация в регионе присутствия банка',
                  'Стаж работы на текущем месте — от 3 месяцев',
                  'Доход, достаточный для обслуживания кредита',
                ].map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <span className="text-sm text-dark font-medium leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
              <button onClick={() => { setModalData(null); setModal('credit'); }}
                className="self-start bg-primary text-white text-sm font-black uppercase tracking-wider py-4 px-8 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                Подать заявку онлайн
              </button>
            </div>
            <div className="flex items-center justify-center">
              <img src={assets.calcCarImage} alt="Условия"
                className="max-w-full max-h-72 object-contain drop-shadow-xl animate-float"/>
            </div>
          </div>
        </section>

        {/* ── БАНКИ ПАРТНЁРЫ ── */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-7">Банки партнёры</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {BANKS.map((b) => (
              <div key={b.name} className="bg-[#EFF0F0] rounded-xl p-4 flex flex-col items-center gap-2 text-center border border-neutral-200 hover:shadow-md transition-all hover:bg-white">
                <img src={assets.sberbankLogo} alt={b.name} className="h-8 w-auto object-contain opacity-80"/>
                <div className="text-xs font-black text-dark">{b.name}</div>
                <div className="text-[10px] font-bold text-gray-text">
                  <span className="text-primary font-black">{b.rate}</span> · <span className="text-green-600 font-black">{b.approval}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Dark promo banner */}
          <div className="mt-6 bg-[#262626] rounded-2xl overflow-hidden relative">
            <div className="absolute right-0 bottom-0 w-64 h-64 rounded-full bg-primary/20 blur-3xl pointer-events-none"/>
            <div className="flex flex-col sm:flex-row items-center gap-6 p-5 sm:p-7 relative z-10">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-primary/20 rounded-2xl flex items-center justify-center shrink-0">
                <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                </svg>
              </div>
              <div className="flex-1 text-center sm:text-left">
                <p className="text-white font-black text-base sm:text-lg">Подайте единую заявку в 20+ банков</p>
                <p className="text-neutral-300 text-sm mt-1">Мы отправим вашу заявку во все банки-партнёры одновременно. Выберем лучшее предложение!</p>
              </div>
              <input placeholder="Введите телефон" className="bg-white/10 border border-white/20 text-white placeholder-neutral-400 text-sm p-3 rounded-xl min-w-[180px] focus:outline-none focus:border-primary"/>
              <button onClick={() => { setModalData(null); setModal('credit'); }}
                className="bg-primary text-white text-xs font-black uppercase tracking-wider py-3.5 px-6 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all whitespace-nowrap">
                Получить одобрение
              </button>
            </div>
          </div>
        </section>

        {/* ── КАЛЬКУЛЯТОР ── */}
        <section className="w-full bg-[#EFF0F0] py-8 sm:py-14">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl sm:text-2xl font-black text-dark mb-7">Наш калькулятор</h2>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              <div className="lg:col-span-8 bg-white rounded-2xl p-5 sm:p-8 border border-neutral-200 shadow-sm flex flex-col gap-6">
                {/* Program selector */}
                <div className="flex flex-wrap gap-2">
                  {[['standard','Стандарт'],['льготная','Льготная 1.9%'],['taxi','Такси']].map(([k,l]) => (
                    <button key={k} onClick={() => setProgram(k)}
                      className={`text-xs font-bold py-2.5 px-5 rounded-lg cursor-pointer transition-all border ${program === k ? 'bg-primary text-white border-primary' : 'bg-neutral-100 text-dark border-neutral-200 hover:border-primary'}`}>
                      {l}
                    </button>
                  ))}
                </div>

                {/* Sliders */}
                {[
                  { label: 'Сумма кредита', val: amount, set: setAmount, min: 300000, max: 5000000, step: 50000, display: `${fmt(amount)} ₽`, ticks: ['300т','1м','2м','3м','5м'] },
                  { label: `Первоначальный взнос (${downPct}%)`, val: down, set: setDown, min: 0, max: Math.round(amount*0.8), step: 20000, display: `${fmt(down)} ₽`, ticks: ['0%','20%','40%','60%','80%'] },
                  { label: `Срок: ${term} месяцев`, val: term, set: setTerm, min: 6, max: 84, step: 6, display: '', ticks: ['6','12','24','48','60','72','84'] },
                ].map(({ label, val, set, min, max, step, display, ticks }) => (
                  <div key={label} className="flex flex-col gap-2">
                    <div className="flex justify-between text-xs font-bold text-dark">
                      <span>{label}</span>
                      {display && <span className="text-primary font-black">{display}</span>}
                    </div>
                    <input type="range" min={min} max={max} step={step} value={val} onChange={e=>set(parseInt(e.target.value))}
                      className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary"/>
                    <div className="flex justify-between text-[10px] text-gray-muted font-bold">
                      {ticks.map(t=><span key={t}>{t}</span>)}
                    </div>
                  </div>
                ))}

                {/* Split bar */}
                <div className="flex flex-col gap-2">
                  <div className="w-full h-3 rounded-full flex overflow-hidden bg-neutral-200">
                    <div className="bg-primary transition-all duration-300" style={{ width: `${downPct}%` }}/>
                  </div>
                  <div className="flex flex-col xs:flex-row justify-between text-[10px] font-bold text-gray-text gap-1">
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-primary rounded-full"/>Взнос: <strong className="text-dark">{fmt(down)} ₽</strong></span>
                    <span className="flex items-center gap-1.5"><span className="w-2 h-2 bg-neutral-400 rounded-full"/>Кредит: <strong className="text-dark">{fmt(principal)} ₽</strong></span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 bg-white rounded-2xl p-5 sm:p-7 border border-neutral-200 shadow-md flex flex-col gap-5">
                <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-center">
                  <div className="text-[10px] text-gray-text font-semibold uppercase tracking-wider">Ежемесячный платёж</div>
                  <div className="text-3xl font-black text-primary mt-1 leading-none">{fmt(monthly)} ₽</div>
                  <div className="text-[10px] text-gray-text mt-1">при ставке {(rates[program]*100).toFixed(1)}%</div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-center">
                  {[['Сумма', `${fmt(amount)} ₽`],['Взнос', `${fmt(down)} ₽`],['Срок', `${term} мес.`],['Ставка', `${(rates[program]*100).toFixed(1)}%`]].map(([l,v])=>(
                    <div key={l} className="bg-neutral-50 rounded-xl p-3 border border-neutral-100">
                      <div className="text-[9px] text-gray-text font-semibold uppercase tracking-wider">{l}</div>
                      <div className="text-sm font-black text-dark mt-0.5">{v}</div>
                    </div>
                  ))}
                </div>
                <button onClick={() => { setModalData(null); setModal('credit'); }}
                  className="w-full bg-primary text-white text-sm font-black uppercase tracking-wider py-4 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                  Подать заявку
                </button>
                <p className="text-[10px] text-gray-muted text-center">Одобрение за 30 мин · 20+ банков</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── РЕЙТИНГИ ── */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-6">Нам доверяют</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[{ name:'Отзовик',rating:'4.5',pct:'90%',bg:'bg-white border border-neutral-200'},{name:'Яндекс',rating:'4.1',pct:'88%',bg:'bg-[#EFF0F0]'},{name:'Google',rating:'4.5',pct:'92%',bg:'bg-[#EFF0F0]'}].map(r=>(
              <div key={r.name} className={`rounded-2xl p-5 flex flex-col justify-between h-32 ${r.bg}`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-dark">{r.name}</span>
                  <span className="bg-green-500 text-white text-sm font-black px-2.5 py-1 rounded-lg">{r.rating}</span>
                </div>
                <div className="flex items-center justify-between border-t border-neutral-200/60 pt-3">
                  <div className="flex gap-0.5">
                    {[...Array(4)].map((_,i)=>(
                      <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                    <svg className="w-4 h-4 text-neutral-300" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                  </div>
                  <span className="text-xs font-bold text-dark">Рекомендуют {r.pct}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── ОТЗЫВЫ ── */}
        <section className="w-full bg-[#EFF0F0] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl sm:text-2xl font-black text-dark mb-6">Отзывы</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['Алексей С.','Мария К.','Дмитрий В.'].map((name,i)=>(
                <div key={i} className="bg-[#262626] rounded-2xl overflow-hidden cursor-pointer group"
                  onClick={()=>{ setModalData({videoUrl:'https://www.youtube.com/embed/dQw4w9WgXcQ',title:`Отзыв: ${name}`}); setModal('video'); }}>
                  <div className="h-36 sm:h-44 flex items-center justify-center relative">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg z-10">
                      <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current text-white translate-x-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                    <span className="absolute bottom-3 left-3 text-[10px] text-primary bg-white/10 font-black py-1 px-3 rounded-md uppercase tracking-wider">Видео-отзыв</span>
                  </div>
                  <div className="px-4 py-3 border-t border-neutral-700">
                    <p className="text-xs font-bold text-white">{name}</p>
                    <p className="text-[10px] text-neutral-400 mt-0.5">Оформил кредит — доволен условиями</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <Modals />
    </div>
  );
}
