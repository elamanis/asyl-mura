import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

// Оқытушылардың уақытша деректері (Толық 4x4 болуы үшін осыларды көбейтіп қоссаңыз болады)
const bestTeachers = [
  { id: 1, name: "Акашева Клара Болатовна", achievement: "«Білім және ғылым қызметкерлерінің кәсіподағына сіңірген еңбегі үшін» төсбелгісі, 2020", img: "/best/teachers/1.png" },   
  { id: 2, name: "Абдурзаков Ибраим Ломалиевич", achievement: "Республикалық кәсіби шеберлік конкурсының «Графикалық дизайн» құзыреттілігі бойынша ІІІ орын.", img: "/best/teachers/2.png" },
  { id: 3, name: "Арстанов Мухит Туреханович", achievement: "«Үздік АӘжТД жетекшісі» төс белгі 2024 ж.", img: "/best/teachers/3.png" },
  { id: 4, name: "Асқарбаев Жандос Саматұлы", achievement: "Техникалық ғылымдар магистрі, үздік тәлімгер", img: "/best/teachers/4.png" },
  { id: 5, name: "Аяганова Аяжан Жанбаевна", achievement: "VIII Республикалық кәсіби шеберлік чемпионатында «Электроника» құзыреттілігі бойынша ІІ орын (студент Клочков Алексей)", img: "/best/teachers/5.png" },
  { id: 6, name: "Ахасов Есбол Бағланбекұлы", achievement: "«WorldSkills Kazakhstan 2024» ІХ Республикалық кәсіби шеберлік чемпионатында «Ақпараттық кабельдік желілер» құзыреттілігі бойынша ІІ орын (студент Ерсінұлы Санат)", img: "/best/teachers/6.png" },
  { id: 7, name: "Бауыржанова Айгерим Бауыржановна", achievement: "Turcikskills 2025 І Халықаралық кәсіби шеберлік чемпионаты «Графикалық дизайн» құзыреттілігі бойынша І орын (студент Шакен Зере)", img: "/best/teachers/7.png" },
  { id: 8, name: "Бижигитов Мухтар Байсултанович", achievement: "Қазақстан Республикасының «Үздік педагог» номинация иегері 2012 ж", img: "/best/teachers/8.png" },
  { id: 9, name: "Дарменова Корлан Токтаровна", achievement: "«Білім және ғылым қызметкерлерінің кәсіподағына сіңірген еңбегі үшін» төсбелгісі, 2024", img: "/best/teachers/9.png" },
  { id: 10, name: "Жуанышбаев Талгат Советбекович", achievement: "«Ы.Алтынсарин» төсбелгісі 2020 ж.", img: "/best/teachers/10.png" },
  { id: 11, name: "Инсенов Аргынгазы Жанаевич", achievement: "Ы.Алтынсарин» төсбелгісі, 2018 ж.", img: "/best/teachers/11.png" },
  { id: 12, name: "Қойшыбай Талғат Болатұлы", achievement: "Республикалық кәсіби шеберлік конкурсының «Бизнес үшін IT шешімдер» құзыреттілігі бойынша ІІ орын.", img: "/best/teachers/12.png" },
  { id: 13, name: "Нургазиева Сауле Тлепжановна", achievement: "«Білім және ғылым қызметкерлерінің кәсіподағына сіңірген еңбегі үшін», 2023", img: "/best/teachers/13.png" },
  { id: 14, name: "Садвакасова Мира Науоновна", achievement: "«Білім және ғылым қызметкерлерінің кәсіподағына сіңірген еңбегі үшін», 2023", img: "/best/teachers/14.png" },
  { id: 15, name: "Тойшибекова Асель Биболатовна", achievement: "Қазақстан Республикасының «Үздік педагог» номинация иегері 2019 ж.", img: "/best/teachers/15.png" },
  { id: 16, name: "Токенова Гулнара Сагидоллиновна", achievement: "Қазақстан Республикасының «Үздік педагог» номинация иегері 2021 ж.", img: "/best/teachers/16.png" },
];

// Студенттердің уақытша деректері
const bestStudents = [
    { id: 1, name: "Шакен Зере Қайратқызы", achievement: "TurcikSkills 2025 І Халықаралық кәсіби шеберлік чемпионаты. Графикалық дизайн құзыреттілігі 1 орын (жетекшісі Бауыржанова Айгерим Бауыржановна)", img: "/best/students/1.png" },
  { id: 2, name: "Болатбекқызы Шырын", achievement: "ҚР Білім министрлігі мен Президент Әкімшілігінің алғыс хат иегері. “NCCER” бойынша сертификатталған маман, ҚР “Колледждердің үздік 100 студенті – 2025” II орын", img: "/best/students/2.png" },
  { id: 3, name: "Агапов Павел Васильевич", achievement: "WorldSkills Kazakhstan: 2022 – «Веб технологиялар», 3 орын. 2023 – «Желілік және жүйелік әкімшілендіру», медальон (жетекшісі Сатқұлов Бақтияр Бағланұлы)", img: "/best/students/3.png" },
  { id: 4, name: "Арқабай Абзал Қанатұлы", achievement: "WorldSkills Kazakhstan 2023. «Графикалық дизайн» құзыреттілігі, 3 орын (жетекшісі Бауыржанова Айгерим Бауыржановна)", img: "/best/students/4.png" },
  { id: 5, name: "Асан Нұрислам Ерланұлы", achievement: "WorldSkills Kazakhstan 2024. «Инжинерлік графика CAD» құзыреттілігі, медальон (жетекшісі Тұрсын Өркен)", img: "/best/students/5.png" },
  { id: 6, name: "Маратқызы Аяулым", achievement: "3-курс студенті", img: "/best/students/6.png" },
  { id: 7, name: "Маратбек Жанайым Асхаткызы", achievement: "Азия кадеттер чемпионаты 2025 Джакарта, Индонезия (3-орын) Анталья “Миллениум” кадеттер Еуропа кубогы 2025 (2-орын)", img: "/best/students/7.png" },
  { id: 8, name: "Бақытжанұлы Әли", achievement: "Көшбасшы - 2024 “Үздік студент” номинациясы. Қоғам белсендісі “7vibe.kz” медиа-орталығының жетекшісі", img: "/best/students/8.png" },
  { id: 9, name: "Ерсінұлы Санат", achievement: "WorldSkills Kazakhstan 2024. «Ақпараттық кабельдік желілер» құзыреттілігі, 2 орын (жетекшісі Ахасов Есбол Бағланбекұлы)", img: "/best/students/9.png" },
  { id: 10, name: "Клочков Алексей Михайлович", achievement: "WorldSkills Kazakhstan 2023. «Электроника» құзыреттілігі, 2 орын (жетекшісі Аяганова Аяжан Жанбаевна)", img: "/best/students/10.png" },
  { id: 11, name: "Коротков Ярослав Владиславович", achievement: "WorldSkills Kazakhstan 2024. «Прототиптеу құзыреттілігі» құзыреттілігі, медальон (жетекшісі Көбелдес Ақтан)", img: "/best/students/11.png" },
  { id: 12, name: "Курмашева Зайда", achievement: "2023–2024: колледж президенті, ҚР “Топ 100 студент” қатарында, Жетісу ПД кеңес мүшесі", img: "/best/students/12.png" },
  { id: 13, name: "Сейд-Оглы Наргүл Хасановна", achievement: "WorldSkills Kazakhstan 2023. «Ақпараттық кабельдік желілер» құзыреттілігі, медальон (жетекшісі Ахасов Есбол Бағланбекұлы)", img: "/best/students/13.png" },
  { id: 14, name: "Сламханұлы Жанарыс", achievement: "WorldSkills Kazakhstan: 2024 – «Мобильдік қосымшаларды әзірлеу», 1 орын. 2023 – «Веб технологиялар», медальон (жетекшісі Асқарбаев Жандос Саматұлы)", img: "/best/students/14.png" },
  { id: 15, name: "Тасмағамбет Дінмұхаммед Асқарұлы", achievement: "WorldSkills Kazakhstan 2024. «Желілік және жүйелік әкімшілендіру» құзыреттілігі, медальон (жетекшісі Айтқалиев Ернар Асхатұлы)", img: "/best/students/15.png" },
  { id: 16, name: "Тұрсынақын Ерен Еркінұлы", achievement: "WorldSkills Kazakhstan 2024. «Графикалық дизайн» құзыреттілігі, медальон (жетекшісі Бауыржанова Айгерим Бауыржановна)", img: "/best/students/16.png" },
];

const Best = () => {
  // Қай таб ашылып тұрғанын сақтайтын State (бастапқыда 'teachers')
  const [activeTab, setActiveTab] = useState('teachers');

  // Қай деректерді көрсететінімізді анықтаймыз
  const currentData = activeTab === 'teachers' ? bestTeachers : bestStudents;

  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Артқа қайту батырмасы */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-yellow-500 transition font-semibold mb-8 bg-white px-4 py-2 rounded-lg shadow-sm"
        >
          <FaArrowLeft /> Басты бетке қайту
        </Link>

        {/* Тақырып */}
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-10 uppercase tracking-wider"
        >
          Біздің мақтаныштарымыз
        </motion.h1>

        {/* Табтар (Батырмалар) */}
        <div className="flex justify-center gap-4 mb-12">
          <button 
            onClick={() => setActiveTab('teachers')}
            className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${activeTab === 'teachers' ? 'bg-yellow-400 text-gray-900 shadow-lg scale-105' : 'bg-white text-gray-500 hover:bg-gray-100 shadow'}`}
          >
            Үздік оқытушылар
          </button>
          <button 
            onClick={() => setActiveTab('students')}
            className={`px-6 py-3 rounded-full font-bold transition-all duration-300 ${activeTab === 'students' ? 'bg-yellow-400 text-gray-900 shadow-lg scale-105' : 'bg-white text-gray-500 hover:bg-gray-100 shadow'}`}
          >
            Үздік оқушылар
          </button>
        </div>

        {/* Карточкалар торы (Grid 4x4) */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {currentData.map((person, index) => (
              <motion.div
                key={person.id + activeTab} // Таб ауысқанда анимация дұрыс жұмыс істеуі үшін
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
              >
                {/* Фото */}
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={person.img} 
                    alt={person.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Градиент фон (Жазу анық көрінуі үшін суреттің астыңғы жағын қарайтады) */}
                  <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black/70 to-transparent"></div>
                </div>
                
                {/* Ақпарат */}
                <div className="p-6 relative -mt-12 bg-white rounded-t-3xl z-10">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{person.name}</h3>
                  <p className="text-sm text-yellow-600 font-semibold mb-3">
                    {activeTab === 'teachers' ? 'Оқытушы' : 'Студент'}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {person.achievement}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  );
};

export default Best;