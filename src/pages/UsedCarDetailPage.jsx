import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Modals from '../components/Modals';

const fmt = (n) => n.toLocaleString('ru-RU');

const USED_CARS = [
  { id: 101, brand: 'Toyota', model: 'Camry', version: '2.5 AT Comfort', year: 2021, mileage: 45000, price: 2490000, oldPrice: 2650000, creditMonthly: 17800, body: 'Седан', transmission: 'Автомат', power: '181 л.с.', consumption: '7.5 л/100км', color: 'Белый', owners: 1, engine: '2.5 л', drive: 'Передний', condition: 'Отличное' },
  { id: 102, brand: 'Toyota', model: 'Camry', version: '2.5 AT Premium', year: 2020, mileage: 62000, price: 2190000, oldPrice: 2350000, creditMonthly: 15600, body: 'Седан', transmission: 'Автомат', power: '181 л.с.', consumption: '7.5 л/100км', color: 'Серебристый', owners: 1, engine: '2.5 л', drive: 'Передний', condition: 'Хорошее' },
  { id: 103, brand: 'Toyota', model: 'Camry', version: '2.0 AT Classic', year: 2019, mileage: 88000, price: 1890000, oldPrice: 2050000, creditMonthly: 13500, body: 'Седан', transmission: 'Автомат', power: '150 л.с.', consumption: '7.2 л/100км', color: 'Чёрный', owners: 2, engine: '2.0 л', drive: 'Передний', condition: 'Хорошее' },
  { id: 104, brand: 'Toyota', model: 'Camry', version: '2.5 AT Style', year: 2022, mileage: 28000, price: 2790000, oldPrice: 2950000, creditMonthly: 19900, body: 'Седан', transmission: 'Автомат', power: '181 л.с.', consumption: '7.5 л/100км', color: 'Синий', owners: 1, engine: '2.5 л', drive: 'Передний', condition: 'Отличное' },
  { id: 105, brand: 'Kia', model: 'Sportage', version: '2.0 AT Comfort', year: 2021, mileage: 51000, price: 2050000, oldPrice: 2200000, creditMonthly: 14600, body: 'Кроссовер', transmission: 'Автомат', power: '150 л.с.', consumption: '8.3 л/100км', color: 'Белый', owners: 1, engine: '2.0 л', drive: 'Полный', condition: 'Отличное' },
  { id: 106, brand: 'Hyundai', model: 'Tucson', version: '2.0 AT Premium', year: 2020, mileage: 73000, price: 1950000, oldPrice: 2100000, creditMonthly: 13900, body: 'Кроссовер', transmission: 'Автомат', power: '150 л.с.', consumption: '8.7 л/100км', color: 'Серый', owners: 2, engine: '2.0 л', drive: 'Передний', condition: 'Хорошее' },
];

export default function UsedCarDetailPage() {
  const { id } = useParams();
  const { setModal, setModalData, addToast, assets } = useApp();

  const car = USED_CARS.find((c) => c.id === parseInt(id));
  const [activeImg, setActiveImg] = useState(0);
  const [tradeForm, setTradeForm] = useState({ brand: '', model: '', year: '', mileage: '', phone: '' });

  if (!car) return (
    <div className="min-h-screen flex flex-col font-sans antialiased">
      <Header />
      <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="text-2xl font-black text-dark">Автомобиль не найден</h1>
        <Link to="/used-cars" className="bg-primary text-white font-bold uppercase tracking-wider py-3 px-8 rounded-lg hover:bg-primary-hover cursor-pointer transition-colors">
          Вернуться к б/у авто
        </Link>
      </div>
      <Footer /><Modals />
    </div>
  );

  const images = [car && assets.usedCarImg, assets.usedCarImg, assets.usedCarImg, assets.usedCarImg, assets.usedCarImg, assets.usedCarImg];
  const related = USED_CARS.filter((c) => c.id !== car.id).slice(0, 3);

  const openModal = (type) => {
    setModalData({ carId: car.id, carName: `${car.brand} ${car.model} ${car.year} ${car.version}`, price: car.price, creditMonthly: car.creditMonthly, image: assets.usedCarImg });
    setModal(type);
  };

  const submitTrade = (e) => {
    e.preventDefault();
    if (!tradeForm.phone) { addToast('Укажите телефон', 'error'); return; }
    addToast('Заявка на Trade-in принята! Перезвоним в течение 5 минут.', 'success');
    setTradeForm({ brand: '', model: '', year: '', mileage: '', phone: '' });
  };

  const specs = [
    ['Год выпуска', `${car.year} г.`],
    ['Пробег', `${fmt(car.mileage)} км`],
    ['Тип кузова', car.body],
    ['Цвет', car.color],
    ['Коробка передач', car.transmission],
    ['Тип привода', car.drive],
    ['Объём двигателя', car.engine],
    ['Мощность', car.power],
    ['Расход топлива', car.consumption],
    ['Владельцев по ПТС', car.owners],
    ['Состояние', car.condition],
    ['Топливо', 'Бензин'],
  ];

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-dark">
      <Header />
      <main>

        {/* ── HERO ── */}
        <section className="w-full bg-white">
          <div className="max-w-7xl mx-auto px-4 py-5 sm:py-8">
            {/* Breadcrumb */}
            <nav className="flex flex-wrap items-center gap-1.5 text-xs text-gray-text font-semibold mb-5">
              <Link to="/" className="hover:text-primary">Главная</Link><span className="text-gray-muted">›</span>
              <Link to="/used-cars" className="hover:text-primary">Авто с пробегом</Link><span className="text-gray-muted">›</span>
              <span className="text-dark">{car.brand} {car.model} {car.year}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">

              {/* Left: gallery */}
              <div className="lg:col-span-7 flex flex-col gap-3">
                {/* Main image */}
                <div className="relative rounded-2xl overflow-hidden bg-[#F4F4F4] h-64 sm:h-80 lg:h-[420px] flex items-center justify-center">
                  <img src={images[activeImg]} alt={`${car.brand} ${car.model}`}
                    className="max-h-full max-w-full object-contain drop-shadow-xl p-4"/>
                  {/* Nav arrows */}
                  <button onClick={() => setActiveImg(p => (p - 1 + images.length) % images.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white cursor-pointer transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
                  </button>
                  <button onClick={() => setActiveImg(p => (p + 1) % images.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 rounded-full flex items-center justify-center shadow-md hover:bg-white cursor-pointer transition-all">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
                  </button>
                  <span className="absolute top-3 right-3 bg-dark/70 text-white text-[10px] font-bold py-1 px-2.5 rounded-md">
                    {activeImg + 1} / {images.length}
                  </span>
                </div>
                {/* Thumbnails */}
                <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
                  {images.map((img, i) => (
                    <button key={i} onClick={() => setActiveImg(i)}
                      className={`shrink-0 w-16 h-12 sm:w-20 sm:h-14 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-center p-1.5 bg-[#F4F4F4] ${activeImg === i ? 'border-primary' : 'border-neutral-200 hover:border-neutral-300'}`}>
                      <img src={img} alt="" className="max-h-full max-w-full object-contain"/>
                    </button>
                  ))}
                </div>
              </div>

              {/* Right: info */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                {/* Title */}
                <div>
                  <h1 className="text-2xl sm:text-3xl font-black text-dark leading-tight">
                    {car.brand} {car.model} {car.year}
                  </h1>
                  <p className="text-sm text-gray-text font-semibold mt-1">{car.version}</p>
                  {/* Badges */}
                  <div className="flex flex-wrap gap-2 mt-3">
                    <span className="bg-[#EFF0F0] text-dark text-[10px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg">{fmt(car.mileage)} км</span>
                    <span className="bg-[#EFF0F0] text-dark text-[10px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg">{car.year} г.</span>
                    <span className="bg-[#EFF0F0] text-dark text-[10px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg">{car.owners} владелец</span>
                    <span className="bg-green-100 text-green-700 text-[10px] font-black uppercase tracking-wider px-2.5 py-1.5 rounded-lg">ПТС оригинал</span>
                  </div>
                </div>

                {/* Price block */}
                <div className="bg-[#F4F4F4] rounded-2xl p-4 sm:p-5 flex flex-col gap-3 border border-neutral-200">
                  <div className="flex items-end justify-between flex-wrap gap-2">
                    <div>
                      <span className="text-xs text-gray-text line-through block">{fmt(car.oldPrice)} ₽</span>
                      <span className="text-3xl font-black text-dark leading-none mt-0.5">{fmt(car.price)} ₽</span>
                    </div>
                  </div>
                  <button onClick={() => openModal('credit')}
                    className="w-full bg-primary text-white text-sm font-black uppercase tracking-wider py-4 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                    Купить в кредит
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => openModal('callback')}
                      className="bg-white hover:bg-neutral-100 text-dark text-xs font-black uppercase tracking-wider py-3 rounded-xl cursor-pointer border border-neutral-200 transition-colors">
                      Позвонить
                    </button>
                    <button onClick={() => openModal('booking')}
                      className="bg-white hover:bg-neutral-100 text-dark text-xs font-black uppercase tracking-wider py-3 rounded-xl cursor-pointer border border-neutral-200 transition-colors">
                      Тест-драйв
                    </button>
                  </div>
                </div>

                {/* Quick specs */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', label: 'Пробег', value: `${fmt(car.mileage)} км` },
                    { icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z', label: 'Год выпуска', value: `${car.year} г.` },
                    { icon: 'M13 10V3L4 14h7v7l9-11h-7z', label: 'Мощность', value: car.power },
                    { icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z', label: 'Коробка', value: car.transmission },
                  ].map(({ icon, label, value }) => (
                    <div key={label} className="bg-white border border-neutral-200 rounded-xl p-3 flex items-center gap-2.5">
                      <div className="w-7 h-7 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon}/>
                        </svg>
                      </div>
                      <div>
                        <div className="text-[9px] text-gray-text font-semibold">{label}</div>
                        <div className="text-xs font-black text-dark">{value}</div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Credit row */}
                <div className="bg-white border border-neutral-200 rounded-xl px-4 py-3 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-gray-text font-semibold">В кредит от</div>
                    <div className="text-base font-black text-primary">{fmt(car.creditMonthly)} ₽/мес.</div>
                  </div>
                  <span className="text-[10px] text-gray-text font-semibold">Ставка 1.9% · 60 мес.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── ПРЕИМУЩЕСТВА ── */}
        <section className="w-full bg-[#F4F4F4] py-5 sm:py-7 border-y border-neutral-200">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              {[
                { icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z', title: 'Гарантия чистоты', desc: 'Проверка по базам ГИБДД' },
                { icon: 'M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4', title: 'Техосмотр', desc: '150 точек проверки' },
                { icon: 'M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z', title: 'Кредит 1.9%', desc: 'Одобрение за 30 мин' },
                { icon: 'M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4', title: 'Trade-in', desc: 'Оценка за 15 минут' },
              ].map(({ icon, title, desc }) => (
                <div key={title} className="bg-white rounded-xl p-4 flex items-start gap-3 border border-neutral-100">
                  <div className="w-9 h-9 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <svg className="w-4.5 h-4.5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={icon}/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-black text-dark">{title}</p>
                    <p className="text-[10px] text-gray-text font-semibold mt-0.5">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── ОПИСАНИЕ ── */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-4">
            Описание {car.brand} {car.model} {car.year} {car.version}
          </h2>
          <p className="text-sm text-gray-text font-medium leading-relaxed mb-3">
            Представленный автомобиль {car.brand} {car.model} {car.year} года выпуска находится в {car.condition.toLowerCase()} состоянии. Пробег составляет {fmt(car.mileage)} км, что соответствует возрасту автомобиля. Количество владельцев по ПТС — {car.owners}.
          </p>
          <p className="text-sm text-gray-text font-medium leading-relaxed">
            Автомобиль прошёл полную техническую диагностику по 150 точкам проверки в нашем сервисном центре. Юридическая чистота подтверждена — нет залогов, арестов и ограничений. Все документы в порядке, готов к оформлению.
          </p>
        </section>

        {/* ── КОМПЛЕКТАЦИЯ ── */}
        <section className="w-full bg-[#F4F4F4] py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-xl sm:text-2xl font-black text-dark mb-6">
              Комплектация {car.brand} {car.model} {car.year} {car.version}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {specs.map(([label, value]) => (
                <div key={label} className="bg-white rounded-xl px-5 py-4 flex items-center justify-between border border-neutral-100">
                  <span className="text-sm text-gray-text font-semibold">{label}</span>
                  <span className="text-sm font-black text-dark">{value}</span>
                </div>
              ))}
            </div>
            <button onClick={() => openModal('callback')}
              className="mt-6 bg-primary text-white text-sm font-black uppercase tracking-wider py-4 px-10 rounded-xl hover:bg-primary-hover hover-glow cursor-pointer transition-all">
              Задать вопрос
            </button>
          </div>
        </section>

        {/* ── TRADE-IN BANNER ── */}
        <section className="w-full bg-[#262626] relative overflow-hidden py-8 sm:py-12">
          <div className="absolute right-0 bottom-0 w-80 h-80 rounded-full bg-primary/20 blur-3xl pointer-events-none"/>
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
            <div className="flex flex-col gap-4">
              <div>
                <span className="text-xs font-black text-primary uppercase tracking-widest">Обмен с выгодой</span>
                <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-white leading-tight mt-1">
                  Выгодный Trade-in
                </h2>
                <p className="text-sm text-neutral-300 font-medium mt-2">
                  Продайте свой автомобиль за 15 минут. Оцениваем выше рынка!
                </p>
              </div>
              <form onSubmit={submitTrade} className="flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-2.5">
                  {[
                    { key: 'brand', placeholder: 'Марка' },
                    { key: 'model', placeholder: 'Модель' },
                    { key: 'year',  placeholder: 'Год выпуска' },
                    { key: 'mileage', placeholder: 'Пробег, км' },
                  ].map(({ key, placeholder }) => (
                    <input key={key} placeholder={placeholder} value={tradeForm[key]}
                      onChange={e => setTradeForm(p => ({ ...p, [key]: e.target.value }))}
                      className="bg-white/10 border border-white/20 text-white placeholder-neutral-400 text-xs font-semibold p-3 rounded-lg focus:outline-none focus:border-primary"/>
                  ))}
                </div>
                <div className="flex gap-2.5">
                  <input type="tel" placeholder="Ваш телефон" value={tradeForm.phone}
                    onChange={e => setTradeForm(p => ({ ...p, phone: e.target.value }))}
                    className="flex-1 bg-white/10 border border-white/20 text-white placeholder-neutral-400 text-xs font-semibold p-3 rounded-lg focus:outline-none focus:border-primary" required/>
                  <button type="submit"
                    className="bg-primary text-white text-xs font-black uppercase tracking-wider py-3 px-6 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all whitespace-nowrap">
                    Оценить авто
                  </button>
                </div>
                <p className="text-[10px] text-neutral-500">Нажимая кнопку, вы соглашаетесь на обработку персональных данных</p>
              </form>
            </div>
            <div className="flex items-center justify-center">
              <img src={assets.promoCarImage} alt="Trade-in"
                className="max-w-full max-h-56 sm:max-h-72 object-contain drop-shadow-2xl animate-float"/>
            </div>
          </div>
        </section>

        {/* ── ПОХОЖИЕ Б/У АВТО ── */}
        <section className="max-w-7xl mx-auto px-4 py-8 sm:py-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-black text-dark">Автомобили с пробегом за те же деньги</h2>
            <Link to="/used-cars" className="hidden sm:flex text-xs font-bold text-primary hover:underline">
              Смотреть все →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {related.map((rc) => (
              <Link key={rc.id} to={`/used-car/${rc.id}`}
                className="bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-lg transition-all group hover:-translate-y-1 flex flex-col">
                <div className="bg-[#F4F4F4] h-40 flex items-center justify-center p-4 overflow-hidden relative">
                  <img src={assets.usedCarImg} alt={`${rc.brand} ${rc.model}`}
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500 drop-shadow-md"/>
                  <span className="absolute top-2 left-2 bg-dark text-white text-[9px] font-black uppercase py-0.5 px-2 rounded-md">{rc.year} г.</span>
                  <span className="absolute top-2 right-2 bg-white/90 text-dark text-[9px] font-black py-0.5 px-2 rounded-md">{fmt(rc.mileage)} км</span>
                </div>
                <div className="p-4 flex-1 flex flex-col gap-1.5">
                  <h3 className="text-sm font-black text-dark group-hover:text-primary transition-colors">{rc.brand} {rc.model} {rc.year}</h3>
                  <p className="text-xs text-gray-text font-semibold">{rc.version}</p>
                  <div className="grid grid-cols-2 gap-1.5 mt-1 text-[10px] font-bold text-dark">
                    {[rc.transmission, rc.power, rc.body, `${rc.owners} влад.`].map((v, i) => (
                      <div key={i} className="bg-neutral-100 rounded-md px-2 py-1.5 text-center">{v}</div>
                    ))}
                  </div>
                  <div className="mt-auto pt-3 border-t border-neutral-100 flex items-baseline justify-between">
                    <span className="text-base font-black text-dark">от {fmt(rc.price)} ₽</span>
                    <span className="text-[10px] font-black text-primary">{fmt(rc.creditMonthly)} ₽/мес.</span>
                  </div>
                  <div className="grid grid-cols-3 gap-1 mt-2 text-[10px] font-bold uppercase tracking-wider">
                    <button onClick={e => { e.preventDefault(); setModalData({ carId: rc.id, carName: `${rc.brand} ${rc.model}`, price: rc.price, creditMonthly: rc.creditMonthly, image: assets.usedCarImg }); setModal('booking'); }}
                      className="bg-neutral-100 hover:bg-neutral-200 text-dark py-2.5 rounded-lg cursor-pointer border border-neutral-200 transition-colors">Резерв</button>
                    <button onClick={e => { e.preventDefault(); setModalData({ carId: rc.id, carName: `${rc.brand} ${rc.model}`, price: rc.price, creditMonthly: rc.creditMonthly, image: assets.usedCarImg }); setModal('callback'); }}
                      className="bg-dark hover:bg-neutral-800 text-white py-2.5 rounded-lg cursor-pointer transition-colors">Детали</button>
                    <button onClick={e => { e.preventDefault(); setModalData({ carId: rc.id, carName: `${rc.brand} ${rc.model}`, price: rc.price, creditMonthly: rc.creditMonthly, image: assets.usedCarImg }); setModal('credit'); }}
                      className="bg-primary hover:bg-primary-hover text-white py-2.5 rounded-lg cursor-pointer hover-glow transition-colors">Купить</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="flex justify-center mt-7">
            <Link to="/used-cars"
              className="bg-primary text-white text-sm font-bold uppercase tracking-wider py-4 px-12 sm:px-16 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
              Показать ещё
            </Link>
          </div>
        </section>

      </main>
      <Footer />
      <Modals />
    </div>
  );
}
