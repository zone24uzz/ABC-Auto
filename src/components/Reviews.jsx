import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';

const Reviews = () => {
  const { setModal, setModalData } = useApp();
  const scrollRef = useRef(null);

  const reviews = [
    { id: 1, name: 'Сергей Васильев', rating: 5, text: '«Я нахожусь в салоне ABC AUTO, всем советую, хороший коллектив, добрые люди, приветствуют — это не обман. Мы приехали приобрести автомобиль и получили отличную скидку и подарок!»', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 2, name: 'Алексей Смирнов', rating: 5, text: '«Покупал Skoda Octavia по Trade-in. Старый автомобиль оценили достойно, оформление кредита заняло не более получаса. В подарок дали комплект зимней резины и КАСКО. Очень доволен!»', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
    { id: 3, name: 'Мария Соколова', rating: 5, text: '«Большое спасибо менеджеру Дмитрию! Всё честно объяснил, показал, провёл тест-драйв. Взяла Kia Rio в кредит под низкий процент. Быстро, просто и очень выгодно!»', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ' },
  ];

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    const { scrollLeft, clientWidth } = scrollRef.current;
    scrollRef.current.scrollTo({ left: scrollLeft + (dir === 'left' ? -clientWidth / 2 : clientWidth / 2), behavior: 'smooth' });
  };

  const playVideo = (rev) => { setModalData({ videoUrl: rev.videoUrl, title: `Отзыв: ${rev.name}` }); setModal('video'); };

  return (
    <section id="reviews" className="w-full py-10 sm:py-16 bg-neutral-50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center mb-6 sm:mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-dark">Отзывы клиентов</h2>
            <p className="text-xs sm:text-sm text-gray-text mt-1 font-semibold">Реальные истории покупателей</p>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => scroll('left')} className="w-9 h-9 sm:w-10 sm:h-10 bg-neutral-100 hover:bg-neutral-200 text-dark rounded-lg flex items-center justify-center cursor-pointer transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7"/></svg>
            </button>
            <button onClick={() => scroll('right')} className="w-9 h-9 sm:w-10 sm:h-10 bg-primary text-white hover:bg-primary-hover rounded-lg flex items-center justify-center cursor-pointer transition-colors">
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-4 sm:gap-6 overflow-x-auto pb-3 snap-x snap-mandatory" style={{ scrollbarWidth: 'none' }}>
          {reviews.map(rev => (
            <div key={rev.id} className="min-w-[88%] sm:min-w-[48%] lg:min-w-[31%] bg-[#F2F2F2] rounded-2xl overflow-hidden shadow-sm snap-start flex flex-col border border-neutral-200 h-[460px] sm:h-[500px]">
              {/* Video */}
              <div className="h-48 sm:h-56 bg-[#262626] flex items-center justify-center relative overflow-hidden group cursor-pointer" onClick={() => playVideo(rev)}>
                <button className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg group-hover:ring-8 group-hover:ring-primary/20 relative z-10">
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-current translate-x-0.5" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </button>
                <span className="absolute bottom-3 left-3 text-[10px] text-primary bg-white/10 backdrop-blur-sm font-black py-1 px-3 rounded-md uppercase tracking-wider">Видео-отзыв</span>
              </div>

              {/* Text */}
              <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 mb-2">
                    <span className="w-2 h-2 bg-neutral-400 rounded-full" />
                    <h3 className="text-sm sm:text-base font-black text-dark leading-none">{rev.name}</h3>
                  </div>
                  <p className="text-xs text-gray-text font-medium leading-relaxed line-clamp-5 sm:line-clamp-6">{rev.text}</p>
                </div>
                <div className="flex items-center justify-between border-t border-neutral-300/40 pt-3 mt-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFB800]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                      </svg>
                    ))}
                  </div>
                  <button onClick={() => playVideo(rev)} className="flex items-center gap-1 bg-neutral-200 hover:bg-neutral-300 text-dark text-[10px] font-black uppercase tracking-wider py-2 px-4 rounded-lg cursor-pointer transition-colors">
                    Смотреть <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7"/></svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
