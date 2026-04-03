import { FaInstagram, FaFacebook, FaYoutube, FaTiktok, FaTelegram, FaWhatsapp } from 'react-icons/fa';
import logo from '../assets/logoW.png';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
        
        {/* 1. Байланыс */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-yellow-400">Байланыс</h3>
          <p className="mb-2">📍 Адрес: Талдықорған қ., І Жаснсүгіров көшесі, 226a</p>
          <p className="mb-2">📞 Телефон: +7 708 123 9090</p>
          <p>📧 Пошта: thpc@edu.kz</p>
        </div>

        {/* 2. Логотип */}
        <div className="flex justify-center items-center flex-col">
          <img src={logo} alt="Лого" className="w-35 h-12" />
          <p className="text-sm mt-2 text-gray-400">Талдықорған жоғары политехникалық колледжі</p>
        </div>

        {/* 3. Әлеуметтік желілер (6 сілтеме) */}
        <div>
          <h3 className="text-xl font-bold mb-4 text-yellow-400 md:text-right">Бізбен бірге болыңыз</h3>
          <div className="flex justify-center md:justify-end gap-4 text-2xl">
            <a href="https://www.instagram.com/tvptk_tdk/" className="hover:text-pink-500 transition"><FaInstagram /></a>
            <a href="https://www.facebook.com/tvptktdk/" className="hover:text-blue-500 transition"><FaFacebook /></a>
            <a href="UCdQutIMtE7DJGQFiX3HFloA" className="hover:text-red-600 transition"><FaYoutube /></a>
            <a href="https://www.tiktok.com/@tvptk_tdk" className="hover:text-gray-400 transition"><FaTiktok /></a>
            <a href="#" className="hover:text-blue-400 transition"><FaTelegram /></a>
            <a href="#" className="hover:text-green-500 transition"><FaWhatsapp /></a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;