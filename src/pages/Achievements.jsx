import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

// Хронология деректері (2026 жылдан 1935 жылға дейін кері қарай)
const timelineData = [
  { 
    year: "2025", 
    title: "Мемлекеттік деңгейдегі танылу", 
    desc: "Астанадағы «Жұмысшы мамандықтар қаласы» фестивалінде колледж жетістіктері Мемлекет басшысы Қ.К. Тоқаевқа таныстырылды. BIM-техник, Дрон операторы және Мехатроника мамандықтары ашылды." 
  },
  { 
    year: "2024", 
    title: "KT Academy және IT-коворкинг", 
    desc: "Кореяның KT Group компаниясының қолдауымен KT Academy – ІТ сыныбы мен заманауи коворкинг орталығы ашылды." 
  },
  { 
    year: "2022-2023", 
    title: "Халықаралық ынтымақтастық", 
    desc: "АҚШ-тың NCCER орталығы құрылып, Германияның SES ұйымымен жоба басталды. Колледж Жетісу облысының «Үздік ТжКБ ұйымы» атанды." 
  },
  { 
    year: "2019-2021", 
    title: "Ұлттық рейтингтегі көшбасшылық", 
    desc: "«Жас маман» жобасына еніп, ұлттық рейтингте 1-орынға ие болды. WorldSkills Kazakhstan чемпионатында көптеген медальдар иеленді." 
  },
  { 
    year: "2018", 
    title: "Жоғары колледж мәртебесі", 
    desc: "Колледжге «Жоғары колледж» мәртебесі беріліп, Қазақстанның үздік 10 колледжі қатарына енді." 
  },
  { 
    year: "2013-2016", 
    title: "Білім беру саласының көшбасшысы", 
    desc: "Алматы облысының үздік колледжі атанды. 2016 жылы республикалық деңгейде «Білім беру саласының көшбасшысы» деп танылды." 
  },
  { 
    year: "2003-2010", 
    title: "Ұлттық экономика көшбасшысы", 
    desc: "«Ұлттық экономика көшбасшысы» белгісімен марапатталды. Ғылым кандидаттары мен білім беру ісінің үздіктері шоғырланған ірі орталыққа айналды." 
  },
  { 
    year: "1993-1998", 
    title: "Колледж болып қайта құрылу", 
    desc: "Техникум «Талдықорған индустриалды-педагогикалық колледжі» болып өзгерді. «Политех жаршысы» газеті шыға бастады." 
  },
  { 
    year: "1976-1980", 
    title: "Бүкілодақтық жетістіктер", 
    desc: "Техникум жатақханасы КСРО-дағы ең үздік деп танылды. «Алтын дән» ансамблі халықаралық деңгейге шығып, Моңғолияда өнер көрсетті." 
  },
  { 
    year: "1961-1966", 
    title: "Техникум дәуірі", 
    desc: "Училище негізінде Талдықорған индустриалдық кәсіптік білім техникумы ашылып, кадр даярлаудың жаңа деңгейіне өтті." 
  },
  { 
    year: "1948-1954", 
    title: "Қалаға қайта оралу", 
    desc: "Мектеп Талдықорған қаласына қайтарылып, жаңа оқу корпустары мен зертханалар салынды. 6000-нан астам механизатор даярланды." 
  },
  { 
    year: "1935", 
    title: "Іргетастың қалануы", 
    desc: "Талдықорған ауыл шаруашылығын механикаландыру мектебі ретінде алғашқы іргетасы қаланды." 
  }
];

const Achievements = () => {
  return (
    <div className="min-h-screen bg-gray-50 pt-28 pb-20 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Артқа қайту батырмасы */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 text-gray-600 hover:text-yellow-500 transition font-semibold mb-10 bg-white px-4 py-2 rounded-lg shadow-sm"
        >
          <FaArrowLeft /> Басты бетке қайту
        </Link>

        <h1 className="text-4xl md:text-5xl font-bold text-center text-gray-800 mb-16 uppercase tracking-wider">
          Колледж жетістіктері
        </h1>

        {/* Хронология (Timeline) контейнері */}
        <div className="relative wrap overflow-hidden p-10 h-full">
          
          {/* Ортадағы тік сызық */}
          <div className="absolute border-opacity-20 border-gray-700 h-full border-2 left-1/2 transform -translate-x-1/2 hidden md:block"></div>
          {/* Мобильді нұсқадағы сол жақ сызық */}
          <div className="absolute border-opacity-20 border-gray-700 h-full border-2 left-8 md:hidden"></div>

          {timelineData.map((item, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`mb-12 flex justify-between items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} flex-col md:flex-row`}
            >
              {/* Бос орын (Ортадағы сызықтың екінші жағын бос ұстау үшін) */}
              <div className="order-1 md:w-5/12 hidden md:block"></div>
              
              {/* Ортадағы нүкте */}
              <div className="z-20 flex items-center order-1 bg-yellow-400 shadow-xl w-6 h-6 rounded-full absolute left-8 transform -translate-x-1/2 md:left-1/2 md:-translate-x-1/2 mt-6 md:mt-0"></div>
              
              {/* Ақпараттық карточка */}
              <div className="order-1 w-full md:w-5/12 px-6 py-6 bg-white rounded-xl shadow-lg border-t-4 border-yellow-400 ml-12 md:ml-0">
                <div className="flex items-center gap-4 mb-3">
                  <span className="px-4 py-1 bg-gray-800 text-white font-bold rounded-md text-lg">
                    {item.year}
                  </span>
                </div>
                <h3 className="font-bold text-gray-800 text-xl mb-2">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-justify">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
          
        </div>
      </div>
    </div>
  );
};

export default Achievements;