import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaArrowLeft, FaBookOpen, FaFlask, FaRunning, 
  FaLaptopCode, FaPalette, FaShieldAlt, FaRobot, FaBuilding 
} from 'react-icons/fa';

// 1. Кафедралар тізімі
const departmentsList = [
  { id: 1, name: "Тіл білімі және қоғамдық-гуманитарлық пәндер кафедрасы", icon: <FaBookOpen /> },
  { id: 2, name: "Жаратылыстану-математикалық пәндер кафедрасы", icon: <FaFlask /> },
  { id: 3, name: "Дене тәрбиесі және АӘД кафедрасы", icon: <FaRunning /> },
  { id: 4, name: "Бағдарламалық қамтамасыз ету кафедрасы", icon: <FaLaptopCode /> },
  { id: 5, name: "Дизайн және мултимедиялық технологиялар кафедрасы", icon: <FaPalette /> },
  { id: 6, name: "Желілік технологиялар және киберқауіпсіздік кафедрасы", icon: <FaShieldAlt /> },
  { id: 7, name: "Электроника, Автоматтандыру және робототехника кафедрасы", icon: <FaRobot /> },
  { id: 8, name: "Құрылыс, сәулет ж/е жобалау кафедрасы", icon: <FaBuilding /> },
];

const years = ["2025-2026", "2024-2025", "2023-2024", "2022-2023"];

// 2. ЖАҢА АРХИТЕКТУРА: Әр кафедраның әр жылына арналған база
const allDepartmentsData = {
  // 1-ші кафедра (Тіл білімі)
  1: { 
    "2025-2026": {
      head: { name: "Камарова Гульжан Каптагаевна", position: "Кафедра меңгерушісі", img: "../public/best/kafs/klaraB/kafedra01/2021-2022/klaraB.jpg.jpg" },
      members: [
        { id: 1, name: "Садвакасова Мира Науоновна", position: "Арнайы пәндер оқытушысы", img: "" },
        { id: 2, name: "Кубайжановна Самал Утегеновна", position: "Оқытушы", img: "" },
        { id: 3, name: "Иманберлинова Молдир Дауреновна", position: "Оқытушы", img: "" },
        { id: 4, name: "Рустембекова Айжан Махмутовна", position: "Оқытушы", img: "" },
        { id: 5, name: "Андасова Гульжан Касеиновна", position: "Оқытушы", img: "" },
        { id: 6, name: "Садықбаева Толкын Толеубековна", position: "Оқытушы", img: "" },
        { id: 7, name: "Жолдасова Макпал Даулетовна", position: "Оқытушы", img: "" },
        { id: 8, name: "Дарменова Корлан Токтаровна", position: "Оқытушы", img: "" },
        { id: 9, name: "Турарбекова Алмагуль Есильбековна", position: "Оқытушы", img: "" },
        { id: 10, name: "Жанбырбаева Назгуль Кадырхановна", position: "Оқытушы", img: "" },
        { id: 11, name: "Турысбекова Кульзира Тилеубековна", position: "Оқытушы", img: "" },
        { id: 12, name: "Рымтаева Асель Тынысбековна", position: "Оқытушы", img: "" },
        { id: 13, name: "Бакаева Гульсара Тилеубергеновна", position: "Оқытушы", img: "" },
        { id: 14, name: "Елеусизова Меруерт Бериковна", position: "Оқытушы", img: "" },
        { id: 15, name: "Казыбаева Назгуль Аукеновна", position: "Оқытушы", img: "" },
        { id: 16, name: "Байтогаева Жаркын Аширжановна", position: "Оқытушы", img: "" },
        { id: 17, name: "Тойгулов Таир Талгатович", position: "Оқытушы", img: "" },
        { id: 18, name: "Каримова Айнур Дарибековна", position: "Оқытушы", img: "" },
        { id: 19, name: "Әскерхан Мадина", position: "Оқытушы", img: "" },
        { id: 20, name: "Сайлауханқызы Айдана", position: "Оқытушы", img: "" },
        { id: 21, name: "Жунисова Айгуль Сагиевна", position: "Оқытушы", img: "" },
        { id: 22, name: "Туленова Арайлым Тузелбаевна", position: "Оқытушы", img: "" },
        { id: 23, name: "Әділбаева Толғанай Мақсатқызы", position: "Оқытушы", img: "" },
      ]
    },
    "2024-2025": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    },
    "2023-2024": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    }
  },



  2: { 
    "2025-2026": {
      head: { name: "Узбанова Айгерим Сулеймановна", position: "Кафедра меңгерушісі", img: "" },
      members: [
        { id: 1, name: "Тұрсынбай Бейбіт Рақымжанқызы", position: "Оқытушы", img: "" },
        { id: 2, name: "Тумабаева Динара", position: "Оқытушы", img: "" },
        { id: 3, name: "Санкайбаева Г.Ж.", position: "Оқытушы", img: "" },
        { id: 4, name: "Садуакасова М.А.", position: "Оқытушы", img: "" },
        { id: 5, name: "Оқап Г", position: "Оқытушы", img: "" },
        { id: 6, name: "Нургалиева А.А.", position: "Оқытушы", img: "" },
        { id: 7, name: "Муканова А.И.", position: "Оқытушы", img: "" },
        { id: 8, name: "Кабдолданова А", position: "Оқытушы", img: "" },
        { id: 9, name: "Жолдасова М.Д.", position: "Оқытушы", img: "" },
        { id: 10, name: "Жекетай Д.Г.", position: "Оқытушы", img: "" },
        { id: 11, name: "Жамалиева Ж.К.", position: "Оқытушы", img: "" },
        { id: 12, name: "Әділханова Гүлжан Мұхтарқызы", position: "Оқытушы", img: "" },
        { id: 13, name: "Ебынжап Тілек", position: "Оқытушы", img: "" },
        { id: 14, name: "Дюсембаева Г.М.", position: "Оқытушы", img: "" },
        { id: 15, name: "Бюлюкеева Г.М.", position: "Оқытушы", img: "" },
        { id: 16, name: "Быльчикова Г.М", position: "Оқытушы", img: "" },
        { id: 17, name: "Бухамбаева Мақпал", position: "Оқытушы", img: "" },
        { id: 18, name: "Бейсагулов Е.Б.", position: "Оқытушы", img: "" },
        { id: 19, name: "Ахметкалиева М.Б.", position: "Оқытушы", img: "" },
      ]
    },
    "2024-2025": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    },
    "2023-2024": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    }
  },



  3: { 
    "2025-2026": {
      head: { name: "Балабеков Әдлет Манапұлы", position: "Кафедра меңгерушісі", img: "" },
      members: [
        { id: 1, name: "", position: "Оқытушы", img: "" },
        { id: 2, name: "", position: "Оқытушы", img: "" },
        { id: 3, name: "", position: "Оқытушы", img: "" },
        { id: 4, name: "", position: "Оқытушы", img: "" },
        { id: 5, name: "", position: "Оқытушы", img: "" },
        { id: 6, name: "", position: "Оқытушы", img: "" },
        { id: 7, name: "", position: "Оқытушы", img: "" },
        { id: 8, name: "", position: "Оқытушы", img: "" },
        { id: 9, name: "", position: "Оқытушы", img: "" },
        { id: 10, name: "", position: "Оқытушы", img: "" },
        { id: 11, name: "", position: "Оқытушы", img: "" },
        { id: 12, name: "", position: "Оқытушы", img: "" },
        { id: 13, name: "", position: "Оқытушы", img: "" },
        { id: 14, name: "", position: "Оқытушы", img: "" },
        { id: 15, name: "", position: "Оқытушы", img: "" },
      ]
    },
    "2024-2025": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    },
    "2023-2024": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    }
  },

  4: { 
    "2025-2026": {
      head: { name: "Омаров Бақытжан", position: "Кафедра меңгерушісі", img: "" },
      members: [
        { id: 1, name: "Алиева Гүлнұр", position: "Арнайы пәндер оқытушысы", img: "" },
        { id: 2, name: "Серіков Азамат", position: "Оқытушы, магистр", img: "" },
      ]
    },
    "2024-2025": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    },
    "2023-2024": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    }
  },

  5: { 
    "2025-2026": {
      head: { name: "Омаров Бақытжан", position: "Кафедра меңгерушісі", img: "" },
      members: [
        { id: 1, name: "Алиева Гүлнұр", position: "Арнайы пәндер оқытушысы", img: "" },
        { id: 2, name: "Серіков Азамат", position: "Оқытушы, магистр", img: "" },
      ]
    },
    "2024-2025": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    },
    "2023-2024": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    }
  },


  6: { 
    "2025-2026": {
      head: { name: "Омаров Бақытжан", position: "Кафедра меңгерушісі", img: "" },
      members: [
        { id: 1, name: "Алиева Гүлнұр", position: "Арнайы пәндер оқытушысы", img: "" },
        { id: 2, name: "Серіков Азамат", position: "Оқытушы, магистр", img: "" },
      ]
    },
    "2024-2025": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    },
    "2023-2024": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    }
  },


  7: { 
    "2025-2026": {
      head: { name: "Омаров Бақытжан", position: "Кафедра меңгерушісі", img: "" },
      members: [
        { id: 1, name: "Алиева Гүлнұр", position: "Арнайы пәндер оқытушысы", img: "" },
        { id: 2, name: "Серіков Азамат", position: "Оқытушы, магистр", img: "" },
      ]
    },
    "2024-2025": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    },
    "2023-2024": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    }
  },


  8: { 
    "2025-2026": {
      head: { name: "Омаров Бақытжан", position: "Кафедра меңгерушісі", img: "" },
      members: [
        { id: 1, name: "Алиева Гүлнұр", position: "Арнайы пәндер оқытушысы", img: "" },
        { id: 2, name: "Серіков Азамат", position: "Оқытушы, магистр", img: "" },
      ]
    },
    "2024-2025": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    },
    "2023-2024": {
      head: { name: "Сүлейменова Айгүл", position: "Кафедра меңгерушісі (2024)", img: "" },
      members: [
        { id: 3, name: "Мақсатқызы Арай", position: "Зертхана меңгерушісі", img: "" },
      ]
    }
  },
  
  // 4-ші кафедра (Бағдарламалық қамтамасыз ету)
  
  // Осылай қалған кафедраларды (2, 3, 5, 6, 7, 8) қосып шығасыз...
};

const Departments = () => {
  const [selectedDept, setSelectedDept] = useState(null);
  const [selectedYear, setSelectedYear] = useState(years[0]);

  // СІЗ СҰРАҒАН КОД ОСЫ ЖЕРДЕ ОРНАЛАСАДЫ:
  // Егер кафедра таңдалған болса, сол кафедраның сол жылғы дерегін аламыз.
  // Егер ол жылға ақпарат әлі жазылмаған болса (мысалы 2022 жыл), "null" қайтарады.
  const currentStaff = selectedDept ? allDepartmentsData[selectedDept.id]?.[selectedYear] : null;

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        <AnimatePresence mode="wait">
          {!selectedDept ? (
            /* 8 КАФЕДРА ТІЗІМІ (БҰРЫНҒЫДАЙ) */
            <motion.div 
              key="list"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-yellow-500 transition font-semibold mb-8 bg-white px-4 py-2 rounded-lg shadow-sm">
                <FaArrowLeft /> Басты бетке қайту
              </Link>
              <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-12 uppercase tracking-wider">Колледж кафедралары</h1>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {departmentsList.map((dept) => (
                  <div 
                    key={dept.id}
                    onClick={() => setSelectedDept(dept)}
                    className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer flex flex-col items-center text-center border-b-4 border-transparent hover:border-yellow-400 group"
                  >
                    <div className="text-5xl text-gray-700 group-hover:text-yellow-500 transition-colors mb-4">{dept.icon}</div>
                    <h3 className="font-bold text-gray-800 leading-snug group-hover:text-yellow-600 transition-colors">{dept.name}</h3>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            /* КАФЕДРАНЫҢ ІШІ (ЖЫЛДАР МЕН ҚҰРАМ) */
            <motion.div 
              key="details"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.3 }}
            >
              <button 
                onClick={() => setSelectedDept(null)}
                className="inline-flex items-center gap-2 text-gray-600 hover:text-yellow-500 transition font-semibold mb-8 bg-white px-4 py-2 rounded-lg shadow-sm"
              >
                <FaArrowLeft /> Кафедралар тізіміне қайту
              </button>

              <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-10 text-yellow-600">
                {selectedDept.name}
              </h2>

              {/* Жылдарды таңдау батырмалары */}
              <div className="flex flex-wrap justify-center gap-4 mb-16">
                {years.map(year => (
                  <button 
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`px-6 py-2 rounded-full font-bold transition-all duration-300 ${selectedYear === year ? 'bg-yellow-400 text-gray-900 shadow-md scale-105' : 'bg-white text-gray-500 border hover:bg-gray-100'}`}
                  >
                    {year} оқу жылы
                  </button>
                ))}
              </div>

              {/* СІЗ СҰРАҒАН КОДТЫҢ ЕКІНШІ БӨЛІГІ (КӨРСЕТУ) */}
              {/* Егер таңдалған жылда ақпарат болса: */}
              {currentStaff ? (
                <div className="flex flex-col items-center">
                  
                  {/* Меңгеруші */}
                  <h3 className="text-2xl font-bold text-gray-800 mb-6 uppercase tracking-widest border-b-2 border-yellow-400 pb-2">Кафедра меңгерушісі</h3>
                  <div className="bg-white rounded-2xl overflow-hidden shadow-xl w-full max-w-sm mb-16">
                    <img src={currentStaff.head.img} alt={currentStaff.head.name} className="w-full h-80 object-cover" />
                    <div className="p-6 text-center">
                      <h4 className="text-2xl font-bold text-gray-800">{currentStaff.head.name}</h4>
                      <p className="text-yellow-600 font-semibold mt-1">{currentStaff.head.position}</p>
                    </div>
                  </div>

                  {/* Оқытушылар */}
                  <h3 className="text-2xl font-bold text-gray-800 mb-8 uppercase tracking-widest border-b-2 border-yellow-400 pb-2">Кафедра құрамы</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 w-full">
                    {currentStaff.members.map(member => (
                      <motion.div 
                        key={member.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-2xl overflow-hidden shadow-lg"
                      >
                        <img src={member.img} alt={member.name} className="w-full h-64 object-cover" />
                        <div className="p-5 text-center">
                          <h4 className="text-lg font-bold text-gray-800">{member.name}</h4>
                          <p className="text-gray-500 text-sm mt-1">{member.position}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                </div>
              ) : (
                /* Егер таңдалған жылға әлі ақпарат қосылмаған болса (currentStaff === null болса): */
                <div className="text-center py-20 text-gray-500 text-xl font-semibold">
                  Бұл оқу жылына арналған ақпарат әлі енгізілмеген.
                </div>
              )}

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default Departments;