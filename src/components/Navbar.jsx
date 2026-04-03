import { Link } from 'react-router-dom';
import logo from '../assets/logoW.png';

const Navbar = () => {
  return (
    <nav className="absolute top-0 left-0 w-full z-50 p-6 flex justify-between items-center text-white bg-black/30 backdrop-blur-sm">
      {/* Логотип */}
      <Link to="/" className="text-2xl font-bold tracking-wider">
        <img src={logo} alt="Лого" className="w-35 h-12" />
      </Link>

      {/* Мәзір */}
      <ul className="hidden md:flex gap-8 font-semibold text-sm uppercase">
        <li><Link to="/achievements" className="hover:text-yellow-400 transition">Колледж жетістіктері</Link></li>
        <li><Link to="/best" className="hover:text-yellow-400 transition">Үздіктер</Link></li>
        <li><Link to="/departments" className="hover:text-yellow-400 transition">Кафедра құрамы</Link></li>
      </ul>

      {/* Тіл ауыстыру */}
      <div className="flex gap-2 text-sm font-bold">
        <button className="hover:text-yellow-400 transition">KZ</button> |
        <button className="hover:text-yellow-400 transition">RU</button> |
        <button className="hover:text-yellow-400 transition">EN</button>
      </div>
    </nav>
  );
};

export default Navbar;