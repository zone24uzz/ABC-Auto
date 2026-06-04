import React, { useState, useEffect, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Modals from '../components/Modals';
import { BRANDS } from '../data/brandsData';

const fmt = n => n.toLocaleString('ru-RU');

/* ── Mini car card used in models section ── */
const ModelCard = ({ model, brandColor, onCreditClick }) => (
  <div className="bg-white rounded-2xl border border-neutral-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group hover:-translate-y-1 flex flex-col">
    <div className="bg-[#EFF0F0] flex items-center justify-center h-40 sm:h-48 p-4 overflow-hidden">
      <img src={`/src/assets/${model.img}.png`}
        onError={e => { e.target.src = '/src/assets/1059_8.png'; }}
        alt={model.name}
        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-md"/>
    </div>
    <div className="p-4 flex-1 flex flex-col gap-2">
      <h3 className="text-base font-black text-dark">{model.name}</h3>
      <p className="text-xs text-gray-text font-semibold">{model.body} · {model.engine}</p>
      <p className="text-lg font-black text-dark mt-1">{model.price}</p>
      <div className="mt-auto grid grid-cols-2 gap-2 pt-3">
        <button onClick={onCreditClick}
          className="bg-primary text-white text-[10px] font-black uppercase tracking-wider py-2.5 rounded-lg hover:bg-primary-hover cursor-pointer transition-colors hover-glow">
          Купить
        </button>
        <button onClick={onCreditClick}
          className="bg-neutral-100 hover:bg-neutral-200 text-dark text-[10px] font-black uppercase tracking-wider py-2.5 rounded-lg cursor-pointer transition-colors border border-neutral-200">
          Подробнее
        </button>
      </div>
    </div>
  </div>
);

/* ── Full car card used in catalog section ── */
const CarCard = ({ car, isFav, isComp, onFav, onComp, onModal }) => {
  const [tip, setTip] = useState(null);
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col relative group hover:-translate-y-1">
      <div className="absolute top-3 right-3 z-10 flex gap-1.5">
        {[
          { active: isComp, fn: onComp, d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z', fill: false },
          { active: isFav, fn: onFav, d: 'M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-7.682-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z', fill: true },
        ].map((b, i) => (
          <button key={i} onClick={b.fn} className={`w-8 h-8 rounded-full flex items-center justify-center shadow-sm cursor-pointer transition-all ${b.active ? 'bg-primary text-white' : 'bg-white/80 text-dark hover:text-primary'}`}>
            <svg className="w-4 h-4" fill={b.active && b.fill ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={b.d}/>
            </svg>
          </button>
        ))}
      </div>
      <Link to={`/car/${car.id}`} className="w-full h-44 bg-neutral-100 flex items-center justify-center p-4 relative overflow-hidden">
        <img src={car.image} alt={`${car.brand} ${car.model}`} className="max-w-[85%] max-h-[85%] object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500"/>
        <div className="absolute bottom-2 left-3 flex flex-col gap-1">
          {car.isOfferOfDay && <span className="bg-primary text-white text-[9px] font-black uppercase py-0.5 px-2 rounded-md">Предложение дня</span>}
          <span className="bg-white/90 text-primary text-[10px] font-black py-0.5 px-2 rounded-md shadow-sm">Выгода до {fmt(car.benefit)} ₽</span>
        </div>
      </Link>
      <div className="p-4 flex-1 flex flex-col">
        <Link to={`/car/${car.id}`} className="hover:text-primary transition-colors">
          <h3 className="text-base font-black text-dark">{car.brand} {car.model}</h3>
        </Link>
        <p className="text-xs text-gray-text font-bold mt-0.5">{car.version}</p>
        <div className="grid grid-cols-4 gap-1.5 mt-3 text-[10px] font-bold text-dark">
          {[{v:car.consumption,d:'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16'},{v:car.power,d:'M13 10V3L4 14h7v7l9-11h-7z'},{v:car.acceleration,d:'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'},{v:car.speed,d:'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2z'}].map(({v,d},i)=>(
            <div key={i} className="bg-neutral-100 rounded-md p-1.5 flex flex-col items-center gap-1 text-center">
              <svg className="w-3.5 h-3.5 text-gray-text" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={d}/></svg>
              <span>{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center gap-2">
          <span className="text-[10px] text-gray-text font-bold">Подарки:</span>
          <div className="flex gap-1">
            {car.gifts.map((g,gi)=>{const tid=`${car.id}-${gi}`;return(
              <div key={g} className="relative" onMouseEnter={()=>setTip(tid)} onMouseLeave={()=>setTip(null)}>
                <div className="w-5 h-5 bg-dark hover:bg-primary text-white rounded-full flex items-center justify-center cursor-pointer transition-colors">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                </div>
                {tip===tid&&<div className="absolute bottom-7 left-1/2 -translate-x-1/2 bg-dark text-white text-[10px] font-bold py-1 px-2 rounded shadow-lg whitespace-nowrap z-20">{g}<div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-dark"/></div>}
              </div>
            );})}
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-neutral-100 flex items-baseline justify-between">
          <div>
            <span className="text-xs text-gray-text line-through block">{fmt(car.oldPrice)} ₽</span>
            <span className="text-xl font-black text-dark leading-none mt-0.5 block">от {fmt(car.price)} ₽</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-gray-text uppercase tracking-wider block">В кредит от</span>
            <span className="text-xs font-black text-primary block mt-0.5">{fmt(car.creditMonthly)} ₽/мес.</span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-1.5 text-[10px] font-bold uppercase tracking-wider">
          <button onClick={()=>onModal('booking')} className="bg-neutral-100 hover:bg-neutral-200 text-dark py-3 rounded-lg cursor-pointer border border-neutral-200 transition-colors">Резерв</button>
          <button onClick={()=>onModal('callback')} className="bg-dark hover:bg-neutral-800 text-white py-3 rounded-lg cursor-pointer transition-colors">Детали</button>
          <button onClick={()=>onModal('credit')} className="bg-primary hover:bg-primary-hover text-white py-3 rounded-lg cursor-pointer hover-glow transition-colors">Купить</button>
        </div>
      </div>
    </div>
  );
};

/* ── Main BrandPage component ── */
const BrandPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const brand = BRANDS[slug];

  const { cars, favorites, comparison, toggleFavorite, toggleComparison, setModal, setModalData, assets } = useApp();

  const catalogRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(6);

  // Redirect unknown brand to catalog
  useEffect(() => { if (!brand) navigate('/catalog'); }, [brand]);

  if (!brand) return (
    <div className="min-h-screen bg-white font-sans antialiased text-dark flex flex-col">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-3xl font-black text-dark">Марка не найдена</h1>
        <p className="text-gray-text">Перейдите в каталог чтобы найти нужный автомобиль</p>
        <Link to="/catalog" className="bg-primary text-white font-bold uppercase tracking-wider py-3.5 px-8 rounded-lg hover:bg-primary-hover cursor-pointer transition-colors">
          Перейти в каталог
        </Link>
      </div>
      <Footer />
    </div>
  );

  if (!brand) return null;

  const brandCars = cars.filter(c => c.brand.toLowerCase() === brand.name.toLowerCase());
  const visibleCars = brandCars.slice(0, visibleCount);

  const openModal = (type, car) => {
    setModalData({ carId: car.id, carName: `${car.brand} ${car.model} ${car.version}`, price: car.price, creditMonthly: car.creditMonthly, image: car.image });
    setModal(type);
  };

  const scrollToCatalog = () => catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  const blogPosts = [
    { title: `Обзор ${brand.name} — что нового в 2026 году`, date: '15 мая', cat: 'Обзор', img: assets.blogSkodaImg },
    { title: `${brand.name}: плюсы и минусы — честный тест-драйв`, date: '8 мая', cat: 'Тест-драйв', img: assets.blogKiaImg },
    { title: `Как выбрать ${brand.name} в 2026: полное руководство`, date: '1 мая', cat: 'Советы', img: assets.blogHyundaiImg },
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-dark">
      <Header />

      {/* ── HERO ── */}
      <section className="relative w-full overflow-hidden bg-[#EFF0F0] min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-center">
        {/* Brand name watermark */}
        <span className="absolute right-0 top-1/2 -translate-y-1/2 text-[120px] sm:text-[200px] lg:text-[260px] font-black leading-none select-none pointer-events-none opacity-[0.06] text-dark uppercase tracking-tighter pr-4">
          {brand.name}
        </span>

        <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-8 py-10 sm:py-12 relative z-10">
          {/* Text */}
          <div className="flex flex-col gap-4 text-center lg:text-left order-2 lg:order-1">
            <span className="inline-block self-center lg:self-start text-white text-xs font-black uppercase tracking-wider px-4 py-1.5 rounded-md"
              style={{ backgroundColor: brand.color }}>
              {brand.heroBadge}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl font-black text-dark leading-tight">
              {brand.heroTitle}
            </h1>
            <p className="text-sm sm:text-base text-gray-text font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
              {brand.heroSubtitle}
            </p>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start mt-2">
              <button onClick={() => { setModal('credit'); }}
                className="bg-primary text-white text-sm font-bold uppercase tracking-wider py-3.5 px-8 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                Узнать цену
              </button>
              <button onClick={scrollToCatalog}
                className="border-2 border-dark text-dark text-sm font-bold uppercase tracking-wider py-3 px-8 rounded-lg hover:bg-dark hover:text-white cursor-pointer transition-all">
                Смотреть авто
              </button>
            </div>
          </div>
          {/* Hero car image */}
          <div className="flex items-center justify-center order-1 lg:order-2">
            <img src={assets.heroCarImg} alt={brand.name}
              className="max-h-[200px] sm:max-h-[280px] lg:max-h-[380px] w-auto object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform duration-700"/>
          </div>
        </div>
      </section>

      <main className="max-w-7xl mx-auto px-4">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-text font-semibold py-4 sm:py-5">
          <Link to="/" className="hover:text-primary transition-colors">Главная</Link>
          <span className="text-gray-muted">›</span>
          <Link to="/catalog" className="hover:text-primary transition-colors">Каталог</Link>
          <span className="text-gray-muted">›</span>
          <span className="text-dark">{brand.name}</span>
        </nav>

        {/* ── MODELS GRID ── */}
        <section className="py-6 sm:py-10">
          <div className="flex items-center justify-between mb-5 sm:mb-7">
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark">Модельный ряд {brand.name}</h2>
              <p className="text-xs sm:text-sm text-gray-text mt-1 font-semibold">Все автомобили в наличии с ПТС</p>
            </div>
            <button onClick={scrollToCatalog}
              className="hidden sm:flex items-center gap-2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-2.5 px-5 rounded-lg hover:bg-primary-hover cursor-pointer transition-all hover-glow">
              Все авто
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {brand.models.map(m => (
              <ModelCard key={m.name} model={m} brandColor={brand.color} onCreditClick={() => setModal('credit')}/>
            ))}
          </div>
        </section>

        {/* ── CREDIT BANNER ── */}
        <section className="py-2 sm:py-4 mb-4">
          <div className="bg-[#262626] rounded-2xl overflow-hidden relative px-5 py-8 sm:px-10 sm:py-10 flex flex-col sm:flex-row items-center gap-6 justify-between">
            <div className="absolute right-0 bottom-0 w-72 h-72 rounded-full bg-primary/20 blur-3xl pointer-events-none"/>
            <div className="relative z-10 flex flex-col gap-3 text-center sm:text-left max-w-lg">
              <span className="text-xs font-black text-primary uppercase tracking-widest">Специальное предложение</span>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                Государственная программа льготного автокредитования <span className="text-primary">1,9%</span>
              </h2>
              <p className="text-sm text-neutral-300 font-medium">Для покупателей {brand.name}. Одобрение за 30 минут. Первый взнос от 0%.</p>
              <div className="flex flex-wrap gap-3 justify-center sm:justify-start mt-1">
                <button onClick={() => setModal('credit')}
                  className="bg-primary text-white text-xs font-black uppercase tracking-wider py-3.5 px-8 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                  Оформить кредит
                </button>
                <button onClick={() => setModal('callback')}
                  className="border border-neutral-500 text-white text-xs font-bold uppercase tracking-wider py-3.5 px-6 rounded-lg hover:border-white cursor-pointer transition-all">
                  Консультация
                </button>
              </div>
            </div>
            <div className="relative z-10 flex-shrink-0">
              <img src={assets.calcCarImage} alt="Кредит" className="w-48 sm:w-60 lg:w-72 h-auto object-contain drop-shadow-xl animate-float"/>
            </div>
          </div>
        </section>

        {/* ── SPECIAL OFFERS (спецпредложения) ── */}
        <section className="py-6 sm:py-10">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-5 sm:mb-6">Спецпредложения</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {[
              { title: 'Экспресс-кредит', desc: 'Одобрение по 2 документам за 30 минут', img: assets.offerExpressImg },
              { title: 'Первый автомобиль', desc: 'Дополнительная скидка 10% от государства', img: assets.offerFirstImg },
              { title: 'Семейный автомобиль', desc: 'Льготный кредит для семей с детьми', img: assets.offerFamilyImg },
            ].map(o => (
              <div key={o.title} className="bg-[#EFF0F0] rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between h-44 sm:h-52 border border-neutral-200 group hover:shadow-md transition-all">
                <div className="absolute right-[-10px] bottom-[-15px] w-40 h-40 rounded-full bg-white/50 group-hover:scale-110 transition-transform pointer-events-none"/>
                <img src={o.img} alt={o.title} className="absolute right-2 bottom-2 w-32 sm:w-40 h-auto object-contain pointer-events-none drop-shadow-md z-10 group-hover:scale-105 transition-transform duration-500"/>
                <div className="relative z-10">
                  <h3 className="text-base font-black text-dark">{o.title}</h3>
                  <p className="text-[10px] text-gray-text font-black uppercase tracking-wider mt-1">{o.desc}</p>
                  <p className="text-xs font-bold text-primary mt-2">1,9% по льготной ставке</p>
                </div>
                <button onClick={() => setModal('credit')}
                  className="relative z-10 mt-auto self-start bg-neutral-200 hover:bg-neutral-300 text-dark text-[10px] font-black uppercase tracking-wider py-2.5 px-5 rounded-lg cursor-pointer transition-all">
                  Узнать больше
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* ── CATALOG ── */}
        <section ref={catalogRef} className="py-6 sm:py-10 scroll-mt-24">
          <div className="flex items-center justify-between mb-5 sm:mb-7">
            <div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark">Автомобили {brand.name} в наличии</h2>
              <p className="text-xs sm:text-sm text-gray-text mt-1 font-semibold">
                {brandCars.length > 0 ? `${brandCars.length} автомобиля с ПТС` : 'Скоро в наличии'}
              </p>
            </div>
            <Link to="/catalog" className="hidden sm:flex items-center gap-2 text-xs font-bold text-primary hover:underline cursor-pointer">
              Весь каталог →
            </Link>
          </div>

          {brandCars.length === 0 ? (
            /* If no exact-brand cars, show all cars as placeholder */
            <div className="bg-[#EFF0F0] rounded-2xl p-8 sm:p-12 text-center flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ backgroundColor: brand.color + '20' }}>
                <span className="text-2xl font-black" style={{ color: brand.color }}>{brand.name[0]}</span>
              </div>
              <h3 className="text-lg font-black text-dark">Автомобили {brand.name} появятся в ближайшее время</h3>
              <p className="text-sm text-gray-text max-w-md">Оставьте заявку и мы сообщим о поступлении или подберём похожий автомобиль</p>
              <div className="flex flex-wrap gap-3 justify-center">
                <button onClick={() => setModal('callback')}
                  className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-3.5 px-8 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                  Оставить заявку
                </button>
                <Link to="/catalog"
                  className="border-2 border-dark text-dark text-xs font-bold uppercase tracking-wider py-3 px-8 rounded-lg hover:bg-dark hover:text-white cursor-pointer transition-all">
                  Смотреть каталог
                </Link>
              </div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
                {visibleCars.map(car => (
                  <CarCard key={car.id} car={car}
                    isFav={favorites.includes(car.id)} isComp={comparison.includes(car.id)}
                    onFav={() => toggleFavorite(car.id)} onComp={() => toggleComparison(car.id)}
                    onModal={(type) => openModal(type, car)}/>
                ))}
              </div>
              {visibleCount < brandCars.length && (
                <div className="flex justify-center mt-8">
                  <button onClick={() => setVisibleCount(v => v + 6)}
                    className="bg-primary text-white text-sm font-bold uppercase tracking-wider py-4 px-12 sm:px-16 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                    Показать ещё ({brandCars.length - visibleCount})
                  </button>
                </div>
              )}
            </>
          )}
        </section>

        {/* ── ABOUT BRAND ── */}
        <section className="py-6 sm:py-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col gap-4">
              <h2 className="text-xl sm:text-2xl font-black text-dark">О марке {brand.name}</h2>
              <p className="text-sm sm:text-base text-gray-text font-medium leading-relaxed">{brand.about}</p>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {brand.advantages.map((adv, i) => (
                  <div key={i} className="flex items-start gap-2.5 bg-neutral-50 rounded-xl p-3.5 border border-neutral-100">
                    <div className="w-5 h-5 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/>
                      </svg>
                    </div>
                    <span className="text-xs font-bold text-dark leading-snug">{adv}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setModal('callback')}
                className="self-start mt-2 bg-primary text-white text-xs font-bold uppercase tracking-wider py-3.5 px-8 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                Получить консультацию
              </button>
            </div>
            <div className="lg:col-span-5 bg-[#EFF0F0] rounded-2xl p-6 sm:p-8 flex items-center justify-center aspect-video">
              <img src={assets.heroCarImg} alt={brand.name}
                className="max-h-48 sm:max-h-64 w-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"/>
            </div>
          </div>
        </section>

        {/* ── BLOG ── */}
        <section className="py-6 sm:py-10 border-t border-neutral-100">
          <div className="flex justify-between items-center mb-5 sm:mb-7">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-dark">Статьи о {brand.name}</h2>
              <p className="text-xs sm:text-sm text-gray-text mt-1 font-semibold">Обзоры, тест-драйвы, советы</p>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {blogPosts.map(post => (
              <div key={post.title} className="bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-lg transition-all cursor-pointer group hover:-translate-y-1 flex flex-col">
                <div className="h-36 sm:h-44 overflow-hidden relative bg-neutral-100">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  <span className="absolute top-2 left-2 bg-dark/70 text-white text-[9px] font-black uppercase tracking-wider py-1 px-2 rounded-md">{post.cat}</span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <h3 className="text-sm font-black text-dark leading-snug line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <div className="flex justify-between items-center text-[10px] text-gray-muted font-bold pt-3 border-t border-neutral-100 mt-3">
                    <span>{post.date}</span>
                    <span className="text-primary">Читать →</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── OTHER BRANDS ── */}
        <section className="py-6 sm:py-10 border-t border-neutral-100 mb-4">
          <h2 className="text-lg sm:text-xl font-black text-dark mb-4 sm:mb-5">Другие марки</h2>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {['Skoda','Kia','Hyundai','Volkswagen','Toyota','BMW','Mercedes','Audi'].filter(b => b.toLowerCase() !== brand.name.toLowerCase()).map(b => (
              <Link key={b} to={`/brand/${b.toLowerCase()}`}
                className="text-xs sm:text-sm font-bold text-dark border-2 border-neutral-200 hover:border-primary hover:text-primary py-2 px-4 sm:px-5 rounded-xl transition-all cursor-pointer">
                {b}
              </Link>
            ))}
          </div>
        </section>

      </main>

      <Footer />
      <Modals />
    </div>
  );
};

export default BrandPage;
