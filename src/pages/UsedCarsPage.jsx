import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';import Header from '../components/Header';
import Footer from '../components/Footer';
import Modals from '../components/Modals';

const fmt = (n) => n.toLocaleString('ru-RU');

const ALL_BRANDS = [
  'Kia','Hyundai','Skoda','Volkswagen','Toyota','BMW','Mercedes','Audi',
  'Opel','Nissan','Mazda','Mitsubishi','Lada','Renault','Ford','Chevrolet',
  'Chery','Haval','Honda','Suzuki','Peugeot','Citroen','Datsun','UAZ',
];

const USED_CARS = [
  { id: 101, brand: 'Toyota', model: 'Camry', version: '2.5 AT Comfort', year: 2021, mileage: 45000, price: 2490000, oldPrice: 2650000, creditMonthly: 17800, body: 'Седан', transmission: 'Автомат', power: '181 л.с.', consumption: '7.5 л/100км', color: 'Белый', owners: 1 },
  { id: 102, brand: 'Toyota', model: 'Camry', version: '2.5 AT Premium', year: 2020, mileage: 62000, price: 2190000, oldPrice: 2350000, creditMonthly: 15600, body: 'Седан', transmission: 'Автомат', power: '181 л.с.', consumption: '7.5 л/100км', color: 'Серебристый', owners: 1 },
  { id: 103, brand: 'Toyota', model: 'Camry', version: '2.0 AT Classic', year: 2019, mileage: 88000, price: 1890000, oldPrice: 2050000, creditMonthly: 13500, body: 'Седан', transmission: 'Автомат', power: '150 л.с.', consumption: '7.2 л/100км', color: 'Чёрный', owners: 2 },
  { id: 104, brand: 'Toyota', model: 'Camry', version: '2.5 AT Style', year: 2022, mileage: 28000, price: 2790000, oldPrice: 2950000, creditMonthly: 19900, body: 'Седан', transmission: 'Автомат', power: '181 л.с.', consumption: '7.5 л/100км', color: 'Синий', owners: 1 },
  { id: 105, brand: 'Kia', model: 'Sportage', version: '2.0 AT Comfort', year: 2021, mileage: 51000, price: 2050000, oldPrice: 2200000, creditMonthly: 14600, body: 'Кроссовер', transmission: 'Автомат', power: '150 л.с.', consumption: '8.3 л/100км', color: 'Белый', owners: 1 },
  { id: 106, brand: 'Hyundai', model: 'Tucson', version: '2.0 AT Premium', year: 2020, mileage: 73000, price: 1950000, oldPrice: 2100000, creditMonthly: 13900, body: 'Кроссовер', transmission: 'Автомат', power: '150 л.с.', consumption: '8.7 л/100км', color: 'Серый', owners: 2 },
];

const ITEMS_PER_PAGE = 6;

export default function UsedCarsPage() {
  const { setModal, setModalData, assets } = useApp();

  const [activeBrand, setActiveBrand]       = useState('Все');
  const [priceMax, setPriceMax]             = useState(3000000);
  const [bodyFilter, setBodyFilter]         = useState('Любой');
  const [transFilter, setTransFilter]       = useState('Любая');
  const [yearMin, setYearMin]               = useState(2015);
  const [mileageMax, setMileageMax]         = useState(200000);
  const [sortBy, setSortBy]                 = useState('default');
  const [visibleCount, setVisibleCount]     = useState(ITEMS_PER_PAGE);
  const [filterOpen, setFilterOpen]         = useState(false);

  const filtered = USED_CARS.filter((c) => {
    const mb = activeBrand === 'Все' || c.brand.toLowerCase() === activeBrand.toLowerCase();
    const mp = c.price <= priceMax;
    const mbo = bodyFilter === 'Любой' || c.body === bodyFilter;
    const mt = transFilter === 'Любая' || c.transmission === transFilter;
    const my = c.year >= yearMin;
    const mm = c.mileage <= mileageMax;
    return mb && mp && mbo && mt && my && mm;
  });

  const sorted = [...filtered].sort((a, b) =>
    sortBy === 'price_asc' ? a.price - b.price :
    sortBy === 'price_desc' ? b.price - a.price :
    sortBy === 'year_desc' ? b.year - a.year :
    sortBy === 'mileage_asc' ? a.mileage - b.mileage : 0
  );

  const visible = sorted.slice(0, visibleCount);

  const openModal = (type, car) => {
    setModalData({ carId: car.id, carName: `${car.brand} ${car.model} ${car.version}`, price: car.price, creditMonthly: car.creditMonthly, image: assets.usedCarImg });
    setModal(type);
  };

  const hasFilters = activeBrand !== 'Все' || priceMax < 3000000 || bodyFilter !== 'Любой' || transFilter !== 'Любая' || yearMin > 2015 || mileageMax < 200000;

  const reset = () => { setActiveBrand('Все'); setPriceMax(3000000); setBodyFilter('Любой'); setTransFilter('Любая'); setYearMin(2015); setMileageMax(200000); };

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-dark">
      <Header />

      {/* Mobile filter backdrop */}
      {filterOpen && <div className="fixed inset-0 z-40 bg-dark/60 backdrop-blur-sm lg:hidden" onClick={() => setFilterOpen(false)}/>}

      {/* Mobile filter drawer */}
      <div className={`fixed inset-y-0 left-0 z-50 w-[85vw] max-w-sm bg-white shadow-2xl lg:hidden transition-transform duration-300 overflow-y-auto ${filterOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-neutral-100 sticky top-0 bg-white z-10">
          <h2 className="text-base font-black text-dark">Фильтры</h2>
          <button onClick={() => setFilterOpen(false)} className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-primary hover:text-white flex items-center justify-center cursor-pointer transition-colors">
            <span className="text-lg font-black leading-none">×</span>
          </button>
        </div>
        <div className="p-5">
          <FilterContent activeBrand={activeBrand} setActiveBrand={setActiveBrand} priceMax={priceMax} setPriceMax={setPriceMax}
            bodyFilter={bodyFilter} setBodyFilter={setBodyFilter} transFilter={transFilter} setTransFilter={setTransFilter}
            yearMin={yearMin} setYearMin={setYearMin} mileageMax={mileageMax} setMileageMax={setMileageMax}
            count={filtered.length} reset={reset} onClose={() => setFilterOpen(false)}/>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 py-6 sm:py-8 lg:py-10">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-xs text-gray-text font-semibold mb-5">
          <Link to="/" className="hover:text-primary">Главная</Link>
          <span className="text-gray-muted">›</span>
          <span className="text-dark">Авто с пробегом</span>
        </nav>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-dark mb-6 sm:mb-8">Авто с пробегом</h1>

        {/* Desktop filters */}
        <div className="hidden lg:block bg-[#EFF0F0] rounded-2xl p-6 mb-8">
          <FilterContent activeBrand={activeBrand} setActiveBrand={setActiveBrand} priceMax={priceMax} setPriceMax={setPriceMax}
            bodyFilter={bodyFilter} setBodyFilter={setBodyFilter} transFilter={transFilter} setTransFilter={setTransFilter}
            yearMin={yearMin} setYearMin={setYearMin} mileageMax={mileageMax} setMileageMax={setMileageMax}
            count={filtered.length} reset={reset} onClose={() => {}}/>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <button onClick={() => setFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-dark text-white text-xs font-bold uppercase tracking-wider py-2.5 px-4 rounded-lg cursor-pointer hover:bg-neutral-800 transition-colors relative">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z"/>
              </svg>
              Фильтры
              {hasFilters && <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-primary rounded-full text-[9px] font-black flex items-center justify-center">!</span>}
            </button>
            <p className="text-sm font-bold text-dark"><span className="text-primary font-black">{filtered.length}</span> авто</p>
          </div>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}
            className="text-xs font-bold text-dark bg-neutral-100 border border-neutral-200 py-2.5 px-3 rounded-lg cursor-pointer">
            <option value="default">По умолчанию</option>
            <option value="price_asc">Дешевле</option>
            <option value="price_desc">Дороже</option>
            <option value="year_desc">Новее</option>
            <option value="mileage_asc">Меньше пробег</option>
          </select>
        </div>

        {/* Active filter chips */}
        {hasFilters && (
          <div className="flex flex-wrap gap-2 mb-5">
            {activeBrand !== 'Все' && <Chip label={activeBrand} onRemove={() => setActiveBrand('Все')}/>}
            {bodyFilter !== 'Любой' && <Chip label={bodyFilter} onRemove={() => setBodyFilter('Любой')}/>}
            {transFilter !== 'Любая' && <Chip label={transFilter} onRemove={() => setTransFilter('Любая')}/>}
            {yearMin > 2015 && <Chip label={`от ${yearMin} г.`} onRemove={() => setYearMin(2015)}/>}
            {mileageMax < 200000 && <Chip label={`до ${fmt(mileageMax)} км`} onRemove={() => setMileageMax(200000)}/>}
          </div>
        )}

        {/* Grid */}
        {visible.length === 0 ? (
          <div className="bg-neutral-50 rounded-2xl p-12 text-center flex flex-col items-center gap-4">
            <p className="text-base font-black text-dark">Автомобили не найдены</p>
            <button onClick={reset} className="bg-primary text-white text-xs font-bold uppercase tracking-wider py-3 px-6 rounded-lg hover:bg-primary-hover cursor-pointer transition-colors">
              Сбросить фильтры
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5 lg:gap-6">
              {visible.map((car) => (
                <UsedCarCard key={car.id} car={car} onModal={(type) => openModal(type, car)} assets={assets}/>
              ))}
            </div>
            {visibleCount < sorted.length && (
              <div className="flex justify-center mt-8">
                <button onClick={() => setVisibleCount(v => v + ITEMS_PER_PAGE)}
                  className="bg-primary text-white text-sm font-bold uppercase tracking-wider py-4 px-12 sm:px-16 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
                  Показать ещё ({sorted.length - visibleCount})
                </button>
              </div>
            )}
          </>
        )}

        {/* Blog */}
        <section className="mt-12 sm:mt-16 pt-8 border-t border-neutral-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-black text-dark">Блог</h2>
            <div className="flex gap-2">
              <button className="w-9 h-9 border border-neutral-200 rounded-lg flex items-center justify-center text-dark hover:bg-neutral-100 cursor-pointer transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/></svg>
              </button>
              <button className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center text-white hover:bg-primary-hover cursor-pointer transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/></svg>
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { img: assets.blogSkodaImg, cat: 'Советы', title: 'Как правильно выбирать автомобиль с пробегом — полный гид' },
              { img: assets.blogKiaImg, cat: 'Проверка', title: 'Как проверить историю автомобиля перед покупкой' },
              { img: assets.blogHyundaiImg, cat: 'Trade-in', title: 'Trade-in б/у авто: как получить максимум за свой автомобиль' },
              { img: assets.blogVolkswagenImg, cat: 'Кредит', title: 'Покупка авто с пробегом в кредит: все условия 2026' },
            ].map((post) => (
              <div key={post.title} className="bg-white rounded-2xl overflow-hidden border border-neutral-200 shadow-sm hover:shadow-lg cursor-pointer group transition-all hover:-translate-y-1 flex flex-col">
                <div className="h-36 overflow-hidden relative bg-neutral-100">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  <span className="absolute top-2 left-2 bg-dark/70 text-white text-[9px] font-black uppercase tracking-wider py-1 px-2 rounded-md">{post.cat}</span>
                </div>
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                  <h3 className="text-xs sm:text-sm font-black text-dark leading-snug line-clamp-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <span className="text-[10px] text-primary font-bold mt-2">Читать →</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEO */}
        <section className="mt-10 sm:mt-14 pt-8 border-t border-neutral-100">
          <h2 className="text-xl sm:text-2xl font-black text-dark mb-4">Заголовок</h2>
          <p className="text-sm text-gray-text font-medium leading-relaxed mb-5">
            Автосалон ABC AUTO предлагает широкий выбор автомобилей с пробегом по выгодным ценам. Все автомобили прошли многоступенчатую техническую и юридическую проверку. Гарантия юридической чистоты на каждый автомобиль. Покупайте б/у авто с уверенностью — мы проверяем историю каждой машины по базам ГИБДД, ФССП и страховых компаний.
          </p>
          <h3 className="text-base sm:text-lg font-black text-dark mb-3">Подзаголовок</h3>
          <p className="text-sm text-gray-text font-medium leading-relaxed mb-5">
            Покупка автомобиля с пробегом в кредит стала ещё выгоднее. Мы работаем с ведущими банками-партнёрами и предлагаем ставку от 1.9% годовых. Одобрение заявки занимает всего 30 минут, первоначальный взнос — от 0%. Оставьте заявку онлайн и наш менеджер перезвонит в течение 5 минут.
          </p>
          <h3 className="text-base sm:text-lg font-black text-dark mb-3">Подзаголовок</h3>
          <p className="text-sm text-gray-text font-medium leading-relaxed">
            Программа Trade-in позволяет обменять ваш старый автомобиль на проверенное б/у авто с доплатой или без неё. Оценка вашего автомобиля — бесплатно за 15 минут. Стоимость засчитывается в счёт покупки. Приезжайте в наш автосалон или оставьте онлайн-заявку прямо сейчас.
          </p>
        </section>

      </main>
      <Footer />
      <Modals />
    </div>
  );
}

/* ── Chip ── */
function Chip({ label, onRemove }) {
  return (
    <span className="inline-flex items-center gap-1 bg-primary/10 text-primary text-xs font-bold py-1.5 px-3 rounded-full">
      {label}
      <button onClick={onRemove} className="ml-0.5 font-black hover:text-primary-hover cursor-pointer">×</button>
    </span>
  );
}

/* ── UsedCarCard ── */
function UsedCarCard({ car, onModal, assets }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1">
      {/* Image */}
      <Link to={`/used-car/${car.id}`} className="w-full h-44 bg-neutral-100 flex items-center justify-center p-4 relative overflow-hidden">
        <img src={assets.usedCarImg} alt={`${car.brand} ${car.model}`}
          className="max-w-[85%] max-h-[85%] object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-500"/>
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          <span className="bg-dark text-white text-[9px] font-black uppercase py-0.5 px-2 rounded-md">{car.year} г.</span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-white/90 text-dark text-[9px] font-black py-0.5 px-2 rounded-md shadow-sm">{fmt(car.mileage)} км</span>
        </div>
      </Link>

      {/* Info */}
      <div className="p-4 flex-1 flex flex-col">
        <Link to={`/used-car/${car.id}`} className="hover:text-primary transition-colors">
          <h3 className="text-base font-black text-dark">{car.brand} {car.model}</h3>
        </Link>
        <p className="text-xs text-gray-text font-bold mt-0.5">{car.version}</p>

        {/* Specs grid */}
        <div className="grid grid-cols-2 gap-2 mt-3">
          {[
            { label: 'Год выпуска', value: `${car.year} г.` },
            { label: 'Пробег', value: `${fmt(car.mileage)} км` },
            { label: 'Коробка', value: car.transmission },
            { label: 'Мощность', value: car.power },
            { label: 'Кузов', value: car.body },
            { label: 'Владельцев', value: car.owners },
          ].map(({ label, value }) => (
            <div key={label} className="bg-neutral-50 rounded-lg px-2.5 py-2 border border-neutral-100">
              <div className="text-[9px] text-gray-text font-semibold uppercase tracking-wider">{label}</div>
              <div className="text-xs font-black text-dark mt-0.5">{value}</div>
            </div>
          ))}
        </div>

        {/* Prices */}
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

        {/* Buttons */}
        <div className="mt-4 grid grid-cols-3 gap-1.5 text-[10px] font-bold uppercase tracking-wider">
          <button onClick={() => onModal('booking')} className="bg-neutral-100 hover:bg-neutral-200 text-dark py-3 rounded-lg cursor-pointer border border-neutral-200 transition-colors">Резерв</button>
          <button onClick={() => onModal('callback')} className="bg-dark hover:bg-neutral-800 text-white py-3 rounded-lg cursor-pointer transition-colors">Детали</button>
          <button onClick={() => onModal('credit')} className="bg-primary hover:bg-primary-hover text-white py-3 rounded-lg cursor-pointer hover-glow transition-colors">Купить</button>
        </div>
      </div>
    </div>
  );
}

/* ── FilterContent ── */
function FilterContent({ activeBrand, setActiveBrand, priceMax, setPriceMax, bodyFilter, setBodyFilter, transFilter, setTransFilter, yearMin, setYearMin, mileageMax, setMileageMax, count, reset, onClose }) {
  const fmtP = (n) => n >= 1000000 ? `${(n/1000000).toFixed(1).replace('.0','')} млн` : `${(n/1000).toFixed(0)} тыс`;
  return (
    <div className="flex flex-col gap-5">
      {/* Brands */}
      <div>
        <p className="text-xs font-black text-dark uppercase tracking-wider mb-3">Марка</p>
        <div className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-8 gap-1.5">
          {ALL_BRANDS.map((b) => (
            <button key={b} onClick={() => setActiveBrand(activeBrand === b ? 'Все' : b)}
              className={`text-[11px] font-bold py-2 px-1 rounded-lg cursor-pointer transition-all border text-center leading-none ${activeBrand === b ? 'bg-primary text-white border-primary' : 'bg-white text-dark border-neutral-200 hover:border-primary hover:text-primary'}`}>
              {b}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Price */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-bold text-dark">
            <span>Цена</span>
            <span className="text-primary font-black">до {fmtP(priceMax)} ₽</span>
          </div>
          <input type="range" min="500000" max="5000000" step="50000" value={priceMax} onChange={e => setPriceMax(parseInt(e.target.value))}
            className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary"/>
          <div className="flex justify-between text-[10px] text-gray-muted font-bold">
            {['500т','1м','2м','3м','5м'].map(t => <span key={t}>{t}</span>)}
          </div>
        </div>

        {/* Year */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-bold text-dark">
            <span>Год от</span>
            <span className="text-primary font-black">{yearMin} г.</span>
          </div>
          <input type="range" min="2010" max="2025" step="1" value={yearMin} onChange={e => setYearMin(parseInt(e.target.value))}
            className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary"/>
          <div className="flex justify-between text-[10px] text-gray-muted font-bold">
            {['2010','2015','2018','2020','2025'].map(t => <span key={t}>{t}</span>)}
          </div>
        </div>

        {/* Mileage */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-between text-xs font-bold text-dark">
            <span>Пробег до</span>
            <span className="text-primary font-black">{fmt(mileageMax)} км</span>
          </div>
          <input type="range" min="5000" max="200000" step="5000" value={mileageMax} onChange={e => setMileageMax(parseInt(e.target.value))}
            className="w-full h-2 bg-neutral-200 rounded-lg appearance-none cursor-pointer accent-primary"/>
          <div className="flex justify-between text-[10px] text-gray-muted font-bold">
            {['5т','50т','100т','150т','200т'].map(t => <span key={t}>{t}</span>)}
          </div>
        </div>

        {/* Dropdowns */}
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-black text-dark uppercase tracking-wider">Кузов</label>
            <select value={bodyFilter} onChange={e => setBodyFilter(e.target.value)}
              className="w-full bg-white text-xs font-semibold text-dark p-2.5 rounded-lg border border-neutral-200 cursor-pointer">
              {['Любой','Седан','Кроссовер','Внедорожник','Хэтчбек','Лифтбек'].map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-[10px] font-black text-dark uppercase tracking-wider">Коробка</label>
            <select value={transFilter} onChange={e => setTransFilter(e.target.value)}
              className="w-full bg-white text-xs font-semibold text-dark p-2.5 rounded-lg border border-neutral-200 cursor-pointer">
              {['Любая','Механика','Автомат','Робот'].map(v => <option key={v} value={v}>{v}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button onClick={reset} className="text-xs font-bold text-primary border border-primary py-3 px-5 rounded-lg hover:bg-primary hover:text-white transition-all cursor-pointer">
          Сбросить
        </button>
        <button onClick={onClose}
          className="flex-1 bg-primary text-white text-sm font-bold uppercase tracking-wider py-3 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all">
          Показать {count} авто
        </button>
      </div>
    </div>
  );
}
