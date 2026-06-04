import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const Header = () => {
  const { favorites, comparison, activeCity, setModal, contacts, assets } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white sticky top-0 z-40 shadow-sm">

      {/* ── ROW 1: top info bar ── */}
      <div className="hidden sm:block w-full bg-neutral-100 border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-xs text-gray-text font-medium">
          <div className="flex items-center gap-5">
            <button onClick={() => setModal('city')} className="flex items-center gap-1.5 hover:text-primary transition-colors cursor-pointer">
              <svg className="w-3.5 h-3.5 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              <span>{contacts.address}</span>
            </button>
          </div>
          <div className="hidden md:flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5 text-gray-muted shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span>Время работы: c 08:00 до 21:00</span>
          </div>
          <a href="https://wa.me/79005519431" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-green-600 transition-colors font-semibold">
            {/* WhatsApp icon */}
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span>Whatsapp</span>
          </a>
        </div>
      </div>ltkfq

      {/* ── ROW 2: logo + mid-links + phone + callback ── */}
      <div className="w-full border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 lg:gap-5">

          {/* Burger — mobile only */}
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 text-dark hover:text-primary transition-colors cursor-pointer shrink-0">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}/>
            </svg>
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center hover:opacity-90 transition-opacity shrink-0">
            <img src={assets.logoImage} alt="ABC Auto" className="h-9 sm:h-11 w-auto object-contain"/>
          </Link>

          {/* Badge "10 лет" — desktop */}
          <div className="hidden lg:flex items-center gap-2 bg-neutral-100 rounded-lg px-3 py-2 shrink-0 border border-neutral-200">
            <span className="bg-primary text-white text-[10px] font-black px-1.5 py-1 rounded uppercase leading-none">10 лет</span>
            <span className="text-[10px] font-extrabold text-dark leading-tight max-w-[90px]">Превосходим<br/>ваши ожидания</span>
          </div>

          {/* Middle nav links — desktop */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-3 mx-auto">
            <Link to="/catalog" className="text-xs font-bold text-primary hover:text-primary-hover transition-colors whitespace-nowrap px-2 py-1">Подбор авто</Link>
            <span className="text-neutral-300 text-xs">|</span>
            <Link to="/#about" className="text-xs font-semibold text-gray-text hover:text-dark transition-colors whitespace-nowrap px-2 py-1">О компании</Link>
            <Link to="/insurance" className="text-xs font-semibold text-gray-text hover:text-dark transition-colors whitespace-nowrap px-2 py-1">Техцентр</Link>
            <Link to="/#reviews" className="text-xs font-semibold text-gray-text hover:text-dark transition-colors whitespace-nowrap px-2 py-1">Отзывы</Link>
            <Link to="/#footer" className="text-xs font-semibold text-gray-text hover:text-dark transition-colors whitespace-nowrap px-2 py-1">Контакты</Link>
          </nav>

          {/* Phone + callback — desktop */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4 shrink-0 ml-auto md:ml-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                </svg>
              </div>
              <div className="flex flex-col leading-none">
                <a href={`tel:${contacts.phone1.replace(/[^0-9+]/g, '')}`}
                  className="text-base lg:text-lg font-black text-dark hover:text-primary transition-colors leading-none">
                  {contacts.phone1}
                </a>
                <a href={`tel:${contacts.phone2.replace(/[^0-9+]/g, '')}`}
                  className="text-xs text-gray-text hover:text-primary transition-colors mt-0.5 font-semibold">
                  {contacts.phone2}
                </a>
              </div>
            </div>

            <button onClick={() => setModal('callback')}
              className="bg-primary text-white text-xs font-black uppercase tracking-wider py-3 px-4 lg:px-6 rounded-lg hover:bg-primary-hover hover-glow transition-all cursor-pointer whitespace-nowrap">
              Обратный звонок
            </button>
          </div>

          {/* Mobile: phone call button */}
          <div className="flex md:hidden items-center gap-2 ml-auto">
            <a href={`tel:${contacts.phone1.replace(/[^0-9+]/g, '')}`}
              className="w-9 h-9 bg-primary text-white rounded-full flex items-center justify-center hover:bg-primary-hover transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
            </a>
          </div>

        </div>
      </div>

      {/* ── ROW 3: dark nav bar ── */}
      <nav className={`w-full bg-dark text-white ${mobileMenuOpen ? 'block' : 'hidden md:block'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">

            {/* Main nav links */}
            <div className="flex flex-col md:flex-row md:items-center">
              {[
                { label: 'Каталог авто',      href: '/catalog',         arrow: true },
                { label: 'Авто с пробегом',   href: '/used-cars',       arrow: true },
                { label: 'Кредит и рассрочка',href: '/#calculator',     arrow: true },
                { label: 'Спецпредложения',   href: '/#special-offers', arrow: true },
                { label: 'Такси в кредит',    href: '/taxi-credit'                  },
              ].map(({ label, href, arrow }) => (
                <Link key={label} to={href}
                  className="py-3.5 md:py-4 px-4 text-sm font-semibold hover:bg-neutral-800 border-b border-neutral-800 md:border-b-0 md:border-b-[3px] md:border-transparent hover:md:border-primary transition-all flex items-center justify-between md:justify-start gap-1.5 whitespace-nowrap">
                  <span>{label}</span>
                  {arrow && (
                    <svg className="w-3 h-3 text-gray-muted shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/>
                    </svg>
                  )}
                </Link>
              ))}
            </div>

            {/* Right icons: favorites + comparison + search */}
            <div className="hidden md:flex items-center gap-1 pl-4 border-l border-neutral-700">
              {/* Favorites */}
              <Link to="/catalog" className="relative p-2 text-white hover:text-primary transition-colors group">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-7.682-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                </svg>
                {favorites.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[9px] min-w-[16px] h-4 rounded-full flex items-center justify-center font-black px-0.5 border border-dark">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Comparison */}
              <Link to="/catalog" className="relative p-2 text-white hover:text-primary transition-colors group">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z"/>
                </svg>
                {comparison.length > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-primary text-white text-[9px] min-w-[16px] h-4 rounded-full flex items-center justify-center font-black px-0.5 border border-dark">
                    {comparison.length}
                  </span>
                )}
              </Link>

              {/* Search */}
              <button className="p-2 text-white hover:text-primary transition-colors cursor-pointer">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
                </svg>
              </button>
            </div>

            {/* Mobile extra links */}
            <div className="flex flex-col md:hidden border-t border-neutral-800">
              {[
                { label: 'О компании', href: '/#about' },
                { label: 'Техцентр',   href: '/insurance' },
                { label: 'Отзывы',     href: '/#reviews' },
                { label: 'Контакты',   href: '/#footer' },
              ].map(({ label, href }) => (
                <Link key={label} to={href}
                  className="py-3 px-4 text-xs text-neutral-300 hover:text-white hover:bg-neutral-800 transition-colors border-b border-neutral-800">
                  {label}
                </Link>
              ))}
              <button onClick={() => setModal('callback')}
                className="m-4 bg-primary text-white text-xs font-black uppercase tracking-wider py-3.5 rounded-lg hover:bg-primary-hover cursor-pointer transition-all">
                Обратный звонок
              </button>
            </div>

          </div>
        </div>
      </nav>

    </header>
  );
};

export default Header;
