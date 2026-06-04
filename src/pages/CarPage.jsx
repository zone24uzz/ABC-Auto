import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Modals from '../components/Modals';

const fmt = (n) => n.toLocaleString('ru-RU');

const TRIMS = [
  { name: 'Active',     price: 0,       features: ['Климат-контроль', 'ABS / ESP', 'Подушки x4', 'Парктроник'] },
  { name: 'Ambition',   price: 80000,   features: ['Климат-контроль', 'ABS / ESP', 'Подушки x6', 'Парктроник', 'Камера заднего вида', 'Подогрев сидений'] },
  { name: 'Style',      price: 160000,  features: ['Климат-контроль', 'ABS / ESP', 'Подушки x8', 'Парктроник 360°', 'Камера 360°', 'Подогрев сидений', 'Кожаный салон', 'Панорамная крыша'] },
];

export default function CarPage() {
  const { id } = useParams();
  const { cars, favorites, comparison, toggleFavorite, toggleComparison, setModal, setModalData, assets } = useApp();

  const car = cars.find((c) => c.id === parseInt(id));
  const [activeImg, setActiveImg]   = useState(0);
  const [activeTrim, setActiveTrim] = useState(0);

  if (!car) return (
    <div className="min-h-screen flex flex-col font-sans antialiased">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-2xl font-black text-dark">Автомобиль не найден</h1>
        <Link to="/catalog" className="bg-primary text-white font-bold uppercase tracking-wider py-3 px-8 rounded-lg hover:bg-primary-hover cursor-pointer transition-colors">
          Вернуться в каталог
        </Link>
      </div>
      <Footer /><Modals />
    </div>
  );

  const isFav  = favorites.includes(car.id);
  const isComp = comparison.includes(car.id);
  const images = [car.image, car.image, car.image, car.image, car.image];
  const related = cars.filter((c) => c.id !== car.id).slice(0, 3);

  const rate      = 0.019 / 12;
  const term      = 60;
  const trimExtra = TRIMS[activeTrim].price;
  const basePrice = car.price + trimExtra;
  const principal = basePrice - 300000;
  const monthly   = Math.round((principal * rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1));

  const openModal = (type) => {
    setModalData({ carId: car.id, carName: `${car.brand} ${car.model} ${TRIMS[activeTrim].name}`, price: basePrice, creditMonthly: monthly, image: car.image });
    setModal(type);
  };

  const specs = [
    ['Тип кузова', car.body],       ['Мощность', car.power],
    ['Коробка', car.transmission],  ['Расход', car.consumption],
    ['Разгон 0–100', car.acceleration], ['Макс. скорость', car.speed],
    ['Привод', 'Передний'],         ['Топливо', 'Бензин'],
    ['Объём', '1.6 л'],             ['Мест', '5'],
    ['Страна сборки', 'Россия'],    ['Гарантия', '3 года'],
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-dark">
      <Header />
      <main>

        {/* ═══ HERO ═══ */}
        <section className="w-full bg-[#F4F4F4]">
          <div className="max-w-7xl mx-auto px-4 py-5">
            {/* Breadcrumb */}
            <nav className="flex flex-wrap items-center gap-1.5 text-xs text-gray-text font-semibold mb-4">
              <Link to="/" className="hover:text-primary">Главная</Link><span className="text-gray-muted">›</span>
              <Link to="/catalog" className="hover:text-primary">Каталог</Link><span className="text-gray-muted">›</span>
              <Link to={`/brand/${car.brand.toLowerCase()}`} className="hover:text-primary">{car.brand}</Link><span className="text-gray-muted">›</span>
              <span className="text-dark">{car.model}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
              {/* Left: title + price + actions */}
              <div className="flex flex-col gap-4 order-2 lg:order-1">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    {car.isOfferOfDay && (
                      <span className="bg-primary text-white text-[10px] font-black uppercase tracking-wider py-1 px-2.5 rounded-md">Предложение дня</span>
                    )}
                    <span className="text-xs text-gray-text font-semibold">В наличии · ПТС</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-dark leading-tight">{car.brand} {car.model}</h1>
                  <p className="text-sm text-gray-text font-semibold mt-1">{car.version}</p>
                </div>

                {/* Prices */}
                <div className="flex items-end gap-4 flex-wrap">
                  <div>
                    <span className="text-xs text-gray-text line-through block">{fmt(car.oldPrice + trimExtra)} ₽</span>
                    <span className="text-3xl font-black text-dark leading-none">{fmt(basePrice)} ₽</span>
                  </div>
                  <div className="bg-green-100 text-green-700 text-xs font-black px-3 py-2 rounded-lg">
                    Выгода {fmt(car.benefit)} ₽
                  </div>
                </div>

                {/* Credit row */}
                <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-xl px-4 py-3">
                  <svg className="w-4 h-4 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"/>
                  </svg>
                  <span className="text-xs font-bold text-dark">
                    В кредит от <span className="text-primary font-black text-sm">{fmt(monthly)} ₽/мес.</span>
                    <span className="text-gray-text font-normal"> · ставка 1.9%</span>
                  </span>
                </div>

                {/* Quick specs row */}
                <div className="flex flex-wrap gap-2">
                  {[
                    { icon: 'M13 10V3L4 14h7v7l9-11h-7z', val: car.power },
                    { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', val: car.acceleration },
                    { icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z', val: car.transmission },
                    { icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16', val: car.consumption },
                  ].map(({ icon, val }, i) => (
                    <div key={i} className="flex items-center gap-1.5 bg-white border border-neutral-200 rounded-lg px-3 py-2">
                      <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon}/>
                      </svg>
                      <span className="text-xs font-bold text-dark">{val}</span>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="grid grid-cols-3 gap-2">
                  <button onClick={() => openModal('booking')} className="bg-neutral-100 hover:bg-neutral-200 text-dark text-xs font-black uppercase tracking-wider py-3.5 rounded-xl cursor-pointer border border-neutral-200 transition-colors">Резерв</button>
                  <button onClick={() => openModal('callback')} className="bg-dark hover:bg-neutral-800 text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl cursor-pointer transition-colors">Детали</button>
                  <button onClick={() => openModal('credit')} className="bg-primary hover:bg-primary-hover text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-xl cursor-pointer hover-glow transition-colors">Купить</button>
                </div>

                {/* Fav + Compare */}
                <div className="flex items-center gap-3">
                  <button onClick={() => toggleFavorite(car.id)}
                    className={`flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-colors ${isFav ? 'text-primary' : 'text-gray-text hover:text-primary'}`}>
                    <svg className="w-4 h-4" fill={isFav ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-7.682-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                    {isFav ? 'В избранном' : 'В избранное'}
                  </button>
                  <span className="text-neutral-300">|</span>
                  <button onClick={() => toggleComparison(car.id)}
                    className={`flex items-center gap-1.5 text-xs font-bold cursor-pointer transition-colors ${isComp ? 'text-primary' : 'text-gray-text hover:text-primary'}`}>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z"/>
                    </svg>
                    {isComp ? 'В сравнении' : 'Сравнить'}
                  </button>
                </div>
              </div>

              {/* Right: main image */}
              <div className="relative flex items-center justify-center order-1 lg:order-2">
                <div className="absolute inset-0 flex items-center justify-end pr-0 pointer-events-none select-none overflow-hidden">
                  <span className="text-[100px] sm:text-[160px] lg:text-[200px] font-black text-dark/[0.04] leading-none uppercase tracking-tighter">{car.brand}</span>
                </div>
                <img src={images[activeImg]} alt={`${car.brand} ${car.model}`}
                  className="relative z-10 max-h-[220px] sm:max-h-[300px] lg:max-h-[380px] w-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-700"/>
              </div>
            </div>
          </div>
        </section>

        {/* ═══ ГАЛЕРЕЯ ПРЕВЬЮ ═══ */}
        <section className="w-full bg-white border-b border-neutral-100">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
              {images.map((img, i) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`shrink-0 w-20 h-14 sm:w-28 sm:h-20 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-center p-2 bg-[#F4F4F4] ${activeImg === i ? 'border-primary' : 'border-neutral-200 hover:border-neutral-300'}`}>
                  <img src={img} alt="" className="max-h-full max-w-full object-contain"/>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ КОМПЛЕКТАЦИИ ═══ */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-2">Автомобили {car.brand} {car.model} для вас</h2>
          <p className="text-sm text-gray-text font-semibold mb-6">Выберите подходящую комплектацию</p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            {TRIMS.map((trim, i) => (
              <button key={trim.name} onClick={() => setActiveTrim(i)}
                className={`text-left rounded-2xl border-2 p-5 cursor-pointer transition-all ${activeTrim === i ? 'border-primary bg-primary/5' : 'border-neutral-200 hover:border-neutral-300 bg-white'}`}>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-base font-black ${activeTrim === i ? 'text-primary' : 'text-dark'}`}>{trim.name}</span>
                  {activeTrim === i && (
                    <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                  )}
                </div>
                <div className="text-lg font-black text-dark mb-3">
                  {fmt(car.price + trim.price)} ₽
                </div>
                <ul className="flex flex-col gap-1.5">
                  {trim.features.map((f) => (
                    <li key={f} className="flex items-center gap-1.5 text-xs text-gray-text font-semibold">
                      <svg className="w-3 h-3 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
              </button>
            ))}
          </div>

          {/* Gifts */}
          <div className="bg-[#F4F4F4] rounded-2xl p-5 flex flex-wrap gap-4 items-center">
            <span className="text-sm font-black text-dark">🎁 Подарки при покупке:</span>
            {car.gifts.map((g) => (
              <div key={g} className="flex items-center gap-2 bg-white border border-neutral-200 rounded-xl px-3 py-2">
                <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center shrink-0">
                  <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                  </svg>
                </div>
                <span className="text-xs font-bold text-dark">{g}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ХАРАКТЕРИСТИКИ ═══ */}
        <section className="w-full bg-[#F4F4F4] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl sm:text-2xl font-black text-dark mb-6">Технические характеристики</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {specs.map(([label, value]) => (
                <div key={label} className="bg-white rounded-xl px-5 py-4 flex items-center justify-between border border-neutral-100">
                  <span className="text-sm text-gray-text font-semibold">{label}</span>
                  <span className="text-sm font-black text-dark">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ КРЕДИТНЫЙ БЛОК ═══ */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="flex flex-col gap-5">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-dark">Купить {car.brand} {car.model} в кредит</h2>
                <p className="text-sm text-gray-text font-semibold mt-1">Государственная программа льготного кредитования</p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[{ label: 'Ставка', value: '1.9%', color: 'text-primary' }, { label: 'Срок', value: '60 мес.' }, { label: 'Взнос', value: 'от 0 ₽' }].map(({ label, value, color }) => (
                  <div key={label} className="bg-[#F4F4F4] rounded-xl p-4 text-center border border-neutral-200">
                    <div className="text-[10px] text-gray-text font-semibold uppercase tracking-wider">{label}</div>
                    <div className={`text-xl font-black mt-1 ${color || 'text-dark'}`}>{value}</div>
                  </div>
                ))}
              </div>
              <div className="bg-[#F4F4F4] rounded-2xl p-5 border border-neutral-200 flex items-center justify-between flex-wrap gap-3">
                <div>
                  <div className="text-xs text-gray-text font-semibold">Стоимость авто</div>
                  <div className="text-xl font-black text-dark">{fmt(basePrice)} ₽</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-text font-semibold">Ежемесячно</div>
                  <div className="text-2xl font-black text-primary">{fmt(monthly)} ₽</div>
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => openModal('credit')}
                  className="flex-1 bg-primary text-white text-sm font-black uppercase tracking-wider py-4 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                  Оформить кредит
                </button>
                <button onClick={() => openModal('callback')}
                  className="flex-1 bg-dark text-white text-sm font-black uppercase tracking-wider py-4 rounded-xl hover:bg-neutral-800 cursor-pointer transition-all">
                  Консультация
                </button>
              </div>
              <p className="text-[10px] text-gray-muted">Одобрение за 30 мин · Более 20 банков · Без справок</p>
            </div>
            <div className="flex items-center justify-center">
              <img src={assets.calcCarImage} alt="Кредит"
                className="max-w-full max-h-64 object-contain drop-shadow-xl animate-float"/>
            </div>
          </div>
        </section>

        {/* ═══ ТЁМНЫЙ ПРОМО БАННЕР ═══ */}
        <section className="w-full bg-[#262626] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center gap-6 justify-between">
            <div className="flex flex-col gap-3 text-center sm:text-left max-w-xl">
              <span className="text-xs font-black text-primary uppercase tracking-widest">Специальное предложение</span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                Отличная альтернатива — {car.brand} {car.model} для вас
              </h2>
              <p className="text-sm text-neutral-300">Государственная программа льготного кредитования −10%</p>
              <button onClick={() => openModal('credit')}
                className="self-center sm:self-start bg-primary text-white text-xs font-black uppercase tracking-wider py-3.5 px-8 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                Узнать подробнее
              </button>
            </div>
            <img src={assets.promoCarImage} alt="Promo"
              className="w-40 sm:w-56 lg:w-72 h-auto object-contain drop-shadow-xl animate-float shrink-0"/>
          </div>
        </section>

        {/* ═══ ГАЛЕРЕЯ ФОТО ═══ */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl sm:text-2xl font-black text-dark">Фотогалерея</h2>
            <span className="text-xs text-gray-text font-semibold">{images.length} фото</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <div className="sm:row-span-2 rounded-2xl overflow-hidden bg-[#F4F4F4] flex items-center justify-center p-6 h-56 sm:h-auto cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() => setActiveImg(0)}>
              <img src={images[0]} alt="" className="max-h-full max-w-full object-contain drop-shadow-md"/>
            </div>
            {images.slice(1, 5).map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden bg-[#F4F4F4] flex items-center justify-center p-4 h-36 sm:h-44 cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setActiveImg(i + 1)}>
                <img src={img} alt="" className="max-h-full max-w-full object-contain drop-shadow-sm"/>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ ПОХОЖИЕ АВТО ═══ */}
        <section className="w-full bg-[#F4F4F4] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-dark">Похожие автомобили</h2>
                <p className="text-xs text-gray-text font-semibold mt-1">{related.length} автомобиля в наличии</p>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
              {related.map((rc) => (
                <Link key={rc.id} to={`/car/${rc.id}`}
                  className="bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-lg transition-all duration-300 group hover:-translate-y-1 flex flex-col">
                  <div className="bg-[#EFF0F0] h-36 sm:h-44 flex items-center justify-center p-4 overflow-hidden">
                    <img src={rc.image} alt={`${rc.brand} ${rc.model}`}
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-md"/>
                  </div>
                  <div className="p-4 flex-1 flex flex-col gap-1">
                    <h3 className="text-sm font-black text-dark group-hover:text-primary transition-colors">{rc.brand} {rc.model}</h3>
                    <p className="text-xs text-gray-text font-semibold">{rc.version}</p>
                    <div className="grid grid-cols-2 gap-1.5 mt-2 text-[10px] font-bold text-dark">
                      {[rc.power, rc.transmission, rc.consumption, rc.body].map((v, i) => (
                        <div key={i} className="bg-neutral-100 rounded-md px-2 py-1.5 text-center">{v}</div>
                      ))}
                    </div>
                    <div className="mt-auto pt-3 border-t border-neutral-100 flex items-baseline justify-between">
                      <span className="text-base font-black text-dark">от {fmt(rc.price)} ₽</span>
                      <span className="text-[10px] font-black text-primary">{fmt(rc.creditMonthly)} ₽/мес.</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="flex justify-center mt-7">
              <Link to="/catalog"
                className="bg-primary text-white text-sm font-black uppercase tracking-wider py-4 px-12 sm:px-16 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                Показать все авто
              </Link>
            </div>
          </div>
        </section>

        {/* ═══ РЕЙТИНГИ ═══ */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-6">Нам доверяют</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { name: 'Отзовик',    rating: '4.5', pct: '90%', color: 'bg-white border border-neutral-200' },
              { name: 'Яндекс',     rating: '4.1', pct: '88%', color: 'bg-[#F4F4F4]' },
              { name: 'Google',     rating: '4.5', pct: '92%', color: 'bg-[#F4F4F4]' },
            ].map((r) => (
              <div key={r.name} className={`rounded-2xl p-5 flex flex-col justify-between h-32 sm:h-36 ${r.color}`}>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-black text-dark">{r.name}</span>
                  <span className="bg-green-500 text-white text-sm font-black px-2.5 py-1 rounded-lg">{r.rating}</span>
                </div>
                <div className="flex items-center justify-between border-t border-neutral-200/60 pt-3">
                  <div className="flex gap-0.5">
                    {[...Array(4)].map((_, i) => (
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

        {/* ═══ ВИДЕО ОТЗЫВЫ ═══ */}
        <section className="w-full bg-[#F4F4F4] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl sm:text-2xl font-black text-dark mb-6">Отзывы</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {['Сергей В.', 'Алексей С.', 'Мария К.'].map((name, i) => (
                <div key={i} className="bg-[#262626] rounded-2xl overflow-hidden cursor-pointer group"
                  onClick={() => { setModalData({ videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', title: `Отзыв: ${name}` }); setModal('video'); }}>
                  <div className="h-36 sm:h-44 flex items-center justify-center relative">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg z-10">
                      <svg className="w-5 h-5 fill-current text-white translate-x-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                    </div>
                    <span className="absolute bottom-3 left-3 text-[10px] text-primary bg-white/10 font-black py-1 px-3 rounded-md uppercase tracking-wider">Видео-отзыв</span>
                  </div>
                  <div className="px-4 py-3 border-t border-neutral-700">
                    <p className="text-xs font-bold text-white">{name}</p>
                    <p className="text-[10px] text-neutral-400 mt-0.5">{car.brand} {car.model} — доволен покупкой</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══ БЛОГ ═══ */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-black text-dark">Блог</h2>
            <Link to="/" className="text-xs font-bold text-primary hover:underline">Все статьи →</Link>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { img: assets.blogSkodaImg, cat: 'Тест-драйв', title: `${car.brand} ${car.model} — подробный тест-драйв 2026`, date: '15 мая' },
              { img: assets.blogKiaImg, cat: 'Обзор', title: `Плюсы и минусы ${car.brand} ${car.model} после 50 000 км`, date: '8 мая' },
              { img: assets.blogHyundaiImg, cat: 'Сравнение', title: `${car.brand} ${car.model} против конкурентов`, date: '1 мая' },
              { img: assets.blogVolkswagenImg, cat: 'Советы', title: `Как выбрать комплектацию ${car.brand} ${car.model}`, date: '25 апр' },
            ].map((post) => (
              <div key={post.title} className="bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-lg cursor-pointer group transition-all hover:-translate-y-1 flex flex-col">
                <div className="h-36 sm:h-40 overflow-hidden relative bg-neutral-100">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  <span className="absolute top-2 left-2 bg-dark/70 text-white text-[9px] font-black uppercase tracking-wider py-1 px-2 rounded-md">{post.cat}</span>
                </div>
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                  <h3 className="text-xs sm:text-sm font-black text-dark leading-snug line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <div className="flex justify-between items-center text-[10px] text-gray-muted font-bold pt-2 border-t border-neutral-100 mt-2">
                    <span>{post.date}</span>
                    <span className="text-primary">Читать →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ SEO ТЕКСТ ═══ */}
        <section className="w-full bg-[#F4F4F4] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-lg sm:text-xl font-black text-dark mb-4">Купить {car.brand} {car.model} в Москве</h2>
            <p className="text-sm text-gray-text font-medium leading-relaxed mb-3">
              Автосалон ABC AUTO предлагает {car.brand} {car.model} {car.version} в Москве от {fmt(basePrice)} ₽. Автомобиль в наличии с ПТС, готов к выдаче в день покупки.
            </p>
            <p className="text-sm text-gray-text font-medium leading-relaxed">
              Купить {car.brand} {car.model} в кредит от 1.9% — платёж от {fmt(monthly)} ₽/мес. Trade-in: оценка вашего авто за 15 минут, скидка до 150 000 ₽. Оставьте заявку — менеджер перезвонит в течение 5 минут.
            </p>
          </div>
        </section>

      </main>
      <Footer />
      <Modals />
    </div>
  );
}
