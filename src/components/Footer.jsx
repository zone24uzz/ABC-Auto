import React from 'react';
import { useApp } from '../context/AppContext';

const Footer = () => {
  const { activeCity, setActiveCity, contacts, assets, addToast } = useApp();
  const cities = ['Москва', 'Санкт-Петербург', 'Краснодар', 'Новосибирск', 'Екатеринбург'];

  return (
    <footer id="footer" className="w-full bg-[#262626] text-white">

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 border-b border-neutral-700/60">

        {/* Brands */}
        <div className="sm:col-span-2 lg:col-span-6 flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-[#737373]">Каталог марок</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-2 gap-y-1.5 text-xs text-[#737373] font-semibold">
            {['Kia', 'Hyundai', 'Skoda', 'Volkswagen', 'Toyota', 'Brilliance', 'Changan', 'Chery', 'Chevrolet', 'Citroen', 'Datsun', 'FAW', 'Ford', 'Geely', 'Haval', 'Honda', 'Lada', 'Lifan', 'Mazda', 'Mitsubishi', 'Nissan', 'Opel', 'Peugeot', 'Renault', 'SsangYong', 'Suzuki', 'UAZ'].map(b => (
              <button key={b} onClick={() => addToast(`Марка: ${b}`, 'info')} className="text-left hover:text-white transition-colors cursor-pointer">{b}</button>
            ))}
          </div>
        </div>

        {/* Credit */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h3 className="text-xs font-black uppercase tracking-widest text-[#737373]">Кредитные программы</h3>
          <div className="flex flex-col gap-2 text-xs text-[#737373] font-semibold">
            {['Экспресс-кредит', 'Семейный автомобиль', 'Первый автомобиль', 'Работникам медицины', 'Рассрочка', 'Trade-in'].map(p => (
              <button key={p} onClick={() => addToast(p, 'info')} className="text-left hover:text-white transition-colors cursor-pointer">{p}</button>
            ))}
          </div>
        </div>

        {/* Contacts */}
        <div className="lg:col-span-3 flex flex-col gap-5">
          <h3 className="text-xs font-black uppercase tracking-widest text-[#737373]">Контакты</h3>
          <div className="flex flex-col gap-3 text-xs font-bold text-neutral-300">
            {[
              { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', content: (<><a href={`tel:${contacts.phone1}`} className="text-sm font-black text-white hover:text-primary transition-colors">{contacts.phone1}</a><span className="text-[10px] text-gray-text mt-0.5 block">Бесплатно по РФ</span></>) },
              { icon: 'M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z', content: (<><a href={`tel:${contacts.phone2}`} className="text-sm font-black text-white hover:text-primary transition-colors">{contacts.phone2}</a><span className="text-[10px] text-gray-text mt-0.5 block">Телефон салона</span></>) },
              { icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z', content: <span>Ежедневно: 08:00 – 21:00</span> },
              { icon: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z', content: <span className="leading-snug">{contacts.address}</span> },
            ].map(({ icon, content }, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={icon} />
                  </svg>
                </div>
                <div>{content}</div>
              </div>
            ))}
          </div>

          {/* City Selector */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase font-black text-gray-text tracking-wider">Выбрать город</label>
            <select value={activeCity} onChange={e => { setActiveCity(e.target.value); addToast(`Регион: ${e.target.value}`, 'success'); }}
              className="w-full bg-[#3A3D40] text-xs font-bold text-white py-3 px-4 rounded-lg border-none outline-none cursor-pointer focus:ring-2 focus:ring-primary">
              {cities.map(c => <option key={c} value={c} className="bg-[#262626]">г. {c}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Models */}
      <div className="w-full bg-[#1F1F1F] py-6 sm:py-8 border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 text-xs text-[#737373] font-semibold">
          {[
            { brand: 'Skoda', models: 'Octavia (2019), Karoq 2020, Rapid 2019, Kodiaq Scout, Sportline, Superb New, Superb Combi, Karoq, Rapid, Octavia A8.' },
            { brand: 'Volkswagen', models: 'Golf (2020), Polo 2019, Passat 2019, Tiguan 2019, Jetta 2019, Touareg, Teramont, Amarok, Arteon.' },
            { brand: 'Hyundai', models: 'i30, Solaris 2019, Santa Fe 2020, Tucson 2020, H1, Elantra 2019, Sonata, Creta 2020, Tucson N Line, Palisade.' },
            { brand: 'Kia', models: 'Picanto (2020), Sorento 2019, Sorento Prime, Sportage New, Rio 2019, Pro Ceed, Mohave 2019, Rio X-Line, Optima, Ceed, Cerato, K5.' },
          ].map(({ brand, models }) => (
            <div key={brand} className="flex flex-col gap-2">
              <h4 className="font-black text-neutral-300">Модели {brand}</h4>
              <p className="leading-relaxed">{models}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="w-full bg-[#171717] py-5 sm:py-6 text-[10px] text-[#737373] font-semibold">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-5 md:gap-8">
          <div className="flex flex-col gap-2 items-center md:items-start text-center md:text-left md:w-1/3">
            <div className="flex items-center gap-1.5">
              <img src={assets.footerLogo} alt="ABC AUTO" className="h-5 sm:h-6 w-auto opacity-60" />
            </div>
            <span>© 2021–2026 Автосалон "ABC AUTO". Все права защищены.</span>
            <div className="flex flex-wrap items-center gap-3 mt-1">
              <button onClick={() => addToast('Политика конфиденциальности', 'info')} className="hover:text-white underline cursor-pointer">Политика конфиденциальности</button>
              <button onClick={() => addToast('Пользовательское соглашение', 'info')} className="hover:text-white underline cursor-pointer">Пользовательское соглашение</button>
            </div>
          </div>
          <div className="md:w-2/3 leading-relaxed border-t border-neutral-800 md:border-t-0 pt-4 md:pt-0 md:pl-8">
            Данный сайт носит исключительно информационный характер и не является публичной офертой (ст. 437 ГК РФ). За подробной информацией обращайтесь к менеджерам автосалона ABC AUTO по указанным телефонам.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
