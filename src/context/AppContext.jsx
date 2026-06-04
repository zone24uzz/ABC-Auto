import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

// Imported asset paths
import logoImage from '../assets/logo1_1.png';
import sberbankLogo from '../assets/1280px_sberbank_1.png';
import yandexMapsLogo from '../assets/yandex_maps_logo_1.png';
import aboutImage from '../assets/rectangle_122.png';
import promoCarImage from '../assets/pngwing_3.png';
import calcCarImage from '../assets/150502082_1_1.png';
import footerLogo from '../assets/45588c5ae1444dc11fd0cd39704f66dd_1.png';

// Car Images
import skodaOctaviaImg from '../assets/1059_8.png';
import kiaRioImg from '../assets/rio_new_1.png';
import skodaRapidImg from '../assets/rapid_entry_avn_1.png';
import hyundaiSolarisImg from '../assets/ext_front_tcm_3020_1767644_1.png';
import hyundaiCretaImg from '../assets/a32e3b81_2aeb_426a_bdf5_a5db7fcd18c1_8.png';
import heroCarImg from '../assets/1059_2.png';
import usedCarImg from '../assets/used-car.jpg';

// Special Offers Images
import offerExpressImg from '../assets/1_50502083.png';
import offerFirstImg from '../assets/1_50502083_1.png';
import offerFamilyImg from '../assets/1_50502083_2.png';

// Categories Images
import catFamilyImg from '../assets/rectangle_438.png';
import catCityImg from '../assets/rectangle_439.png';
import catTravelImg from '../assets/rectangle_440.png';

// Brand logos for QuickSelection
import rectangle_280 from '../assets/rectangle_280.png';
import rectangle_280_1 from '../assets/rectangle_280_1.png';
import rectangle_280_2 from '../assets/rectangle_280_2.png';
import rectangle_280_3 from '../assets/rectangle_280_3.png';
import rectangle_281_4 from '../assets/rectangle_281_4.png';
import rectangle_285 from '../assets/rectangle_285.png';
import rectangle_285_1 from '../assets/rectangle_285_1.png';
import rectangle_285_2 from '../assets/rectangle_285_2.png';

// Blog Images
import blogSkodaImg from '../assets/rectangle_575.png';
import blogKiaImg from '../assets/rectangle_576.png';
import blogHyundaiImg from '../assets/rectangle_577.png';
import blogVolkswagenImg from '../assets/rectangle_578.png';

export const AppProvider = ({ children }) => {
  // Favorites and comparison lists (contain car IDs)
  const [favorites, setFavorites] = useState([1, 3]);
  const [comparison, setComparison] = useState([2, 5]);

  // City configuration
  const [activeCity, setActiveCity] = useState('Москва');
  const cityContacts = {
    'Москва': { phone1: '+7 (800) 551-94-31', phone2: '+7 (495) 292-18-67', address: 'Россия, Москва, 38КМ МКАД, 6Бс1' },
    'Санкт-Петербург': { phone1: '+7 (800) 551-94-31', phone2: '+7 (812) 345-67-89', address: 'Санкт-Петербург, Выборгское шоссе, 23А' },
    'Краснодар': { phone1: '+7 (800) 551-94-31', phone2: '+7 (861) 987-65-43', address: 'Краснодар, ул. Конгрессная, 10' },
    'Новосибирск': { phone1: '+7 (800) 551-94-31', phone2: '+7 (383) 222-33-44', address: 'Новосибирск, ул. Петухова, 17Б' },
    'Екатеринбург': { phone1: '+7 (800) 551-94-31', phone2: '+7 (343) 111-22-33', address: 'Екатеринбург, ул. Металлургов, 82' }
  };

  // Modals state
  const [modal, setModal] = useState(null); // 'callback' | 'credit' | 'booking' | 'video' | 'city'
  const [modalData, setModalData] = useState(null);

  // Filters State
  const [activeBrand, setActiveBrand] = useState('Все');
  const [priceRange, setPriceRange] = useState([0, 3000000]);
  const [bodyType, setBodyType] = useState('Любой');
  const [transmission, setTransmission] = useState('Любая');

  // Interactive Toast states
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  // Static list of cars matching design and downloaded assets
  const cars = [
    {
      id: 1,
      brand: 'Skoda',
      model: 'Octavia',
      version: '1.6 MPI MT Active',
      price: 1615000,
      oldPrice: 1915000,
      creditMonthly: 11500,
      benefit: 300000,
      image: skodaOctaviaImg,
      body: 'Лифтбек',
      transmission: 'Механика',
      consumption: '5.3 л/км',
      power: '115 л.с.',
      acceleration: '10.3 c.',
      speed: '189 км/ч',
      isOfferOfDay: true,
      gifts: ['Оборудование', 'КАСКО', 'Комплект резины']
    },
    {
      id: 2,
      brand: 'Kia',
      model: 'Rio',
      version: '1.4 MPI AT Comfort',
      price: 1245000,
      oldPrice: 1545000,
      creditMonthly: 8900,
      benefit: 300000,
      image: kiaRioImg,
      body: 'Седан',
      transmission: 'Автомат',
      consumption: '5.7 л/км',
      power: '100 л.с.',
      acceleration: '12.2 c.',
      speed: '183 км/ч',
      isOfferOfDay: false,
      gifts: ['КАСКО', 'Комплект резины']
    },
    {
      id: 3,
      brand: 'Skoda',
      model: 'Rapid',
      version: '1.6 MPI MT Entry',
      price: 1150000,
      oldPrice: 1450000,
      creditMonthly: 8200,
      benefit: 300000,
      image: skodaRapidImg,
      body: 'Лифтбек',
      transmission: 'Механика',
      consumption: '5.4 л/км',
      power: '90 л.с.',
      acceleration: '11.4 c.',
      speed: '184 км/ч',
      isOfferOfDay: true,
      gifts: ['Оборудование', 'Комплект резины']
    },
    {
      id: 4,
      brand: 'Hyundai',
      model: 'Solaris',
      version: '1.6 MPI MT Active Plus',
      price: 1320000,
      oldPrice: 1620000,
      creditMonthly: 9400,
      benefit: 300000,
      image: hyundaiSolarisImg,
      body: 'Седан',
      transmission: 'Механика',
      consumption: '5.7 л/км',
      power: '123 л.с.',
      acceleration: '10.3 c.',
      speed: '193 км/ч',
      isOfferOfDay: false,
      gifts: ['Оборудование', 'КАСКО']
    },
    {
      id: 5,
      brand: 'Hyundai',
      model: 'Creta',
      version: '2.0 MPI AT Style',
      price: 1780000,
      oldPrice: 2080000,
      creditMonthly: 12700,
      benefit: 300000,
      image: hyundaiCretaImg,
      body: 'Внедорожник',
      transmission: 'Автомат',
      consumption: '7.1 л/км',
      power: '150 л.с.',
      acceleration: '10.7 c.',
      speed: '180 км/ч',
      isOfferOfDay: true,
      gifts: ['Оборудование', 'КАСКО', 'Комплект резины']
    },
    {
      id: 6,
      brand: 'Skoda',
      model: 'Octavia',
      version: '2.0 TSI DSG Style',
      price: 2150000,
      oldPrice: 2450000,
      creditMonthly: 15300,
      benefit: 300000,
      image: skodaOctaviaImg,
      body: 'Лифтбек',
      transmission: 'Робот',
      consumption: '6.2 л/км',
      power: '190 л.с.',
      acceleration: '7.4 c.',
      speed: '223 км/ч',
      isOfferOfDay: false,
      gifts: ['КАСКО', 'Комплект резины']
    }
  ];

  // Helper toggle functions
  const toggleFavorite = (id) => {
    if (favorites.includes(id)) {
      setFavorites((prev) => prev.filter((fid) => fid !== id));
      addToast('Удалено из избранного', 'info');
    } else {
      setFavorites((prev) => [...prev, id]);
      addToast('Добавлено в избранное', 'success');
    }
  };

  const toggleComparison = (id) => {
    if (comparison.includes(id)) {
      setComparison((prev) => prev.filter((cid) => cid !== id));
      addToast('Удалено из сравнения', 'info');
    } else {
      setComparison((prev) => [...prev, id]);
      addToast('Добавлено в сравнение', 'success');
    }
  };

  const handleCallbackSubmit = (e, data) => {
    e.preventDefault();
    addToast(`Заявка успешно отправлена! Мы свяжемся с вами по номеру ${data.phone} в течение 5 минут.`, 'success');
    setModal(null);
  };

  const handleCreditSubmit = (e, data) => {
    e.preventDefault();
    addToast(`Заявка на автокредит отправлена! Одобрение придет по СМС на номер ${data.phone}. Предварительная ставка 1.9%.`, 'success');
    setModal(null);
  };

  const handleBookingSubmit = (e, data) => {
    e.preventDefault();
    addToast(`Автомобиль ${data.carName} успешно зарезервирован! Менеджер свяжется с вами для подтверждения.`, 'success');
    setModal(null);
  };

  // Filter logic
  const filteredCars = cars.filter((car) => {
    const matchesBrand = activeBrand === 'Все' || car.brand.toLowerCase() === activeBrand.toLowerCase();
    const matchesPrice = car.price >= priceRange[0] && car.price <= priceRange[1];
    const matchesBody = bodyType === 'Любой' || car.body.toLowerCase() === bodyType.toLowerCase();
    const matchesTrans = transmission === 'Любая' || car.transmission.toLowerCase() === transmission.toLowerCase();
    return matchesBrand && matchesPrice && matchesBody && matchesTrans;
  });

  return (
    <AppContext.Provider
      value={{
        cars,
        filteredCars,
        favorites,
        comparison,
        toggleFavorite,
        toggleComparison,
        activeCity,
        setActiveCity,
        contacts: cityContacts[activeCity],
        modal,
        setModal,
        modalData,
        setModalData,
        activeBrand,
        setActiveBrand,
        priceRange,
        setPriceRange,
        bodyType,
        setBodyType,
        transmission,
        setTransmission,
        toasts,
        addToast,
        handleCallbackSubmit,
        handleCreditSubmit,
        handleBookingSubmit,
        assets: {
          logoImage,
          sberbankLogo,
          yandexMapsLogo,
          aboutImage,
          promoCarImage,
          calcCarImage,
          footerLogo,
          heroCarImg,
          offerExpressImg,
          offerFirstImg,
          offerFamilyImg,
          catFamilyImg,
          catCityImg,
          catTravelImg,
          blogSkodaImg,
          blogKiaImg,
          blogHyundaiImg,
          blogVolkswagenImg,
          rectangle_280,
          rectangle_280_1,
          rectangle_280_2,
          rectangle_280_3,
          rectangle_281_4,
          rectangle_285,
          rectangle_285_1,
          rectangle_285_2,
          usedCarImg,
        }
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
