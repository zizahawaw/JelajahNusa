import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Compass,
  Loader2,
  Map as MapIcon,
  RefreshCw,
  RotateCcw,
  Users,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  api,
  type ApiArahKompas,
  type ApiKeberagamanItem,
  type ApiSimbolPeta,
  type ApiSoal,
} from '../../services/api';
import pandoImg from '../../assets/pando.png';
import petaIndonesiaImg from '../../assets/peta-indonesia.jpg';

interface BelajarPageProps {
  onBackHome: () => void;
  onGoExplore: () => void;
}

type BelajarTab = 'peta' | 'kompas' | 'keberagaman';

function SymbolClayGraphic({ kode }: { kode: string }) {
  return (
    <svg viewBox="0 0 64 64" className="h-10 w-10" fill="none">
      {kode.includes('gunung') && (
        <>
          <path d="M12 48L32 16L52 48H12Z" fill="#FFF4DF" />
          <path d="M25 27L32 16L39 27L35 25L32 28L29 25L25 27Z" fill="#FFD53D" />
        </>
      )}
      {kode.includes('sungai') && (
        <path
          d="M16 48C26 42 20 32 32 28C44 24 38 16 48 14"
          stroke="#FFF4DF"
          strokeWidth="8"
          strokeLinecap="round"
        />
      )}
      {kode.includes('ibukota') && (
        <>
          <circle cx="32" cy="32" r="18" fill="#FFF4DF" />
          <circle cx="32" cy="32" r="9" fill="#FF5E3A" />
        </>
      )}
      {kode.includes('hutan') && (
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

const SYMBOL_CARD_STYLES = [
  'bg-[#FFF6F2] border-[#F7D7C8]',
  'bg-[#F2F9FF] border-[#CBE6FA]',
  'bg-[#FFFBEB] border-[#F5E0A3]',
  'bg-[#F3FBF6] border-[#C9EED8]',
];

export function BelajarPage({ onBackHome, onGoExplore }: BelajarPageProps) {
  const [activeTab, setActiveTab] = useState<BelajarTab>('peta');
  const [simbolList, setSimbolList] = useState<ApiSimbolPeta[]>([]);
  const [kompasList, setKompasList] = useState<ApiArahKompas[]>([]);
  const [keberagamanList, setKeberagamanList] = useState<ApiKeberagamanItem[]>([]);
  const [quizList, setQuizList] = useState<ApiSoal[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selectedSymbol, setSelectedSymbol] = useState<ApiSimbolPeta | null>(null);
  const [selectedDir, setSelectedDir] = useState<ApiArahKompas | null>(null);
  const [selectedDiversity, setSelectedDiversity] =
    useState<ApiKeberagamanItem | null>(null);

  // Quick practice state (server-verified)
  const [quizIdx, setQuizIdx] = useState(0);
  const [chosenOpsiId, setChosenOpsiId] = useState<number | null>(null);
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<{
    benar: boolean;
    kunciOpsiId: number;
    penjelasan: string;
  } | null>(null);
  const [score, setScore] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const loadData = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await api.getBelajar();
      setSimbolList(res.simbolPeta);
      setKompasList(res.arahKompas);
      setKeberagamanList(res.keberagaman);
      setSelectedSymbol(res.simbolPeta[0] ?? null);
      setSelectedDir(res.arahKompas[0] ?? null);
      setSelectedDiversity(res.keberagaman[0] ?? null);

      if (res.kuis?.permainanId) {
        const soalRes = await api.getPermainanSoal(res.kuis.permainanId);
        setQuizList(soalRes.soal);
      } else {
        setQuizList([]);
      }
    } catch {
      setErrorMsg(
        'Gagal memuat materi belajar dari server backend. Pastikan server berjalan di http://localhost:3000.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
  }, []);

  const currentQuiz = quizList[quizIdx];

  const handleChooseOpt = async (opsiId: number) => {
    if (!currentQuiz || chosenOpsiId !== null || checking) return;
    setChosenOpsiId(opsiId);
    setChecking(true);
    try {
      const res = await api.cekSoalTamu(currentQuiz.id, opsiId);
      setFeedback(res);
      if (res.benar) {
        setScore((s) => s + 1);
      }
    } catch {
      setChosenOpsiId(null);
    } finally {
      setChecking(false);
    }
  };

  const handleNextQuiz = () => {
    if (!feedback) return;
    if (quizIdx + 1 < quizList.length) {
      setQuizIdx((i) => i + 1);
      setChosenOpsiId(null);
      setFeedback(null);
    } else {
      setQuizDone(true);
    }
  };

  const resetQuiz = () => {
    setQuizIdx(0);
    setChosenOpsiId(null);
    setFeedback(null);
    setScore(0);
    setQuizDone(false);
  };

  return (
    <section className="bg-cream-canvas flex-1 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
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

        {loading ? (
          <div className="flex items-center justify-center gap-2 py-20 text-sm font-bold text-[#62584D]">
            <Loader2 className="h-5 w-5 animate-spin text-[#FF6B2C]" />
            <span>Memuat ruang belajar dari server...</span>
          </div>
        ) : errorMsg ? (
          <div className="mx-auto mt-8 max-w-2xl text-center">
            <div className="rounded-[28px] border-3 border-[#F7C2B2] bg-[#FFF0EC] p-6">
              <AlertCircle className="mx-auto h-9 w-9 text-[#C84B0E]" />
              <p className="mt-3 text-sm font-bold text-[#A83219]">{errorMsg}</p>
              <button
                type="button"
                onClick={() => void loadData()}
                className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF6B2C] px-5 py-2.5 text-xs font-extrabold text-white"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Coba Lagi</span>
              </button>
            </div>
          </div>
        ) : (
          <>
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

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="clay-card mt-6 rounded-[34px] border-4 border-white bg-[#FFFEFA] p-6 sm:p-8"
              >
                {activeTab === 'peta' && selectedSymbol && (
                  <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                      <div className="relative overflow-hidden rounded-[24px] border-3 border-[#E7DAC3] bg-[#2E86C1] p-3 shadow-md">
                        <div className="relative overflow-hidden rounded-[18px]">
                          <img
                            src={petaIndonesiaImg}
                            alt="Contoh letak simbol pada peta Indonesia"
                            className="block h-auto w-full object-cover"
                          />

                          {selectedSymbol.mapMarker && (
                            <motion.div
                              key={selectedSymbol.kode}
                              initial={{ opacity: 0, scale: 0.7, y: 8 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                              style={{
                                left: selectedSymbol.mapMarker.left,
                                top: selectedSymbol.mapMarker.top,
                              }}
                              className="absolute z-20 -translate-x-1/2 -translate-y-full"
                            >
                              <div className="whitespace-nowrap rounded-full border-2 border-white bg-[#24201C] px-3 py-1 text-[11px] font-extrabold text-white shadow-lg">
                                {selectedSymbol.mapMarker.label}
                              </div>
                            </motion.div>
                          )}
                        </div>
                        <p className="mt-2.5 text-center text-xs font-bold text-white/95">
                          Contoh letak simbol pada peta Indonesia
                        </p>
                      </div>
                    </div>

                    <div className="lg:col-span-7">
                      <h2 className="font-display text-2xl font-bold text-[#24201C]">
                        Mengenal Simbol pada Peta
                      </h2>
                      <p className="mt-1 text-sm font-semibold text-[#5C5349]">
                        Simbol peta adalah tanda kecil yang mewakili keadaan nyata di
                        bumi. Klik simbol di bawah untuk melihat contohnya:
                      </p>

                      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {simbolList.map((sym, idx) => {
                          const active = selectedSymbol.id === sym.id;
                          const cardStyle =
                            SYMBOL_CARD_STYLES[idx % SYMBOL_CARD_STYLES.length];
                          return (
                            <motion.button
                              key={sym.kode}
                              type="button"
                              whileHover={{ y: -2 }}
                              whileTap={{ scale: 0.98 }}
                              onClick={() => setSelectedSymbol(sym)}
                              className={`flex cursor-pointer items-center gap-3.5 rounded-2xl border-2 p-3.5 text-left transition-all ${cardStyle} ${
                                active
                                  ? 'border-[#FF6B2C] shadow-md'
                                  : 'opacity-90 hover:opacity-100'
                              }`}
                            >
                              <div
                                className={`clay-icon-squircle flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${sym.color}`}
                              >
                                <SymbolClayGraphic kode={sym.kode} />
                              </div>
                              <div>
                                <p className="text-sm font-extrabold text-[#24201C]">
                                  {sym.name}
                                </p>
                                <p className="mt-0.5 text-xs font-bold text-[#62584D]">
                                  {sym.category}
                                </p>
                              </div>
                            </motion.button>
                          );
                        })}
                      </div>

                      <div className="mt-4 rounded-2xl border-2 border-[#EFE6D5] bg-[#FAF6ED] p-4">
                        <p className="text-sm font-extrabold text-[#24201C]">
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

                {activeTab === 'kompas' && selectedDir && (
                  <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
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

                        {kompasList.map((dir) => {
                          const rad = ((dir.angle - 90) * Math.PI) / 180;
                          const radius = 104;
                          const x = Math.cos(rad) * radius;
                          const y = Math.sin(rad) * radius;
                          const active = selectedDir.id === dir.id;
                          return (
                            <button
                              key={dir.kode}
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
                        {kompasList.map((dir) => (
                          <button
                            key={dir.kode}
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

                {activeTab === 'keberagaman' && selectedDiversity && (
                  <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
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
                        {keberagamanList.map((item) => {
                          const active = selectedDiversity.id === item.id;
                          return (
                            <motion.button
                              key={item.kode}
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

                    <div className="lg:col-span-7">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={selectedDiversity.kode}
                          initial={{ opacity: 0, scale: 0.97, y: 8 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.97, y: -8 }}
                          transition={{ duration: 0.22 }}
                          className="relative overflow-hidden rounded-[32px] border-4 border-white bg-[#FAF6ED] p-4 shadow-lg sm:p-5"
                        >
                          <div className="relative overflow-hidden rounded-[24px] bg-[#EFE6D5]">
                            {selectedDiversity.image && (
                              <img
                                src={selectedDiversity.image}
                                alt={selectedDiversity.alt}
                                className="h-56 w-full object-cover sm:h-64"
                              />
                            )}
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

            {quizList.length > 0 && (
              <div className="clay-card mt-8 rounded-[32px] border-4 border-white bg-[#F7F3FF] p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#E8DCFF] px-3.5 py-1 text-xs font-extrabold text-[#6E3AD6]">
                    Latihan Pemahaman Belajar
                  </span>
                  {!quizDone && (
                    <span className="text-xs font-extrabold text-[#6E3AD6]">
                      Soal {quizIdx + 1} / {quizList.length} • Skor: {score}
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
                        {score} dari {quizList.length}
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
                ) : currentQuiz ? (
                  <div className="mt-4">
                    <h3 className="font-display text-xl font-bold text-[#24201C] sm:text-2xl">
                      {currentQuiz.pertanyaan}
                    </h3>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {currentQuiz.opsi.map((opt) => {
                        const isCorrect = feedback?.kunciOpsiId === opt.id;
                        const isChosen = chosenOpsiId === opt.id;
                        let btnStyle =
                          'border-[#DFD0FA] bg-white text-[#24201C] hover:border-[#9D6BFF]';

                        if (feedback) {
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
                            key={opt.id}
                            type="button"
                            disabled={checking || Boolean(feedback)}
                            onClick={() => void handleChooseOpt(opt.id)}
                            className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 text-left text-sm font-extrabold transition-all ${btnStyle}`}
                          >
                            <span>{opt.teks}</span>
                            {feedback && isCorrect && (
                              <CheckCircle2 className="h-5 w-5 text-[#2FC27A]" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {feedback && (
                      <div
                        className={`mt-4 flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center ${
                          feedback.benar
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
                              {feedback.benar
                                ? 'Hebat, jawabanmu benar!'
                                : 'Jawabanmu kurang tepat, yuk baca penjelasannya.'}
                            </p>
                            <p className="mt-0.5 font-semibold">
                              {feedback.penjelasan}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={handleNextQuiz}
                          className="clay-button shrink-0 cursor-pointer rounded-full bg-[#9D6BFF] px-5 py-2.5 text-xs font-extrabold text-white sm:text-sm"
                        >
                          {quizIdx + 1 < quizList.length
                            ? 'Soal Berikutnya'
                            : 'Lihat Hasil'}
                        </button>
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
