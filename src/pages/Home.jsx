import { motion } from 'framer-motion';
import bgVideo from '../assets/video.mp4';

// Тарихқа арналған 7 блоктың уақытша деректері
const historyData = [
  { id: 1, title: "Іргетастың қалануы", text: "1935 жылы колледжіміздің алғашқы іргетасы қаланып, білім беру жолын бастады...", img: "/public/home/pro/1935/1935 А4 .png" },
  { id: 2, title: "Алғашқы түлектер", text: "Оқу орнымыздың алғашқы түлектері ел дамуына үлкен үлес қосып, мамандықтары бойынша қызметтерін бастады.", img: "/public/home/pro/1935-1951/1935-1951 А5.png" },
  { id: 3, title: "Жаңа ғимарат", text: "Студенттер санының артуына байланысты жаңа оқу корпусы ашылып, зертханалармен жабдықталды.", img: "/public/home/pro/1941/1941 А4 .png" },
  { id: 4, title: "Жоғары колледж статусы", text: "Оқу орнымыз 'Жоғары политехникалық колледж' статусын алып, жаңа белеске көтерілді.", img: "/public/home/pro/1991-1996/1991-1996 А4  (3).png" },
  { id: 5, title: "Заманауи зертханалар", text: "Робототехника және IT мамандықтарына арналған соңғы үлгідегі құрылғылар сатып алынды.", img: "/public/home/pro/2025/2025 А5  (2).png" },
  { id: 6, title: "Халықаралық байланыс", text: "Шетелдік оқу орындарымен меморандумдар жасалып, студенттер алмасу бағдарламасы басталды.", img: "/public/home/pro/2020-2024/2020-2024 А5_.png" },
  { id: 7, title: "Бүгінгі күн", text: "Бүгінде колледжіміз аймақтағы ең жетекші техникалық оқу орындарының бірі саналады.", img: "/public/home/pro/2025/2025 А3 (3).png" },
];

const Home = () => {
  return (
    <div className="min-h-screen">
      {/* 1. Видео фон (Hero Section) */}
      <section className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        {/* Видео (Егер өзіңіздің видеоңыз болса, src/assets ішіне салып, импорттаңыз. Әзірге интернеттен уақытша видео қойдым) */}
        <video 
          autoPlay 
          loop 
          muted 
          className="absolute z-0 w-auto min-w-full min-h-full max-w-none object-cover"
        >
          <source src={bgVideo} type="video/mp4" />
        </video>
        
        {/* Қараңғы фон (Видеодағы жазу анық көрінуі үшін) */}
        <div className="absolute z-10 inset-0 bg-black/60"></div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-20 text-white px-4"
        >
          <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-wider uppercase drop-shadow-lg">Асыл мұра</h1>
          <h2 className="text-xl md:text-3xl font-light drop-shadow-md">Талдықорған жоғары политехникалық колледж музейі</h2>
        </motion.div>
      </section>

      {/* 2. Колледж тарихы (Зиг-заг) */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-800 uppercase">Колледж тарихы</h2>
        
        <div className="flex flex-col gap-16">
          {historyData.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-10`}
            >
              {/* Сурет бөлігі */}
              <div className="w-full md:w-1/2 relative group">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-[300px] object-cover rounded-xl shadow-lg transition-transform duration-500 group-hover:scale-105"
                />
                {/* Суретті ауыстыру батырмасы (дизайн үшін көрсеткіш) */}
                <button className="absolute top-1/2 -right-4 bg-yellow-400 text-black p-2 rounded-full shadow-md transform -translate-y-1/2 hover:bg-yellow-500 hidden group-hover:block transition">
                  ▶
                </button>
                <button className="absolute top-1/2 -left-4 bg-yellow-400 text-black p-2 rounded-full shadow-md transform -translate-y-1/2 hover:bg-yellow-500 hidden group-hover:block transition">
                  ◀
                </button>
              </div>

              {/* Ақпарат бөлігі */}
              <div className="w-full md:w-1/2">
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-justify">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;