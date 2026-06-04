import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';

const Modals = () => {
  const { modal, setModal, modalData, contacts, setActiveCity, toasts, handleCallbackSubmit, handleCreditSubmit, handleBookingSubmit, addToast } = useApp();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => { setName(''); setPhone(''); }, [modal]);

  const cities = ['Москва', 'Санкт-Петербург', 'Краснодар', 'Новосибирск', 'Екатеринбург'];

  if (!modal && toasts.length === 0) return null;

  return (
    <>
      {/* Toasts */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-50 flex flex-col gap-2 w-[calc(100%-2rem)] sm:w-auto sm:max-w-sm pointer-events-none">
        {toasts.map(t => (
          <div key={t.id} className={`p-3 sm:p-4 rounded-xl shadow-xl flex items-start gap-3 animate-fade-in-up pointer-events-auto border ${
            t.type === 'success' ? 'bg-dark text-white border-primary' : t.type === 'error' ? 'bg-red-50 text-red-800 border-red-200' : 'bg-neutral-800 text-white border-neutral-700'
          }`}>
            <div className="flex-shrink-0 mt-0.5">
              {t.type === 'success' ? (
                <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"/></svg>
              ) : t.type === 'error' ? (
                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
              ) : (
                <svg className="w-4 h-4 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              )}
            </div>
            <div className="text-xs font-bold leading-normal">{t.message}</div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div onClick={() => setModal(null)} className="absolute inset-0 bg-dark/70 backdrop-blur-sm" />

          <div className="bg-white w-full sm:rounded-2xl sm:max-w-lg overflow-hidden shadow-2xl relative z-10 animate-fade-in-up rounded-t-2xl max-h-[95vh] overflow-y-auto">

            {/* Header */}
            <div className="flex justify-between items-center px-5 sm:px-6 py-4 border-b border-neutral-100 sticky top-0 bg-white z-10">
              <h3 className="text-sm sm:text-base font-black uppercase text-dark tracking-wide">
                {modal === 'callback' && 'Обратный звонок'}
                {modal === 'credit' && 'Заявка на кредит'}
                {modal === 'booking' && 'Зарезервировать авто'}
                {modal === 'video' && (modalData?.title || 'Видео')}
                {modal === 'city' && 'Выбор города'}
              </h3>
              <button onClick={() => setModal(null)} className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-primary hover:text-white flex items-center justify-center text-dark cursor-pointer transition-colors flex-shrink-0">
                <span className="text-lg font-black leading-none">×</span>
              </button>
            </div>

            {/* Video */}
            {modal === 'video' && modalData && (
              <div className="aspect-video w-full bg-black">
                <iframe width="100%" height="100%" src={modalData.videoUrl} title={modalData.title}
                  frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
              </div>
            )}

            {/* City */}
            {modal === 'city' && (
              <div className="p-5 sm:p-6 flex flex-col gap-2 font-bold text-sm text-dark">
                {cities.map(city => (
                  <button key={city} onClick={() => { setActiveCity(city); addToast(`Регион: ${city}`, 'success'); setModal(null); }}
                    className={`w-full text-left p-3.5 sm:p-4 rounded-xl hover:bg-neutral-100 cursor-pointer border-2 transition-all ${city === (modalData?.city || '') ? 'border-primary bg-primary/5 text-primary' : 'border-transparent'}`}>
                    г. {city}
                  </button>
                ))}
              </div>
            )}

            {/* Callback */}
            {modal === 'callback' && (
              <form onSubmit={e => handleCallbackSubmit(e, { name, phone })} className="p-5 sm:p-6 flex flex-col gap-4">
                <p className="text-xs text-gray-text leading-normal">Наш специалист перезвонит вам в течение 5 минут.</p>
                {modalData?.carName && (
                  <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-100 text-xs font-bold text-dark">
                    Авто: <span className="text-primary">{modalData.carName}</span>
                  </div>
                )}
                {[{ label: 'Ваше имя', val: name, set: setName, type: 'text', ph: 'Александр' }, { label: 'Ваш телефон', val: phone, set: setPhone, type: 'tel', ph: '+7 (999) 999-99-99' }].map(({ label, val, set, type, ph }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-dark">{label}</label>
                    <input type={type} placeholder={ph} value={val} onChange={e => set(e.target.value)} required
                      className="w-full bg-neutral-50 border border-neutral-200 text-sm p-3.5 rounded-lg font-semibold" />
                  </div>
                ))}
                <button type="submit" className="bg-primary text-white text-xs font-black uppercase tracking-wider py-4 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all mt-1">
                  Перезвоните мне
                </button>
              </form>
            )}

            {/* Booking */}
            {modal === 'booking' && modalData && (
              <form onSubmit={e => handleBookingSubmit(e, { name, phone, carName: modalData.carName })} className="p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-center gap-3 bg-neutral-50 rounded-xl p-3 border border-neutral-100">
                  <img src={modalData.image} alt={modalData.carName} className="w-16 h-auto object-contain flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-black text-dark">{modalData.carName}</h4>
                    <div className="text-xs font-bold text-primary mt-0.5">от {modalData.price.toLocaleString('ru-RU')} ₽ · {modalData.creditMonthly.toLocaleString('ru-RU')} ₽/мес</div>
                  </div>
                </div>
                <p className="text-xs text-gray-text">Автомобиль будет забронирован за вами на 3 дня.</p>
                {[{ label: 'Ваше имя', val: name, set: setName, type: 'text', ph: 'Екатерина' }, { label: 'Ваш телефон', val: phone, set: setPhone, type: 'tel', ph: '+7 (999) 999-99-99' }].map(({ label, val, set, type, ph }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-dark">{label}</label>
                    <input type={type} placeholder={ph} value={val} onChange={e => set(e.target.value)} required
                      className="w-full bg-neutral-50 border border-neutral-200 text-sm p-3.5 rounded-lg font-semibold" />
                  </div>
                ))}
                <button type="submit" className="bg-primary text-white text-xs font-black uppercase tracking-wider py-4 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all mt-1">
                  Забронировать
                </button>
              </form>
            )}

            {/* Credit */}
            {modal === 'credit' && (
              <form onSubmit={e => handleCreditSubmit(e, { name, phone })} className="p-5 sm:p-6 flex flex-col gap-4">
                <div className="bg-primary/5 text-primary text-[10px] font-black uppercase tracking-wider p-3 rounded-lg text-center border border-primary/10">
                  ⚡️ Льготный автокредит 1.9% одобрен на {modalData?.carName || 'выбранный автомобиль'}!
                </div>
                {modalData?.carName && (
                  <div className="flex items-center gap-3 bg-neutral-50 rounded-xl p-3 border border-neutral-100">
                    <img src={modalData.image} alt={modalData.carName} className="w-14 h-auto object-contain flex-shrink-0" />
                    <div>
                      <h4 className="text-xs font-black text-dark">{modalData.carName}</h4>
                      <div className="text-[10px] text-gray-text mt-0.5">Платёж: <strong className="text-primary">{modalData.creditMonthly.toLocaleString('ru-RU')} ₽/мес</strong></div>
                    </div>
                  </div>
                )}
                {[{ label: 'Ваше имя', val: name, set: setName, type: 'text', ph: 'Дмитрий' }, { label: 'Ваш телефон', val: phone, set: setPhone, type: 'tel', ph: '+7 (999) 999-99-99' }].map(({ label, val, set, type, ph }) => (
                  <div key={label} className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-dark">{label}</label>
                    <input type={type} placeholder={ph} value={val} onChange={e => set(e.target.value)} required
                      className="w-full bg-neutral-50 border border-neutral-200 text-sm p-3.5 rounded-lg font-semibold" />
                  </div>
                ))}
                <button type="submit" className="bg-primary text-white text-xs font-black uppercase tracking-wider py-4 rounded-lg hover:bg-primary-hover hover-glow cursor-pointer transition-all mt-1">
                  Отправить заявку в банк
                </button>
              </form>
            )}

          </div>
        </div>
      )}
    </>
  );
};

export default Modals;
