import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Map as MapIcon,
  RotateCcw,
  Users,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  BELAJAR_QUIZ,
  COMPASS_DIRECTIONS,
  MAP_SYMBOLS,
  type CompassDirection,
  type MapSymbolItem,
} from '../../data/belajarData';
import pandoImg from '../../assets/pando.png';

interface BelajarPageProps {
  onBackHome: () => void;
  onGoExplore: () => void;
}

type BelajarTab = 'peta' | 'kompas' | 'keberagaman';

function SymbolClayGraphic({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
      {id === 'gunung' && (
        <>
          <path d="M12 48L32 16L52 48H12Z" fill="#FFF4DF" />
          <path d="M25 27L32 16L39 27L35 25L32 28L29 25L25 27Z" fill="#FFD53D" />
        </>
      )}
      {id === 'sungai' && (
        <path
          d="M16 48C26 42 20 32 32 28C44 24 38 16 48 14"
          stroke="#FFF4DF"
          strokeWidth="8"
          strokeLinecap="round"
        />
      )}
      {id === 'ibukota' && (
        <>
          <circle cx="32" cy="32" r="18" fill="#FFF4DF" />
          <circle cx="32" cy="32" r="9" fill="#FF5E3A" />
        </>
      )}
      {id === 'hutan' && (
        <>
          <circle cx="24" cy="32" r="11" fill="#FFF4DF" />
          <circle cx="40" cy="32" r="11" fill="#DCF7E6" />
          <rect x="29" y="38" width="6" height="12" rx="2" fill="#8B5A2B" />
        </>
      )}
    </svg>
  );
}

const TOPIC_CARDS: {
  id: BelajarTab;
  title: string;
  subtitle: string;
  icon: typeof MapIcon;
  bgActive: string;
  borderActive: string;
  iconBg: string;
}[] = [
  {
    id: 'peta',
    title: 'Peta & Simbol',
    subtitle: 'Kenali gunung, sungai & kota di peta',
    icon: MapIcon,
    bgActive: 'bg-[#FFF5EE]',
    borderActive: 'border-[#FF6B2C]',
    iconBg: 'bg-[#FF6B2C]',
  },
  {
    id: 'kompas',
    title: 'Arah Mata Angin',
    subtitle: 'Putar kompas dan cari arah Nusantara',
    icon: Compass,
    bgActive: 'bg-[#EFF8FF]',
    borderActive: 'border-[#2096D4]',
    iconBg: 'bg-[#2096D4]',
  },
  {
    id: 'keberagaman',
    title: 'Keberagaman Daerah',
    subtitle: 'Rumah adat, batik, dan hidup rukun',
    icon: Users,
    bgActive: 'bg-[#EFFBF4]',
    borderActive: 'border-[#22A866]',
    iconBg: 'bg-[#22A866]',
  },
];

const SYMBOL_CAPSULE_STYLES = [
  'bg-[#FFE0D6] border-white',
  'bg-white border-[#E5EEF5]',
  'bg-[#C4E3FF] border-white',
  'bg-[#E3F558] border-white',
];

const KEBERAGAMAN_ITEMS = [
  {
    id: 'rumah-adat',
    badge: 'Rumah Adat',
    title: 'Rumah Adat Beragam',
    description:
      'Setiap daerah punya bentuk rumah unik yang menyesuaikan alamnya, seperti Rumah Gadang di Sumatra Barat dan Honai di Papua.',
    examples: ['Rumah Gadang', 'Rumah Joglo', 'Rumah Honai'],
    image: '/images/pengetahuan/sumatra_budaya.jpg',
    alt: 'Rumah Gadang Sumatra Barat',
    pillBg: 'bg-[#FFE0D6] border-white',
    badgeBg: 'bg-[#FFF0EB] text-[#C84B0E]',
  },
  {
    id: 'karya-budaya',
    badge: 'Karya Budaya',
    title: 'Karya & Pakaian Daerah',
    description:
      'Batik, Ulos, dan Tenun Ikat adalah warisan seni indah buatan masyarakat Indonesia yang patut kita jaga dan banggakan.',
    examples: ['Kain Batik', 'Kain Ulos', 'Tenun Ikat'],
    image: '/images/pengetahuan/jawa_masyarakat.jpg',
    alt: 'Kain Batik Indonesia',
    pillBg: 'bg-[#DCF7E6] border-white',
    badgeBg: 'bg-[#E6FAEE] text-[#15844E]',
  },
  {
    id: 'gotong-royong',
    badge: 'Kebersamaan',
    title: 'Hidup Rukun & Gotong Royong',
    description:
      'Masyarakat Indonesia bekerja sama dan saling menghormati sesuai keadaan alam tempat tinggalnya, seperti di Pasar Terapung.',
    examples: ['Pasar Terapung', 'Irigasi Subak', 'Pela Gandong'],
    image: '/images/pengetahuan/kalimantan_masyarakat.jpg',
    alt: 'Pasar Terapung Kalimantan',
    pillBg: 'bg-[#C4E3FF] border-white',
    badgeBg: 'bg-[#EAF5FF] text-[#16679A]',
  },
];

export function BelajarPage({ onBackHome, onGoExplore }: BelajarPageProps) {
  const [activeTab, setActiveTab] = useState<BelajarTab>('peta');
  const [selectedSymbol, setSelectedSymbol] = useState<MapSymbolItem>(
    MAP_SYMBOLS[0]
  );
  const [selectedDir, setSelectedDir] = useState<CompassDirection>(
    COMPASS_DIRECTIONS[0]
  );
  const [selectedDiversity, setSelectedDiversity] = useState(
    KEBERAGAMAN_ITEMS[0]
  );

  // Quick practice state
  const [quizIdx, setQuizIdx] = useState(0);
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const currentQuiz = BELAJAR_QUIZ[quizIdx];
  const isQuizCorrect = chosenOpt === currentQuiz.correctIndex;

  const handleChooseOpt = (i: number) => {
    if (chosenOpt !== null) return;
    setChosenOpt(i);
    if (i === currentQuiz.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNextQuiz = () => {
    if (quizIdx + 1 < BELAJAR_QUIZ.length) {
      setQuizIdx((i) => i + 1);
      setChosenOpt(null);
    } else {
      setQuizDone(true);
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setChosenOpt(null);
    setScore(0);
    setQuizDone(false);
  };

  return (
    <section className="bg-cream-canvas flex-1 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#463F37] shadow-sm hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>

          <motion.button
            type="button"
            onClick={onGoExplore}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ y: 2, scale: 0.97 }}
            className="clay-button flex cursor-pointer items-center gap-2 rounded-full bg-[#FF6B2C] px-5 py-2.5 text-xs font-extrabold text-white sm:text-sm"
          >
            <Compass className="h-4 w-4" />
            <span>Lanjut ke Peta Jelajah</span>
          </motion.button>
        </div>

        {/* Sunny Clay Belajar Banner */}
        <div className="clay-card relative overflow-hidden rounded-[36px] border-4 border-white bg-gradient-to-br from-[#FFF5C8] via-[#FAF6ED] to-[#DFF3FF] p-6 sm:p-10">
          <motion.div
            aria-hidden="true"
            animate={{ x: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-5 right-[28%] hidden h-8 w-20 rounded-full bg-white/85 shadow-sm md:block"
          />

          <div className="relative z-10 flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-extrabold text-[#B86A00] shadow-xs">
                <BookOpen className="h-3.5 w-3.5 text-[#FF6B2C]" />
                <span>Ruang Belajar IPAS SD Kelas 1–4</span>
              </span>
              <h1 className="font-display mt-3 text-3xl font-bold text-[#24201C] sm:text-5xl">
                Belajar Seru Bersama{' '}
                <span className="text-[#FF6B2C]">Pando!</span>
              </h1>
              <p className="mt-2.5 max-w-xl text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                Pilih kartu pelajaran di bawah ini untuk mengenal simbol peta,
                memutar kompas arah mata angin, dan melihat indahnya keberagaman
                daerah Indonesia.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <div className="mb-1 rounded-2xl border-2 border-white bg-white/95 px-3.5 py-1 text-xs font-extrabold text-[#463F37] shadow-sm">
                “Pilih topik di bawah ya!”
              </div>
              <motion.img
                src={pandoImg}
                alt="Pando menemani belajar IPAS"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-36 w-36 object-contain drop-shadow-[0_12px_16px_rgba(74,57,36,0.16)] sm:h-44 sm:w-44"
              />
            </div>
          </div>
        </div>

        {/* 3 Chunky Clay Topic Selector Cards */}
        <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-3">
          {TOPIC_CARDS.map((card, i) => {
            const Icon = card.icon;
            const isActive = activeTab === card.id;
            return (
              <motion.button
                key={card.id}
                type="button"
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveTab(card.id)}
                className={`clay-card flex cursor-pointer items-center gap-4 rounded-[26px] border-3 p-4 text-left transition-all sm:p-5 ${
                  isActive
                    ? `${card.borderActive} ${card.bgActive}`
                    : 'border-white bg-white/90 hover:border-[#E7DAC3]'
                }`}
              >
                <div
                  className={`clay-icon-squircle flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-white ${card.iconBg}`}
                >
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <span className="text-[11px] font-extrabold text-[#8A7F72]">
                    Pelajaran {i + 1}
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#24201C] sm:text-xl">
                    {card.title}
                  </h2>
                  <p className="text-xs font-semibold text-[#62584D]">
                    {card.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Learning Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="clay-card mt-6 rounded-[34px] border-4 border-white bg-[#FFFEFA] p-6 sm:p-8"
          >
            {activeTab === 'peta' && (
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {/* Left: Interactive Visual Mini-Map showing Symbols in action */}
                <div className="lg:col-span-5">
                  <div className="relative overflow-hidden rounded-[28px] border-4 border-white bg-gradient-to-b from-[#BCE7FF] to-[#8FD3FA] p-4 shadow-md">
                    <div className="mb-2 inline-block rounded-full bg-white/90 px-3 py-1 text-[11px] font-extrabold text-[#16679A]">
                      Contoh Peta Mini
                    </div>
                    <svg viewBox="0 0 320 220" className="h-auto w-full">
                      {/* Green Island Base */}
                      <path
                        d="M32 130 C 45 65, 130 40, 210 58 C 285 75, 295 145, 250 180 C 190 205, 65 195, 32 130 Z"
                        fill={
                          selectedSymbol.id === 'hutan' ? '#4BE08D' : '#6ED163'
                        }
                        stroke="#FFFFFF"
                        strokeWidth="5"
                      />
                      {/* Winding River */}
                      <path
                        d="M110 78 C 125 110, 95 135, 130 165 C 145 178, 160 188, 175 196"
                        stroke={
                          selectedSymbol.id === 'sungai' ? '#0077CC' : '#3AB4F2'
                        }
                        strokeWidth={selectedSymbol.id === 'sungai' ? '12' : '8'}
                        strokeLinecap="round"
                        fill="none"
                      />
                      {/* Mountain Triangle */}
                      <g
                        transform={
                          selectedSymbol.id === 'gunung'
                            ? 'translate(75, 62) scale(1.18)'
                            : 'translate(80, 68)'
                        }
                      >
                        <path
                          d="M0 44 L24 4 L48 44 Z"
                          fill={
                            selectedSymbol.id === 'gunung' ? '#FF5E3A' : '#FF7B47'
                          }
                          stroke="#FFFFFF"
                          strokeWidth="3"
                        />
                        <path d="M16 18 L24 4 L32 18 Z" fill="#FFE047" />
                      </g>
                      {/* Capital City Dot */}
                      <g
                        transform={
                          selectedSymbol.id === 'ibukota'
                            ? 'translate(205, 122) scale(1.25)'
                            : 'translate(205, 122)'
                        }
                      >
                        <circle
                          cx="0"
                          cy="0"
                          r="15"
                          fill="#FFD53D"
                          stroke="#FFFFFF"
                          strokeWidth="3"
                        />
                        <circle cx="0" cy="0" r="6" fill="#FF4B3E" />
                      </g>
                    </svg>
                    <p className="mt-2 text-center text-xs font-extrabold text-[#154A6E]">
                      Klik simbol di samping untuk menyorot bagian di peta!
                    </p>
                  </div>
                </div>

                {/* Right: Clickable Symbol Cards + Explanation */}
                <div className="lg:col-span-7">
                  <h2 className="font-display text-2xl font-bold text-[#24201C]">
                    Mengenal Simbol pada Peta
                  </h2>
                  <p className="mt-1.5 text-sm font-semibold text-[#5C5349]">
                    Simbol peta adalah tanda kecil yang mewakili keadaan nyata di
                    bumi.
                  </p>

                  <div className="relative mt-5 rounded-[28px] bg-[#EAF4FC] p-4 sm:p-5">
                    {/* Floating little clay spheres & ring like reference */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 left-[48%] hidden h-5 w-5 rounded-full border-4 border-[#B7D7F5] sm:block"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-5 left-[24%] hidden h-4 w-4 rounded-full bg-[#A8D638] shadow-sm sm:block"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute right-[25%] bottom-6 hidden h-4 w-4 rounded-full bg-[#6BB2F5] shadow-sm sm:block"
                    />

                    <div className="relative z-10 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
                      {MAP_SYMBOLS.map((sym, idx) => {
                        const active = selectedSymbol.id === sym.id;
                        const capsuleColor =
                          SYMBOL_CAPSULE_STYLES[idx % SYMBOL_CAPSULE_STYLES.length];
                        return (
                          <motion.button
                            key={sym.id}
                            type="button"
                            whileHover={{ y: -6, scale: 1.03 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedSymbol(sym)}
                            className={`flex cursor-pointer flex-col items-center justify-between rounded-full border-4 px-3 py-6 text-center shadow-[0_12px_22px_rgba(32,90,130,0.12)] transition-all ${capsuleColor} ${
                              active
                                ? 'ring-4 ring-[#FF6B2C] ring-offset-2 ring-offset-[#EAF4FC]'
                                : ''
                            }`}
                          >
                            <div
                              className={`clay-icon-squircle mb-3 flex h-14 w-14 items-center justify-center rounded-full ${sym.color}`}
                            >
                              <SymbolClayGraphic id={sym.id} />
                            </div>
                            <div>
                              <p className="font-display text-sm font-bold leading-tight text-[#24201C]">
                                {sym.name}
                              </p>
                              <p className="mt-1 text-[10px] font-extrabold text-[#5C5349]">
                                {sym.category}
                              </p>
                            </div>
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 rounded-[22px] border-2 border-[#FFE69A] bg-[#FFFBEB] p-4">
                    <p className="font-display text-base font-bold text-[#24201C]">
                      {selectedSymbol.name}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#5C5349]">
                      {selectedSymbol.meaning}
                    </p>
                    <p className="mt-1 text-xs font-extrabold text-[#B86A00]">
                      {selectedSymbol.example}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'kompas' && (
              <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
                {/* Golden Clay Compass */}
                <div className="flex flex-col items-center md:col-span-5">
                  <div className="relative flex h-64 w-64 items-center justify-center rounded-full border-8 border-[#FFD53D] bg-gradient-to-br from-[#FFFDF5] to-[#E6F4FF] shadow-[0_16px_32px_rgba(184,125,0,0.22),inset_0_4px_10px_rgba(255,255,255,0.9)] sm:h-72 sm:w-72">
                    <motion.div
                      animate={{ rotate: selectedDir.angle }}
                      transition={{ type: 'spring', stiffness: 180, damping: 16 }}
                      className="pointer-events-none absolute flex h-36 w-8 flex-col items-center justify-between"
                    >
                      <div className="h-0 w-0 border-r-[11px] border-b-[66px] border-l-[11px] border-r-transparent border-b-[#FF5E3A] border-l-transparent drop-shadow" />
                      <div className="h-0 w-0 border-t-[66px] border-r-[11px] border-l-[11px] border-t-[#3A6B8F] border-r-transparent border-l-transparent" />
                    </motion.div>

                    <div className="z-10 h-6 w-6 rounded-full border-4 border-white bg-[#FFD53D] shadow-md" />

                    {COMPASS_DIRECTIONS.map((dir) => {
                      const rad = ((dir.angle - 90) * Math.PI) / 180;
                      const radius = 104;
                      const x = Math.cos(rad) * radius;
                      const y = Math.sin(rad) * radius;
                      const active = selectedDir.id === dir.id;
                      return (
                        <button
                          key={dir.id}
                          type="button"
                          onClick={() => setSelectedDir(dir)}
                          style={{ transform: `translate(${x}px, ${y}px)` }}
                          className={`absolute z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border-2 text-xs font-black shadow-sm transition-colors ${
                            active
                              ? 'border-[#24201C] bg-[#FF6B2C] text-white'
                              : 'border-white bg-white text-[#24201C] hover:bg-[#FFE69A]'
                          }`}
                        >
                          {dir.short}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Explanation */}
                <div className="md:col-span-7">
                  <span className="inline-block rounded-full bg-[#DFF1FF] px-3.5 py-1 text-xs font-extrabold text-[#16679A]">
                    Kompas Interaktif Pando
                  </span>
                  <h2 className="font-display mt-2 text-2xl font-bold text-[#24201C] sm:text-3xl">
                    Arah {selectedDir.name} ({selectedDir.short})
                  </h2>
                  <p className="mt-3 rounded-[22px] border-2 border-[#CBE6FA] bg-[#F4FAFF] p-4 text-sm font-semibold leading-relaxed text-[#2F4D66] sm:text-base">
                    {selectedDir.tip}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {COMPASS_DIRECTIONS.map((dir) => (
                      <button
                        key={dir.id}
                        type="button"
                        onClick={() => setSelectedDir(dir)}
                        className={`cursor-pointer rounded-full border-2 px-3.5 py-1.5 text-xs font-extrabold transition-all ${
                          selectedDir.id === dir.id
                            ? 'border-[#2096D4] bg-[#2096D4] text-white shadow-sm'
                            : 'border-[#EDE4D3] bg-white text-[#5C5349] hover:border-[#2096D4]'
                        }`}
                      >
                        {dir.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'keberagaman' && (
              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
                {/* Left: Playful Pill Selectors */}
                <div className="space-y-3.5 lg:col-span-5">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#24201C] sm:text-3xl">
                      Bhinneka Tunggal Ika
                    </h2>
                    <p className="mt-1 text-sm font-semibold text-[#5C5349]">
                      Berbeda-beda tetapi tetap satu! Klik topik di bawah untuk
                      melihat contohnya:
                    </p>
                  </div>

                  <div className="space-y-3 pt-1">
                    {KEBERAGAMAN_ITEMS.map((item) => {
                      const active = selectedDiversity.id === item.id;
                      return (
                        <motion.button
                          key={item.id}
                          type="button"
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={() => setSelectedDiversity(item)}
                          className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border-2 px-5 py-4 text-left shadow-sm transition-all ${
                            item.pillBg
                          } ${
                            active
                              ? 'border-[#FF6B2C] shadow-md'
                              : 'border-transparent opacity-85 hover:opacity-100'
                          }`}
                        >
                          <div>
                            <span className="text-[11px] font-bold uppercase tracking-wide text-[#5C5349]">
                              {item.badge}
                            </span>
                            <p className="mt-0.5 text-base font-extrabold tracking-tight text-[#24201C] sm:text-lg">
                              {item.title}
                            </p>
                          </div>
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-xs font-black shadow-xs transition-colors ${
                              active
                                ? 'bg-[#FF6B2C] text-white'
                                : 'bg-white text-[#5C5349]'
                            }`}
                          >
                            →
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Featured Photo Showcase */}
                <div className="lg:col-span-7">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedDiversity.id}
                      initial={{ opacity: 0, scale: 0.97, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97, y: -8 }}
                      transition={{ duration: 0.22 }}
                      className="relative overflow-hidden rounded-[32px] border-4 border-white bg-[#FAF6ED] p-4 shadow-lg sm:p-5"
                    >
                      <div className="relative overflow-hidden rounded-[24px] bg-[#EFE6D5]">
                        <img
                          src={selectedDiversity.image}
                          alt={selectedDiversity.alt}
                          className="h-56 w-full object-cover sm:h-64"
                        />
                        <span
                          className={`absolute top-3 left-3 rounded-full px-3.5 py-1 text-xs font-extrabold shadow-sm ${selectedDiversity.badgeBg}`}
                        >
                          {selectedDiversity.badge}
                        </span>
                      </div>

                      <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                        <div>
                          <h3 className="text-xl font-extrabold tracking-tight text-[#24201C] sm:text-2xl">
                            {selectedDiversity.title}
                          </h3>
                          <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#5C5349]">
                            {selectedDiversity.description}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {selectedDiversity.examples.map((ex) => (
                              <span
                                key={ex}
                                className="rounded-xl border border-[#E7DAC3] bg-white px-3 py-1 text-xs font-bold text-[#463F37]"
                              >
                                {ex}
                              </span>
                            ))}
                          </div>
                        </div>

                        <img
                          src={pandoImg}
                          alt="Pando"
                          className="hidden h-16 w-16 shrink-0 object-contain sm:block"
                        />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Quick Practice Box */}
        <div className="clay-card mt-8 rounded-[32px] border-4 border-white bg-[#F7F3FF] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#E8DCFF] px-3.5 py-1 text-xs font-extrabold text-[#6E3AD6]">
              Latihan Pemahaman Belajar
            </span>
            {!quizDone && (
              <span className="text-xs font-extrabold text-[#6E3AD6]">
                Soal {quizIdx + 1} / {BELAJAR_QUIZ.length} • Skor: {score}
              </span>
            )}
          </div>

          {quizDone ? (
            <div className="py-4 text-center">
              <h3 className="font-display text-2xl font-bold text-[#24201C]">
                Hebat! Latihan Selesai!
              </h3>
              <p className="mt-2 text-sm font-bold text-[#5C5349] sm:text-base">
                Kamu menjawab benar{' '}
                <span className="text-[#FF6B2C]">
                  {score} dari {BELAJAR_QUIZ.length}
                </span>{' '}
                soal latihan.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetQuiz}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#DFD0FA] bg-white px-5 py-2.5 text-sm font-extrabold text-[#24201C]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Ulangi Latihan</span>
                </button>
                <button
                  type="button"
                  onClick={onGoExplore}
                  className="clay-button inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF6B2C] px-6 py-2.5 text-sm font-extrabold text-white"
                >
                  <Compass className="h-4 w-4" />
                  <span>Mulai Jelajahi Peta!</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-4">
              <h3 className="font-display text-xl font-bold text-[#24201C] sm:text-2xl">
                {currentQuiz.question}
              </h3>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {currentQuiz.options.map((opt, idx) => {
                  const isCorrect = idx === currentQuiz.correctIndex;
                  const isChosen = chosenOpt === idx;
                  let btnStyle =
                    'border-[#DFD0FA] bg-white text-[#24201C] hover:border-[#9D6BFF]';

                  if (chosenOpt !== null) {
                    if (isCorrect) {
                      btnStyle = 'border-[#2FC27A] bg-[#E8FBF1] text-[#127343]';
                    } else if (isChosen) {
                      btnStyle = 'border-[#FF5E5E] bg-[#FFECEC] text-[#B82828]';
                    } else {
                      btnStyle = 'border-[#EDE4D3] bg-white/60 text-[#8D8275]';
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleChooseOpt(idx)}
                      className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 text-left text-sm font-extrabold transition-all ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {chosenOpt !== null && isCorrect && (
                        <CheckCircle2 className="h-5 w-5 text-[#2FC27A]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {chosenOpt !== null && (
                <div
                  className={`mt-4 flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center ${
                    isQuizCorrect
                      ? 'bg-[#E8FBF1] text-[#127343]'
                      : 'bg-[#FFF0EC] text-[#A83219]'
                  }`}
                >
                  <div className="flex items-center gap-3 text-sm font-bold">
                    <img
                      src={pandoImg}
                      alt="Pando"
                      className="h-11 w-11 shrink-0 object-contain"
                    />
                    <div>
                      <p className="font-extrabold">
                        {isQuizCorrect
                          ? 'Hebat, jawabanmu benar!'
                          : `Jawabanmu kurang tepat. Yang benar adalah "${currentQuiz.options[currentQuiz.correctIndex]}".`}
                      </p>
                      <p className="mt-0.5 font-semibold">
                        {currentQuiz.explanation}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextQuiz}
                    className="clay-button shrink-0 cursor-pointer rounded-full bg-[#9D6BFF] px-5 py-2.5 text-xs font-extrabold text-white sm:text-sm"
                  >
                    {quizIdx + 1 < BELAJAR_QUIZ.length
                      ? 'Soal Berikutnya'
                      : 'Lihat Hasil'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
