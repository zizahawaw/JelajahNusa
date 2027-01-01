import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  Flame,
  Footprints,
  Gamepad2,
  Gift,
  Heart,
  HelpCircle,
  Home,
  MapPin,
  Play,
  RotateCcw,
  Star,
  Trophy,
  Utensils,
  Zap,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FOOD_MATCH_PAIRS,
  HOUSE_GAME_QUESTIONS,
  KUIS_SHOW_QUESTIONS,
  MAP_FIND_ROUNDS,
  type GameModeId,
} from '../../data/permainanData';
import {
  computeUnlockedBadges,
  loadExploreProgress,
  saveExploreProgress,
} from '../../data/exploreData';
import petaIndonesiaImg from '../../assets/peta-indonesia.jpg';
import pandoImg from '../../assets/pando.png';

interface PermainanPageProps {
  onBackHome: () => void;
  onGoExplore: () => void;
}

const GAME_MODES: {
  id: GameModeId;
  stageNum: number;
  title: string;
  subtitle: string;
  rewardText: string;
  icon: typeof Home;
  roofColor: string;
  stripeColor: string;
  cardBg: string;
  badgeBg: string;
  btnBg: string;
  mapX: string;
  mapY: string;
}[] = [
  {
    id: 'rumah',
    stageNum: 1,
    title: 'Pos Rumah Adat',
    subtitle: 'Tebak nama rumah adat Indonesia dari foto asli.',
    rewardText: '+10 Poin/Soal • +20 Bonus',
    icon: Home,
    roofColor: '#FF6B2C',
    stripeColor: '#FFE0D3',
    cardBg: 'bg-[#FFF8F4]',
    badgeBg: 'bg-[#FFE6DB] text-[#C84B0E]',
    btnBg: 'bg-[#FF6B2C] hover:bg-[#E8581C]',
    mapX: '16%',
    mapY: '68%',
  },
  {
    id: 'makanan',
    stageNum: 2,
    title: 'Kedai Kuliner',
    subtitle: 'Pasangkan makanan khas lezat dengan daerah asalnya.',
    rewardText: '+10 Poin/Pasang • +20 Bonus',
    icon: Utensils,
    roofColor: '#22A866',
    stripeColor: '#D6F5E5',
    cardBg: 'bg-[#F4FFF8]',
    badgeBg: 'bg-[#DCF7E6] text-[#15844E]',
    btnBg: 'bg-[#22A866] hover:bg-[#1B8E55]',
    mapX: '39%',
    mapY: '36%',
  },
  {
    id: 'peta',
    stageNum: 3,
    title: 'Menara Peta',
    subtitle: 'Cari dan klik langsung pulau yang diminta di peta.',
    rewardText: '+10 Poin/Misi • +20 Bonus',
    icon: MapPin,
    roofColor: '#2096D4',
    stripeColor: '#D4EEFF',
    cardBg: 'bg-[#F2FAFF]',
    badgeBg: 'bg-[#DFF1FF] text-[#16679A]',
    btnBg: 'bg-[#2096D4] hover:bg-[#187FB5]',
    mapX: '63%',
    mapY: '66%',
  },
  {
    id: 'kuis',
    stageNum: 4,
    title: 'Panggung Kuis',
    subtitle: 'Jawab tantangan dengan 3 nyawa & petunjuk Pando.',
    rewardText: '+10 Poin/Soal • Badge Juara',
    icon: Trophy,
    roofColor: '#8650F2',
    stripeColor: '#E9DDFF',
    cardBg: 'bg-[#F8F4FF]',
    badgeBg: 'bg-[#ECE0FF] text-[#6E3AD6]',
    btnBg: 'bg-[#8650F2] hover:bg-[#713CE0]',
    mapX: '84%',
    mapY: '34%',
  },
];

const MAP_SPOTS = [
  { id: 'sumatra', label: 'Sumatra', x: '15%', y: '51%', w: '20%', h: '38%' },
  { id: 'jawa', label: 'Jawa', x: '34%', y: '79%', w: '22%', h: '14%' },
  { id: 'kalimantan', label: 'Kalimantan', x: '41%', y: '45%', w: '20%', h: '34%' },
  { id: 'sulawesi', label: 'Sulawesi', x: '57%', y: '51%', w: '16%', h: '32%' },
  { id: 'balinusra', label: 'Bali & Nusra', x: '55%', y: '84%', w: '20%', h: '14%' },
  { id: 'maluku', label: 'Maluku', x: '73%', y: '53%', w: '13%', h: '28%' },
  { id: 'papua', label: 'Papua', x: '89%', y: '62%', w: '18%', h: '32%' },
];

export function PermainanPage({ onBackHome, onGoExplore }: PermainanPageProps) {
  const [activeGame, setActiveGame] = useState<GameModeId>('rumah');
  const [isPlaying, setIsPlaying] = useState(false);
  const [completedModes, setCompletedModes] = useState<GameModeId[]>([]);
  const [totalXp, setTotalXp] = useState(() => loadExploreProgress().xp);
  const [totalStars, setTotalStars] = useState(() => loadExploreProgress().stars);

  // Shared game HUD states
  const [roundIdx, setRoundIdx] = useState(0);
  const [chosenIdx, setChosenIdx] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [showHint, setShowHint] = useState(false);
  const [gameScore, setGameScore] = useState(0);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  // Food Matching Game states
  const [selectedFoodId, setSelectedFoodId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [matchFeedback, setMatchFeedback] = useState<string | null>(null);

  // Map Find Game states
  const [clickedSpotId, setClickedSpotId] = useState<string | null>(null);

  // Quizizz-style 15s countdown timer for 'kuis' mode
  const QUESTION_TIME = 15;
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [lastSpeedBonus, setLastSpeedBonus] = useState(0);

  const completionPercent = Math.round(
    (completedModes.length / GAME_MODES.length) * 100
  );

  const awardPoints = (
    modeId: GameModeId,
    pts: number,
    starsEarned: number,
    isPerfect = false
  ) => {
    const prog = loadExploreProgress();
    const next = {
      ...prog,
      xp: prog.xp + pts,
      stars: prog.stars + starsEarned,
      perfectQuizCount: prog.perfectQuizCount + (isPerfect ? 1 : 0),
    };
    next.unlockedBadges = computeUnlockedBadges(next);
    saveExploreProgress(next);
    setTotalXp(next.xp);
    setTotalStars(next.stars);
    setCompletedModes((prev) =>
      prev.includes(modeId) ? prev : [...prev, modeId]
    );
  };

  const resetGameStates = () => {
    setRoundIdx(0);
    setChosenIdx(null);
    setStreak(0);
    setHearts(3);
    setShowHint(false);
    setGameScore(0);
    setCorrectTotal(0);
    setFinished(false);
    setSelectedFoodId(null);
    setMatchedIds([]);
    setMatchFeedback(null);
    setClickedSpotId(null);
    setTimeLeft(QUESTION_TIME);
    setLastSpeedBonus(0);
  };

  const startMode = (mode: GameModeId) => {
    setActiveGame(mode);
    resetGameStates();
    setIsPlaying(true);
    window.setTimeout(() => {
      document
        .getElementById('arena-bermain')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  // --- Game 1: Tebak Rumah Adat ---
  const houseQ = HOUSE_GAME_QUESTIONS[roundIdx] ?? HOUSE_GAME_QUESTIONS[0];
  const handleHouseAnswer = (idx: number) => {
    if (chosenIdx !== null) return;
    setChosenIdx(idx);
    if (idx === houseQ.correctIndex) {
      const gained = 10 + streak * 5;
      setGameScore((s) => s + gained);
      setCorrectTotal((c) => c + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };
  const handleNextHouse = () => {
    if (roundIdx + 1 < HOUSE_GAME_QUESTIONS.length) {
      setRoundIdx((i) => i + 1);
      setChosenIdx(null);
    } else {
      const finalPts = gameScore + 20;
      setGameScore(finalPts);
      awardPoints(
        'rumah',
        finalPts,
        Math.max(1, correctTotal),
        correctTotal === HOUSE_GAME_QUESTIONS.length
      );
      setFinished(true);
    }
  };

  // --- Game 2: Cocokkan Makanan ---
  const shuffledRegions = [
    FOOD_MATCH_PAIRS[2],
    FOOD_MATCH_PAIRS[0],
    FOOD_MATCH_PAIRS[4],
    FOOD_MATCH_PAIRS[1],
    FOOD_MATCH_PAIRS[3],
  ];

  const handleSelectRegionForFood = (pairId: string) => {
    if (!selectedFoodId || matchedIds.includes(pairId)) return;
    if (selectedFoodId === pairId) {
      const nextMatched = [...matchedIds, pairId];
      setMatchedIds(nextMatched);
      setSelectedFoodId(null);
      setGameScore((s) => s + 10);
      setCorrectTotal((c) => c + 1);
      setStreak((st) => st + 1);
      const pair = FOOD_MATCH_PAIRS.find((p) => p.id === pairId);
      setMatchFeedback(`Cocok! ${pair?.food} berasal dari ${pair?.region}!`);

      if (nextMatched.length === FOOD_MATCH_PAIRS.length) {
        const finalPts = gameScore + 10 + 20;
        setGameScore(finalPts);
        awardPoints('makanan', finalPts, 3, true);
        window.setTimeout(() => setFinished(true), 750);
      }
    } else {
      setStreak(0);
      setMatchFeedback('Kurang tepat, coba pasangkan dengan daerah lain ya!');
    }
  };

  // --- Game 3: Temukan Pulau di Peta ---
  const mapRound = MAP_FIND_ROUNDS[roundIdx] ?? MAP_FIND_ROUNDS[0];
  const handleMapSpotClick = (spotId: string) => {
    if (clickedSpotId !== null) return;
    setClickedSpotId(spotId);
    if (spotId === mapRound.targetRegionId) {
      setGameScore((s) => s + 10);
      setCorrectTotal((c) => c + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };
  const handleNextMapRound = () => {
    if (roundIdx + 1 < MAP_FIND_ROUNDS.length) {
      setRoundIdx((i) => i + 1);
      setClickedSpotId(null);
    } else {
      const finalPts = gameScore + 20;
      setGameScore(finalPts);
      awardPoints(
        'peta',
        finalPts,
        Math.max(1, correctTotal),
        correctTotal === MAP_FIND_ROUNDS.length
      );
      setFinished(true);
    }
  };

  // --- Game 4: Kuis Nusantara (Quizizz-style Timed Speed Quiz) ---
  const kuisQ = KUIS_SHOW_QUESTIONS[roundIdx] ?? KUIS_SHOW_QUESTIONS[0];

  useEffect(() => {
    if (activeGame !== 'kuis' || finished || chosenIdx !== null) return;
    if (timeLeft <= 0) {
      const timeoutId = window.setTimeout(() => {
        setChosenIdx(-1);
        setStreak(0);
        setHearts((h) => Math.max(0, h - 1));
        setLastSpeedBonus(0);
      }, 0);
      return () => window.clearTimeout(timeoutId);
    }
    const interval = window.setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeGame, finished, chosenIdx, timeLeft]);

  const handleKuisAnswer = (idx: number) => {
    if (chosenIdx !== null) return;
    setChosenIdx(idx);
    if (idx === kuisQ.correctIndex) {
      const speedBonus = Math.max(2, timeLeft);
      setLastSpeedBonus(speedBonus);
      setGameScore((s) => s + 10 + speedBonus);
      setCorrectTotal((c) => c + 1);
      setStreak((st) => st + 1);
    } else {
      setLastSpeedBonus(0);
      setStreak(0);
      setHearts((h) => Math.max(0, h - 1));
    }
  };
  const handleNextKuis = () => {
    if (hearts <= 0 || roundIdx + 1 >= KUIS_SHOW_QUESTIONS.length) {
      const bonus = hearts > 0 ? 20 : 5;
      const finalPts = gameScore + bonus;
      setGameScore(finalPts);
      awardPoints(
        'kuis',
        finalPts,
        Math.max(1, correctTotal),
        correctTotal === KUIS_SHOW_QUESTIONS.length
      );
      setFinished(true);
    } else {
      setRoundIdx((i) => i + 1);
      setChosenIdx(null);
      setShowHint(false);
      setTimeLeft(QUESTION_TIME);
      setLastSpeedBonus(0);
    }
  };

  return (
    <section className="bg-cream-canvas flex-1 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Bar + Live Score HUD */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#463F37] shadow-sm hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex items-center gap-1.5 rounded-full border-2 border-[#FFE69A] bg-[#FFFBEB] px-3.5 py-1.5 text-xs font-extrabold text-[#7A5000]">
              <Zap className="h-4 w-4 text-[#E59B00]" />
              <span>{totalXp} Poin</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border-2 border-[#F5DDD3] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#B84C10]">
              <Star className="h-4 w-4 fill-[#FFD53D] text-[#E59B00]" />
              <span>{totalStars} Bintang</span>
            </div>
            <button
              type="button"
              onClick={onGoExplore}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full bg-[#FF6B2C] px-4 py-1.5 text-xs font-extrabold text-white shadow-xs sm:inline-flex"
            >
              <Compass className="h-3.5 w-3.5" />
              <span>Peta Jelajah</span>
            </button>
          </div>
        </div>

        {/* PART 1: Peta Perjalanan Bermain (inspired by Journey Trail Reference) */}
        <div className="clay-card relative overflow-hidden rounded-[36px] border-4 border-white bg-gradient-to-br from-[#D7EFFF] via-[#EAF6FF] to-[#E6F8E2] p-5 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left Sidebar HUD: % Total Progress + Pando */}
            <div className="flex flex-col items-center justify-between gap-4 rounded-[28px] border-3 border-white bg-white/85 p-5 text-center shadow-sm lg:col-span-3">
              <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full border-6 border-[#85C9FF] bg-[#F2FAFF] shadow-inner">
                <span className="font-display text-2xl font-bold text-[#1B6CA8]">
                  {completionPercent}%
                </span>
                <span className="text-[10px] font-extrabold text-[#5A89AD]">
                  Selesai
                </span>
              </div>

              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#E8DCFF] px-3 py-0.5 text-[11px] font-extrabold text-[#6E3AD6]">
                  <Gamepad2 className="h-3 w-3" />
                  <span>Peta Permainan</span>
                </span>
                <h1 className="font-display mt-1.5 text-xl font-bold text-[#24201C]">
                  Arena Pando
                </h1>
              </div>

              <motion.img
                src={pandoImg}
                alt="Pando pemandu permainan"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="h-24 w-24 object-contain"
              />
            </div>

            {/* Right: Illustrated Trail Map with 4 Pos Nodes */}
            <div className="relative min-h-[260px] overflow-hidden rounded-[28px] border-4 border-white bg-gradient-to-b from-[#FAF5E6] via-[#F2F9E8] to-[#DDF2DC] p-4 shadow-inner lg:col-span-9">
              {/* Soft green clay island shapes */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 h-44 w-56 rounded-full bg-[#B9E89C]/55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-12 h-48 w-64 rounded-full bg-[#A5DF87]/55"
              />

              {/* Curved dashed footprint trail connecting the 4 stages */}
              <svg
                aria-hidden="true"
                viewBox="0 0 800 260"
                className="pointer-events-none absolute inset-0 hidden h-full w-full sm:block"
                fill="none"
              >
                <path
                  d="M 130 180 C 210 180, 230 95, 315 95 C 400 95, 420 175, 505 175 C 590 175, 610 90, 675 90"
                  stroke="#9AC996"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="10 12"
                />
              </svg>

              {/* 4 Interactive Pos Nodes on the Map */}
              <div className="relative z-10 grid grid-cols-2 gap-4 sm:block sm:h-[230px]">
                {GAME_MODES.map((m) => {
                  const Icon = m.icon;
                  const done = completedModes.includes(m.id);
                  const active = activeGame === m.id;
                  return (
                    <motion.button
                      key={m.id}
                      type="button"
                      whileHover={{ y: -5, scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => startMode(m.id)}
                      style={{ left: m.mapX, top: m.mapY }}
                      className="flex cursor-pointer flex-col items-center sm:absolute sm:-translate-x-1/2 sm:-translate-y-1/2"
                    >
                      <div className="relative">
                        <div
                          style={{ backgroundColor: m.roofColor }}
                          className={`clay-icon-squircle flex h-16 w-16 items-center justify-center rounded-[22px] border-4 border-white text-white shadow-lg transition-all ${
                            active ? 'ring-4 ring-[#FFD53D]' : ''
                          }`}
                        >
                          <Icon className="h-7 w-7" />
                        </div>
                        {done && (
                          <span className="absolute -top-1.5 -right-1.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#2FC27A] text-white shadow-sm">
                            <Check className="h-3.5 w-3.5 stroke-[3]" />
                          </span>
                        )}
                      </div>

                      <div
                        className={`mt-2 rounded-full border-2 border-white px-3 py-1 text-[11px] font-extrabold shadow-sm ${
                          done
                            ? 'bg-[#64C4FA] text-white'
                            : active
                              ? 'bg-[#24201C] text-white'
                              : 'bg-white text-[#463F37]'
                        }`}
                      >
                        {done ? '100% • ' : ''}
                        {m.title}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              <div className="relative z-10 mt-3 flex items-center justify-center gap-1.5 text-xs font-extrabold text-[#3E6B47] sm:mt-0">
                <Footprints className="h-3.5 w-3.5" />
                <span>Pilih pos di peta atau kartu toko di bawah untuk bermain!</span>
              </div>
            </div>
          </div>
        </div>

        {/* PART 2: Cozy Pastel Striped-Awning Shop Cards (matching reference) */}
        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GAME_MODES.map((m) => {
            const Icon = m.icon;
            const done = completedModes.includes(m.id);
            const active = activeGame === m.id && isPlaying;

            return (
              <motion.article
                key={m.id}
                whileHover={{ y: -6 }}
                className={`relative mt-6 flex flex-col rounded-[26px] border-3 border-white bg-gradient-to-b from-[#EAF3FC] to-[#F7FAFF] shadow-[0_14px_28px_rgba(45,62,102,0.12)] ${
                  active ? 'ring-4 ring-[#85C9FF]' : ''
                }`}
              >
                {/* Cute 3D Icon perched ON TOP of the awning roof */}
                <div className="relative z-10 -mt-7 flex justify-center">
                  <div
                    style={{ backgroundColor: m.roofColor }}
                    className="clay-icon-squircle flex h-14 w-14 items-center justify-center rounded-2xl border-3 border-white text-white shadow-md"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                {/* Awning Title Sign */}
                <div className="mt-2 px-4 text-center">
                  <div
                    style={{ backgroundColor: m.roofColor }}
                    className="rounded-t-2xl py-2 text-white shadow-xs"
                  >
                    <h2 className="font-display text-base font-bold tracking-wide">
                      {m.title}
                    </h2>
                  </div>
                  {/* Striped Awning Scallops */}
                  <div className="flex h-3 w-full">
                    {Array.from({ length: 8 }).map((_, idx) => (
                      <div
                        key={idx}
                        style={{
                          backgroundColor:
                            idx % 2 === 0 ? m.roofColor : '#FFFFFF',
                        }}
                        className="h-full flex-1 rounded-b-full shadow-xs"
                      />
                    ))}
                  </div>
                </div>

                {/* Soft Pastel Inner Content */}
                <div className="flex flex-1 flex-col justify-between p-4 text-center">
                  <div className="space-y-2.5">
                    <div className="rounded-2xl bg-white/85 p-3 shadow-xs">
                      <span className="inline-block rounded-full bg-[#FFE69A] px-2.5 py-0.5 text-[10px] font-extrabold text-[#7A5000]">
                        {done ? 'Selesai 100%' : `Misi Pos ${m.stageNum}`}
                      </span>
                      <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#4E5B73]">
                        {m.subtitle}
                      </p>
                    </div>

                    {/* Reward Preview Strip */}
                    <div className="rounded-2xl bg-white/85 p-2.5 shadow-xs">
                      <span className="inline-block rounded-full bg-[#FFF2C6] px-2.5 py-0.5 text-[10px] font-extrabold text-[#8A5D00]">
                        Hadiah Misi
                      </span>
                      <p className="mt-1 text-[11px] font-extrabold text-[#3B4861]">
                        {m.rewardText}
                      </p>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.96 }}
                    onClick={() => startMode(m.id)}
                    className="mt-4 flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-b from-[#6CC4FA] to-[#469EE8] px-4 py-2.5 text-xs font-extrabold text-white shadow-[0_4px_0_#2F7DC2] transition-all hover:brightness-105"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{active ? 'Sedang Main' : 'Mulai Main'}</span>
                  </motion.button>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* PART 3: Active Playable Game Stage (Unified JelajahNusa Cream & Pastel Palette) */}
        <div
          id="arena-bermain"
          className="clay-card relative mt-8 overflow-hidden rounded-[34px] border-4 border-white bg-gradient-to-b from-[#FFFDF7] via-[#FAF6ED] to-[#FFF4D6] p-5 text-[#24201C] sm:p-8"
        >
          {/* Game HUD Bar */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#FFE69A] px-4 py-1.5 text-xs font-extrabold text-[#7A5000]">
                Skor Ronde: {gameScore}
              </span>
              {streak >= 2 && (
                <motion.span
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="inline-flex items-center gap-1 rounded-full bg-[#FFD53D] px-3.5 py-1.5 text-xs font-extrabold text-[#24201C]"
                >
                  <Flame className="h-3.5 w-3.5 text-[#FF6B2C]" />
                  <span>Combo {streak}x!</span>
                </motion.span>
              )}
            </div>

            <div className="flex items-center gap-3">
              {activeGame === 'kuis' && (
                <div className="flex items-center gap-1" aria-label="Nyawa">
                  {[0, 1, 2].map((i) => (
                    <Heart
                      key={i}
                      className={`h-5 w-5 transition-all ${
                        i < hearts
                          ? 'fill-[#FF5E5E] text-[#FF5E5E]'
                          : 'text-[#E0D6C6]'
                      }`}
                    />
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={resetGameStates}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E7DAC3] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#5C5349] shadow-xs hover:border-[#FF6B2C] hover:text-[#FF6B2C]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Ulangi</span>
              </button>
            </div>
          </div>

          {/* Inner Cream-White Board */}
          <div className="relative rounded-[28px] border-3 border-white bg-[#FFFEFA] p-5 pt-8 text-[#24201C] shadow-md sm:p-7 sm:pt-9">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-white bg-[#FFE69A] px-5 py-1 text-xs font-extrabold tracking-wider text-[#7A5000] shadow-sm">
              {GAME_MODES.find((g) => g.id === activeGame)?.title.toUpperCase()}
            </div>

          {finished ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-4 text-center"
            >
              <div className="mx-auto max-w-md rounded-[26px] border-3 border-[#EFE6D5] bg-[#FAF6ED] p-6 text-[#24201C] shadow-sm">
                <span className="inline-block rounded-full bg-[#FFE69A] px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-[#7A5000]">
                  {hearts === 0 ? 'Selesai!' : 'Misi Selesai!'}
                </span>
                <div className="mx-auto mt-3 flex h-20 w-20 items-center justify-center rounded-3xl bg-[#2FC27A] text-white shadow-md">
                  {hearts === 0 ? (
                    <Trophy className="h-10 w-10" />
                  ) : (
                    <Gift className="h-10 w-10" />
                  )}
                </div>
                <h2 className="font-display mt-3 text-2xl font-bold text-[#24201C] sm:text-3xl">
                  {hearts === 0 ? 'Coba Lagi Yuk!' : 'Luar Biasa, Kamu Menang!'}
                </h2>
                <p className="mt-1.5 text-sm font-bold text-[#5C5349] sm:text-base">
                  Kamu mengumpulkan{' '}
                  <span className="text-[#FF6B2C]">+{gameScore} poin</span> di
                  pos ini!
                </p>

                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={resetGameStates}
                    className="clay-button inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF6B2C] px-6 py-3 text-sm font-extrabold text-white"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Main Lagi</span>
                  </button>
                  <button
                    type="button"
                    onClick={onGoExplore}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-5 py-3 text-sm font-extrabold text-[#24201C]"
                  >
                    <Compass className="h-4 w-4" />
                    <span>Jelajah</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <AnimatePresence mode="wait">
              {activeGame === 'rumah' && (
                <motion.div
                  key={`rumah-${roundIdx}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="grid grid-cols-1 items-center gap-6 md:grid-cols-12"
                >
                  <div className="md:col-span-5">
                    <div className="overflow-hidden rounded-[26px] border-4 border-[#EFE6D5] bg-[#FAF6ED] shadow-md">
                      <img
                        src={houseQ.image}
                        alt="Tebak rumah adat"
                        className="h-56 w-full object-cover sm:h-64"
                      />
                      <div className="bg-white px-4 py-2.5 text-xs font-extrabold text-[#62584D]">
                        Petunjuk Daerah: {houseQ.regionHint}
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-7">
                    <span className="text-xs font-extrabold text-[#FF6B2C]">
                      Ronde {roundIdx + 1} / {HOUSE_GAME_QUESTIONS.length}
                    </span>
                    <h2 className="font-display mt-1 text-2xl font-bold text-[#24201C]">
                      {houseQ.question}
                    </h2>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {houseQ.options.map((opt, idx) => {
                        const pastelThemes = [
                          'from-[#E9E4FF] to-[#D8D0FA] border-[#C9BEF7]',
                          'from-[#DFF5F2] to-[#C6EAE4] border-[#B2E0D8]',
                          'from-[#FFEBE4] to-[#FFD6C9] border-[#F7C2B2]',
                          'from-[#FFF4D6] to-[#FFE5A8] border-[#F5D68E]',
                        ];
                        const isCorrect = idx === houseQ.correctIndex;
                        const isChosen = chosenIdx === idx;
                        let cls = `bg-gradient-to-br ${pastelThemes[idx % pastelThemes.length]} text-[#282B4A] shadow-sm`;
                        if (chosenIdx !== null) {
                          if (isCorrect)
                            cls =
                              'bg-gradient-to-br from-[#DDF9EA] to-[#BCEFD3] border-[#22A866] text-[#127343]';
                          else if (isChosen)
                            cls =
                              'bg-gradient-to-br from-[#FFE5E5] to-[#FFC9C9] border-[#E04343] text-[#B82828]';
                          else cls = 'border-[#DCE0E8] bg-[#EAECEF] text-[#7A7065] opacity-55';
                        }
                        return (
                          <motion.button
                            key={opt}
                            type="button"
                            whileHover={chosenIdx === null ? { y: -2, scale: 1.02 } : {}}
                            whileTap={chosenIdx === null ? { scale: 0.98 } : {}}
                            onClick={() => handleHouseAnswer(idx)}
                            className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-extrabold transition-all ${cls}`}
                          >
                            <span>{opt}</span>
                            {chosenIdx !== null && isCorrect && (
                              <CheckCircle2 className="h-5 w-5 text-[#15844E]" />
                            )}
                          </motion.button>
                        );
                      })}
                    </div>

                    {chosenIdx !== null && (
                      <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl bg-[#FFF8E3] p-4 sm:flex-row sm:items-center">
                        <p className="text-xs font-bold text-[#5C4A14] sm:text-sm">
                          {chosenIdx === houseQ.correctIndex
                            ? 'Benar! '
                            : `Kurang tepat, yang benar ${houseQ.options[houseQ.correctIndex]}. `}
                          {houseQ.explanation}
                        </p>
                        <button
                          type="button"
                          onClick={handleNextHouse}
                          className="clay-button shrink-0 cursor-pointer rounded-full bg-[#FF6B2C] px-5 py-2.5 text-xs font-extrabold text-white"
                        >
                          {roundIdx + 1 < HOUSE_GAME_QUESTIONS.length
                            ? 'Lanjut'
                            : 'Selesai'}
                        </button>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}

              {activeGame === 'makanan' && (
                <motion.div
                  key="makanan"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#24201C]">
                        Pasangkan Makanan Khas dengan Daerahnya!
                      </h2>
                      <p className="text-sm font-semibold text-[#5C5349]">
                        1. Klik gambar makanan di kiri → 2. Klik daerah asalnya di
                        kanan.
                      </p>
                    </div>
                    <span className="rounded-full bg-[#DCF7E6] px-3.5 py-1 text-xs font-extrabold text-[#167A45]">
                      Terpasang: {matchedIds.length} / {FOOD_MATCH_PAIRS.length}
                    </span>
                  </div>

                  {matchFeedback && (
                    <div className="mb-4 rounded-2xl bg-[#FFF8E3] px-4 py-2.5 text-xs font-extrabold text-[#7A5000] sm:text-sm">
                      {matchFeedback}
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <div className="space-y-2.5">
                      {FOOD_MATCH_PAIRS.map((pair) => {
                        const matched = matchedIds.includes(pair.id);
                        const selected = selectedFoodId === pair.id;
                        return (
                          <button
                            key={pair.id}
                            type="button"
                            disabled={matched}
                            onClick={() => setSelectedFoodId(pair.id)}
                            className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition-all ${
                              matched
                                ? 'border-[#2FC27A] bg-[#E8FBF1] opacity-70'
                                : selected
                                  ? 'border-[#FF6B2C] bg-[#FFF5EE] shadow-md'
                                  : 'border-[#EFE6D5] bg-white hover:border-[#22A866]'
                            }`}
                          >
                            <img
                              src={pair.image}
                              alt={pair.food}
                              className="h-12 w-16 rounded-xl object-cover"
                            />
                            <span className="flex-1 text-sm font-extrabold text-[#24201C]">
                              {pair.food}
                            </span>
                            {matched && (
                              <CheckCircle2 className="h-5 w-5 text-[#2FC27A]" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <div className="space-y-2.5">
                      {shuffledRegions.map((pair) => {
                        const matched = matchedIds.includes(pair.id);
                        return (
                          <button
                            key={pair.id}
                            type="button"
                            disabled={matched}
                            onClick={() => handleSelectRegionForFood(pair.id)}
                            className={`flex h-[68px] w-full cursor-pointer items-center justify-between rounded-2xl border-2 px-5 text-left text-sm font-extrabold transition-all ${
                              matched
                                ? 'border-[#2FC27A] bg-[#E8FBF1] text-[#15844E] opacity-70'
                                : selectedFoodId
                                  ? 'border-[#9D6BFF] bg-[#FAF6FF] text-[#24201C] hover:bg-[#F0E6FF]'
                                  : 'border-[#EFE6D5] bg-white text-[#5C5349]'
                            }`}
                          >
                            <span>{pair.region}</span>
                            {matched && (
                              <CheckCircle2 className="h-5 w-5 text-[#2FC27A]" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {activeGame === 'peta' && (
                <motion.div
                  key={`peta-${roundIdx}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="mb-4">
                    <span className="text-xs font-extrabold text-[#2096D4]">
                      Misi Peta {roundIdx + 1} / {MAP_FIND_ROUNDS.length}
                    </span>
                    <h2 className="font-display text-2xl font-bold text-[#24201C]">
                      {mapRound.prompt}
                    </h2>
                  </div>

                  <div className="relative mx-auto overflow-hidden rounded-[26px] border-4 border-[#E5EEF5] bg-[#2E86C1] shadow-md select-none">
                    <img
                      src={petaIndonesiaImg}
                      alt="Peta Indonesia untuk misi temukan pulau"
                      className="block h-auto w-full object-cover"
                    />
                    {MAP_SPOTS.map((spot) => {
                      const isTarget = spot.id === mapRound.targetRegionId;
                      const isChosen = clickedSpotId === spot.id;
                      return (
                        <button
                          key={spot.id}
                          type="button"
                          onClick={() => handleMapSpotClick(spot.id)}
                          aria-label={`Pilih ${spot.label}`}
                          style={{
                            left: spot.x,
                            top: spot.y,
                            width: spot.w,
                            height: spot.h,
                          }}
                          className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                        >
                          <span className="relative inline-flex items-center justify-center">
                            {clickedSpotId === null && (
                              <span className="absolute inline-flex h-7 w-7 animate-ping rounded-full bg-[#FFE047]/70" />
                            )}
                            <span
                              className={`relative inline-flex h-5 w-5 rounded-full border-2 border-white shadow-md transition-transform group-hover:scale-125 ${
                                clickedSpotId !== null && isTarget
                                  ? 'scale-125 bg-[#2FC27A]'
                                  : isChosen
                                    ? 'bg-[#FF5E5E]'
                                    : 'bg-[#FFD53D]'
                              }`}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {clickedSpotId !== null && (
                    <div
                      className={`mt-4 flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center ${
                        clickedSpotId === mapRound.targetRegionId
                          ? 'bg-[#E8FBF1] text-[#127343]'
                          : 'bg-[#FFF0EC] text-[#A83219]'
                      }`}
                    >
                      <p className="text-sm font-bold">
                        {clickedSpotId === mapRound.targetRegionId
                          ? 'Tepat sekali! '
                          : `Jawabanmu kurang tepat, yang dicari adalah ${mapRound.targetName}. `}
                        {mapRound.explanation}
                      </p>
                      <button
                        type="button"
                        onClick={handleNextMapRound}
                        className="clay-button shrink-0 cursor-pointer rounded-full bg-[#2096D4] px-5 py-2.5 text-xs font-extrabold text-white"
                      >
                        {roundIdx + 1 < MAP_FIND_ROUNDS.length
                          ? 'Misi Berikutnya'
                          : 'Lihat Skor'}
                      </button>
                    </div>
                  )}
                </motion.div>
              )}

              {activeGame === 'kuis' && (
                <motion.div
                  key={`kuis-${roundIdx}`}
                  initial={{ opacity: 0, scale: 0.96, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-[24px] bg-[#FAF6ED] p-4 text-[#24201C] sm:p-6"
                >
                  {/* Top Game Header: Question Counter + Countdown Timer + Hint */}
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#E8DCFF] px-3.5 py-1 text-xs font-extrabold text-[#6E3AD6]">
                        Soal {roundIdx + 1} / {KUIS_SHOW_QUESTIONS.length}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-black ${
                          timeLeft <= 5
                            ? 'animate-pulse bg-[#FF5E5E] text-white'
                            : 'bg-[#FFD53D] text-[#24201C]'
                        }`}
                      >
                        <Clock className="h-3.5 w-3.5" />
                        <span>{timeLeft}d</span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowHint(true)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E7DAC3] bg-white px-3.5 py-1 text-xs font-extrabold text-[#6E3AD6] shadow-xs hover:border-[#FFD53D]"
                    >
                      <HelpCircle className="h-3.5 w-3.5" />
                      <span>Petunjuk Pando</span>
                    </button>
                  </div>

                  {/* Smooth Countdown Timer Bar */}
                  <div className="mb-5 h-3 w-full overflow-hidden rounded-full bg-[#EFE6D5]">
                    <motion.div
                      animate={{
                        width: `${(timeLeft / QUESTION_TIME) * 100}%`,
                      }}
                      transition={{ duration: 0.4, ease: 'linear' }}
                      className={`h-full rounded-full ${
                        timeLeft > 8
                          ? 'bg-[#2FC27A]'
                          : timeLeft > 4
                            ? 'bg-[#FFD53D]'
                            : 'bg-[#FF5E5E]'
                      }`}
                    />
                  </div>

                  {/* Inner Cream-White Question Card */}
                  <div className="rounded-[24px] border-3 border-white bg-[#FFFEFA] p-5 text-[#24201C] shadow-sm sm:p-6">

                    <h2 className="text-center text-lg font-extrabold leading-snug text-[#282B4A] sm:text-2xl">
                      {kuisQ.question}
                    </h2>

                    {showHint && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-3 flex items-center justify-center gap-2.5 rounded-2xl border-2 border-[#FFE082] bg-[#FFFBEB] px-4 py-2 text-xs font-bold text-[#7A5000]"
                      >
                        <img
                          src={pandoImg}
                          alt="Pando"
                          className="h-8 w-8 object-contain"
                        />
                        <span>Petunjuk Pando: {kuisQ.pandoHint}</span>
                      </motion.div>
                    )}

                    {/* Soft Pastel Gradient Answer Cards (like Free Tokens / Shop cards) */}
                    <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                      {kuisQ.options.map((opt, idx) => {
                        const pastelThemes = [
                          {
                            card: 'from-[#E9E4FF] to-[#D8D0FA] border-[#C9BEF7]',
                            btn: 'bg-[#5A54D6] text-white',
                            shape: '▲',
                          },
                          {
                            card: 'from-[#DFF5F2] to-[#C6EAE4] border-[#B2E0D8]',
                            btn: 'bg-[#2B9E8F] text-white',
                            shape: '◆',
                          },
                          {
                            card: 'from-[#FFEBE4] to-[#FFD6C9] border-[#F7C2B2]',
                            btn: 'bg-[#E56B4E] text-white',
                            shape: '●',
                          },
                          {
                            card: 'from-[#FFF4D6] to-[#FFE5A8] border-[#F5D68E]',
                            btn: 'bg-[#D99100] text-white',
                            shape: '■',
                          },
                        ];
                        const theme = pastelThemes[idx % pastelThemes.length];
                        const isCorrect = idx === kuisQ.correctIndex;
                        const isChosen = chosenIdx === idx;

                        let cardCls = `bg-gradient-to-br ${theme.card} border-2 shadow-[0_6px_14px_rgba(40,43,74,0.08)]`;
                        if (chosenIdx !== null) {
                          if (isCorrect) {
                            cardCls =
                              'bg-gradient-to-br from-[#DDF9EA] to-[#BCEFD3] border-2 border-[#22A866] ring-3 ring-[#2FC27A]/40';
                          } else if (isChosen) {
                            cardCls =
                              'bg-gradient-to-br from-[#FFE5E5] to-[#FFC9C9] border-2 border-[#E04343]';
                          } else {
                            cardCls =
                              'bg-[#EAECEF] border-2 border-[#DCE0E8] opacity-55';
                          }
                        }

                        return (
                          <motion.button
                            key={opt}
                            type="button"
                            whileHover={
                              chosenIdx === null ? { y: -3, scale: 1.015 } : {}
                            }
                            whileTap={chosenIdx === null ? { scale: 0.98 } : {}}
                            onClick={() => handleKuisAnswer(idx)}
                            className={`flex cursor-pointer items-center justify-between rounded-2xl p-4 text-left transition-all ${cardCls}`}
                          >
                            <span className="flex items-center gap-3">
                              <span
                                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black shadow-sm ${theme.btn}`}
                              >
                                {theme.shape}
                              </span>
                              <span className="text-sm font-extrabold text-[#282B4A] sm:text-base">
                                {opt}
                              </span>
                            </span>
                            {chosenIdx !== null && isCorrect && (
                              <CheckCircle2 className="h-5 w-5 shrink-0 text-[#15844E]" />
                            )}
                          </motion.button>
                        );
                      })}
                    </div>

                    {chosenIdx !== null && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`mt-5 flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center ${
                          chosenIdx === kuisQ.correctIndex
                            ? 'bg-[#E6FAEE] text-[#15844E]'
                            : 'bg-[#FFF0EC] text-[#A83219]'
                        }`}
                      >
                        <div className="text-sm font-bold">
                          <p className="font-extrabold">
                            {chosenIdx === -1
                              ? `Waktu habis! Jawaban yang benar adalah "${kuisQ.options[kuisQ.correctIndex]}".`
                              : chosenIdx === kuisQ.correctIndex
                                ? `Cepat & Benar! (+10 Poin +${lastSpeedBonus} Bonus Kecepatan)`
                                : `Jawabanmu kurang tepat. Yang benar adalah "${kuisQ.options[kuisQ.correctIndex]}".`}
                          </p>
                          <p className="mt-0.5 font-semibold">
                            {kuisQ.explanation}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={handleNextKuis}
                          className="shrink-0 cursor-pointer rounded-xl bg-gradient-to-b from-[#8E6BFF] to-[#6D47E5] px-6 py-2.5 text-xs font-extrabold text-white shadow-[0_4px_0_#4F2EC4] sm:text-sm"
                        >
                          {hearts <= 0 ||
                          roundIdx + 1 >= KUIS_SHOW_QUESTIONS.length
                            ? 'Lihat Hasil'
                            : 'Soal Berikutnya →'}
                        </button>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}
