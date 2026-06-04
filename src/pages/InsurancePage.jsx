import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Modals from '../components/Modals';
import heroBg from '../assets/bg-hero2.jpg';

export default function InsurancePage() {
  const { setModal, setModalData, addToast, contacts } = useApp();
  const [form, setForm] = useState({ name: '', phone: '' });

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) { addToast('Заполните все поля', 'error'); return; }
    addToast(`Заявка принята! Перезвоним по номеру ${form.phone}`, 'success');
    setForm({ name: '', phone: '' });
  };

  const openCallback = () => {
    setModalData(null);
    setModal('callback');
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-dark">
      <Header />
      <main>

        {/* ── HERO ── */}
        <section className="w-full bg-[#262626] relative overflow-hidden min-h-[320px] sm:min-h-[400px] flex items-center">
          <div className="absolute inset-0 bg-gradient-to-r from-dark/95 via-dark/70 to-transparent z-10"/>
          <img src={heroBg}
            alt="Страхование" className="absolute inset-0 w-full h-full object-cover opacity-40"/>
          <div className="relative z-20 max-w-7xl mx-auto px-4 py-10 sm:py-16 w-full">
            <nav className="flex flex-wrap items-center gap-1.5 text-xs text-neutral-400 font-semibold mb-6">
              <Link to="/" className="hover:text-white transition-colors">Главная</Link>
              <span>›</span>
              <span className="text-white">Техцентр</span>
            </nav>
            <div className="max-w-2xl flex flex-col gap-4">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                Страховые полисы<br/>без комиссий и надбавок
              </h1>
              <p className="text-sm sm:text-base text-neutral-300 font-medium leading-relaxed">
                Рассчитайте стоимость полиса и оформите официальный страховой полис по выгодной цене прямо у нас.
              </p>
              <div className="flex flex-wrap gap-3 mt-2">
                {['ОСАГО от 2 612 ₽', 'КАСКО от 1.9%', 'Без очередей', 'Онлайн оформление', 'Официальные СК'].map((b) => (
                  <div key={b} className="flex items-center gap-1.5 text-xs text-white font-bold">
                    <svg className="w-4 h-4 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                    </svg>
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* Lead form */}
            <form onSubmit={submit} className="mt-8 bg-white rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row gap-3 max-w-2xl shadow-xl">
              <div className="flex flex-col gap-1 flex-1">
                <label className="text-[10px] font-black text-gray-text uppercase tracking-wider">Получите специальную цену</label>
                <div className="flex flex-col xs:flex-row gap-2">
                  <input placeholder="Имя" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    className="flex-1 bg-neutral-50 border border-neutral-200 text-sm p-3 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary" required/>
                  <input type="tel" placeholder="Телефон" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))}
                    className="flex-1 bg-neutral-50 border border-neutral-200 text-sm p-3 rounded-lg font-semibold focus:outline-none focus:ring-2 focus:ring-primary" required/>
                </div>
                <p className="text-[9px] text-gray-muted mt-1">Нажимая кнопку, вы соглашаетесь на обработку персональных данных</p>
              </div>
              <button type="submit"
                className="bg-primary text-white text-xs font-black uppercase tracking-wider py-3 px-6 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all self-end sm:self-auto whitespace-nowrap">
                Получить предложение
              </button>
            </form>
          </div>
        </section>

        {/* ── ОСАГО / КАСКО КАРТОЧКИ ── */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
            {/* ОСАГО */}
            <div className="bg-[#F4F4F4] rounded-2xl p-5 sm:p-7 flex items-start gap-5 border border-neutral-200 hover:shadow-md transition-all">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/>
                </svg>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="text-lg font-black text-dark">ОСАГО</h3>
                <p className="text-sm text-gray-text font-medium leading-relaxed">
                  Обязательное страхование автогражданской ответственности. Оформите полис ОСАГО по выгодной цене без комиссии и переплат.
                </p>
                <button onClick={openCallback}
                  className="self-start mt-2 bg-primary text-white text-xs font-black uppercase tracking-wider py-2.5 px-6 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                  Рассчитать
                </button>
              </div>
            </div>

            {/* КАСКО */}
            <div className="bg-[#F4F4F4] rounded-2xl p-5 sm:p-7 flex items-start gap-5 border border-neutral-200 hover:shadow-md transition-all">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-primary/10 rounded-2xl flex items-center justify-center shrink-0">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
              </div>
              <div className="flex flex-col gap-2 flex-1">
                <h3 className="text-lg font-black text-dark">КАСКО</h3>
                <p className="text-sm text-gray-text font-medium leading-relaxed">
                  Добровольное страхование автомобиля от угона и повреждений. Выгодные условия от ведущих страховых компаний.
                </p>
                <button onClick={openCallback}
                  className="self-start mt-2 bg-primary text-white text-xs font-black uppercase tracking-wider py-2.5 px-6 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                  Рассчитать
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── ОСАГО СЕКЦИЯ ── */}
        <section className="max-w-7xl mx-auto px-4 py-2 sm:py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="flex flex-col gap-5">
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark">Оформить ОСАГО легко и удобно</h2>
              <p className="text-sm text-gray-text font-medium leading-relaxed">
                ОСАГО — это обязательный полис для любого автовладельца. Разберёмся с документами за вас и оформим официальный полис по минимальной цене без посещения страховой компании.
              </p>
              <div>
                <p className="text-sm font-black text-dark mb-3">Преимущества страхового полиса:</p>
                <ul className="flex flex-col gap-2.5">
                  {[
                    'Не нужно платить штраф за отсутствие или просроченное ОСАГО',
                    'Гарантированное покрытие ущерба пострадавшим в ДТП',
                    'Полис хранится в электронном виде — всегда с собой',
                    'Оформление займёт всего 5–10 минут онлайн',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                        </svg>
                      </div>
                      <span className="text-sm text-dark font-medium leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={openCallback}
                className="self-start bg-primary text-white text-sm font-black uppercase tracking-wider py-4 px-8 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                Оформить полис
              </button>
            </div>
            <div className="flex items-center justify-center bg-[#F4F4F4] rounded-2xl p-8 sm:p-12 aspect-video">
              {/* ОСАГО illustration */}
              <div className="relative flex items-center justify-center w-full h-full">
                <div className="absolute w-40 h-56 bg-white border-2 border-neutral-300 rounded-xl shadow-lg rotate-[-8deg] flex flex-col p-4 gap-2">
                  <div className="h-2 bg-primary rounded w-2/3"/>
                  <div className="h-1.5 bg-neutral-200 rounded w-full"/>
                  <div className="h-1.5 bg-neutral-200 rounded w-5/6"/>
                  <div className="h-1.5 bg-neutral-200 rounded w-4/5"/>
                  <div className="mt-auto h-8 bg-primary/20 rounded flex items-center justify-center">
                    <span className="text-[9px] font-black text-primary uppercase">ОСАГО</span>
                  </div>
                </div>
                <div className="absolute w-40 h-56 bg-white border-2 border-neutral-300 rounded-xl shadow-lg rotate-[6deg] flex flex-col p-4 gap-2 ml-8 mt-4">
                  <div className="h-2 bg-green-500 rounded w-2/3"/>
                  <div className="h-1.5 bg-neutral-200 rounded w-full"/>
                  <div className="h-1.5 bg-neutral-200 rounded w-5/6"/>
                  <div className="h-1.5 bg-neutral-200 rounded w-4/5"/>
                  <div className="mt-auto h-8 bg-green-100 rounded flex items-center justify-center">
                    <span className="text-[9px] font-black text-green-700 uppercase">КАСКО</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── КАСКО СЕКЦИЯ ── */}
        <section className="w-full bg-[#F4F4F4] py-8 sm:py-14 mt-8">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark mb-2">Выбрать своё КАСКО просто и выгодно</h2>
            <p className="text-sm text-gray-text font-semibold mb-8">Три программы на выбор — от базовой до полной защиты</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {[
                {
                  name: 'Доступное КАСКО',
                  price: 'от 18 000 ₽/год',
                  color: 'border-neutral-200',
                  items: [
                    'Полное КАСКО для авто стоимостью до 500 000 ₽',
                    'Защита от угона, полной гибели и стихийных бедствий',
                    'ДТП с возмещением ущерба без справок',
                    'Круглосуточная помощь на дороге',
                    'Без учёта износа деталей',
                  ]
                },
                {
                  name: 'Оптимальное КАСКО',
                  price: 'от 38 000 ₽/год',
                  color: 'border-primary',
                  badge: 'Популярное',
                  items: [
                    'Выплаты до 90% от стоимости авто до 1 000 000 ₽',
                    'Включает защиту от ДТП и угона',
                    'Ремонт у дилера по гарантии завода',
                    'ДТП: компенсация без справок до 50 000 ₽',
                    'Эвакуация и аварийный комиссар',
                  ]
                },
                {
                  name: 'Полное КАСКО',
                  price: 'от 65 000 ₽/год',
                  color: 'border-neutral-200',
                  items: [
                    'Полная защита авто любой стоимости',
                    'Возмещение 100% ущерба без износа',
                    'GAP-страхование — защита от обесценивания',
                    'Замена автомобиля на время ремонта',
                    'Персональный менеджер 24/7',
                  ]
                },
              ].map((plan) => (
                <div key={plan.name} className={`bg-white rounded-2xl border-2 p-5 sm:p-6 flex flex-col gap-4 relative ${plan.color}`}>
                  {plan.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full">
                      {plan.badge}
                    </span>
                  )}
                  <div>
                    <h3 className="text-base font-black text-dark">{plan.name}</h3>
                    <p className="text-lg font-black text-primary mt-1">{plan.price}</p>
                  </div>
                  <ul className="flex flex-col gap-2 flex-1">
                    {plan.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-xs text-dark font-semibold">
                        <svg className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                        </svg>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button onClick={openCallback}
                    className="w-full bg-primary text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all mt-auto">
                    Оформить полис
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ПАРТНЁРЫ ── */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-14">
          <div className="flex items-center justify-between mb-7">
            <h2 className="text-xl sm:text-2xl font-black text-dark">Наши партнёры</h2>
            <div className="flex gap-2">
              <button className="w-9 h-9 border border-neutral-200 rounded-lg flex items-center justify-center text-dark hover:bg-neutral-100 cursor-pointer transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary-hover cursor-pointer transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {['Альфа Страхование', 'ВСК', 'Согласие', 'Росгосстрах'].map((name) => (
              <div key={name}
                className="bg-[#F4F4F4] border border-neutral-200 rounded-2xl h-20 sm:h-24 flex items-center justify-center px-4 hover:shadow-md transition-all cursor-pointer">
                <span className="text-sm font-black text-dark text-center">{name}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="w-full bg-[#F4F4F4] py-8 sm:py-14">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl sm:text-2xl font-black text-dark mb-6">Часто задаваемые вопросы</h2>
            <div className="flex flex-col gap-3">
              {[
                { q: 'Чем отличается ОСАГО от КАСКО?', a: 'ОСАГО — обязательный полис, покрывает ущерб пострадавшему в ДТП. КАСКО — добровольное страхование, покрывает ущерб вашему собственному автомобилю от любых рисков.' },
                { q: 'Сколько стоит ОСАГО в 2026 году?', a: 'Стоимость ОСАГО зависит от мощности авто, региона, стажа водителя и коэффициента бонус-малус. В среднем от 2 612 ₽ до 15 000 ₽ в год.' },
                { q: 'Можно ли оформить КАСКО без ОСАГО?', a: 'Да, КАСКО и ОСАГО — это независимые полисы. Однако для управления автомобилем ОСАГО обязателен по закону.' },
                { q: 'Как быстро оформить полис?', a: 'Оставьте заявку на нашем сайте или позвоните по телефону. Менеджер перезвонит в течение 5 минут и оформит полис за 10–15 минут.' },
              ].map(({ q, a }) => (
                <details key={q} className="bg-white rounded-2xl border border-neutral-200 overflow-hidden group">
                  <summary className="flex items-center justify-between px-5 py-4 cursor-pointer font-bold text-dark text-sm select-none list-none">
                    <span>{q}</span>
                    <svg className="w-5 h-5 text-gray-text group-open:rotate-180 transition-transform shrink-0 ml-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                    </svg>
                  </summary>
                  <div className="px-5 pb-4 text-sm text-gray-text font-medium leading-relaxed border-t border-neutral-100 pt-3">{a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-14">
          <div className="bg-[#262626] rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row items-center gap-6 justify-between relative overflow-hidden">
            <div className="absolute right-0 bottom-0 w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none"/>
            <div className="flex flex-col gap-3 text-center sm:text-left relative z-10">
              <h2 className="text-xl sm:text-2xl font-black text-white">Оформите полис прямо сейчас</h2>
              <p className="text-sm text-neutral-300">Без комиссии · Официальные СК · Электронный полис за 10 минут</p>
            </div>
            <div className="flex flex-col xs:flex-row gap-3 relative z-10">
              <button onClick={openCallback}
                className="bg-primary text-white text-sm font-black uppercase tracking-wider py-4 px-8 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all whitespace-nowrap">
                Получить консультацию
              </button>
              <a href={`tel:${contacts.phone1.replace(/[^0-9+]/g, '')}`}
                className="border border-neutral-600 text-white text-sm font-bold uppercase tracking-wider py-4 px-6 rounded-xl hover:border-white cursor-pointer transition-all text-center whitespace-nowrap">
                {contacts.phone1}
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <Modals />
    </div>
  );
}
