import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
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
  Loader2,
  MapPin,
  Play,
  RefreshCw,
  RotateCcw,
  Star,
  Trophy,
  Utensils,
  Zap,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  api,
  type ApiBadge,
  type ApiPermainan,
  type ApiSoal,
  type AuthUser,
  type JenisPermainan,
} from '../../services/api';
import {
  computeUnlockedBadges,
  loadExploreProgress,
  saveExploreProgress,
} from '../../lib/storage';
import petaIndonesiaImg from '../../assets/peta-indonesia.jpg';
import pandoImg from '../../assets/pando.png';

type GameModeId = 'rumah' | 'makanan' | 'peta' | 'kuis';

interface PermainanPageProps {
  onBackHome: () => void;
  onGoExplore: () => void;
  user?: AuthUser | null;
}

const GAME_MODES: {
  id: GameModeId;
  jenis: JenisPermainan;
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
    jenis: 'TEBAK_RUMAH_ADAT',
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
    jenis: 'COCOKKAN_MAKANAN',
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
    jenis: 'TEMUKAN_PULAU',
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
    jenis: 'KUIS_NUSANTARA',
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
  { slug: 'sumatra', label: 'Sumatra', x: '15%', y: '51%', w: '20%', h: '38%' },
  { slug: 'jawa', label: 'Jawa', x: '34%', y: '79%', w: '22%', h: '14%' },
  { slug: 'kalimantan', label: 'Kalimantan', x: '41%', y: '45%', w: '20%', h: '34%' },
  { slug: 'sulawesi', label: 'Sulawesi', x: '57%', y: '51%', w: '16%', h: '32%' },
  { slug: 'bali-nusa-tenggara', label: 'Bali & Nusra', x: '55%', y: '84%', w: '20%', h: '14%' },
  { slug: 'maluku', label: 'Maluku', x: '73%', y: '53%', w: '13%', h: '28%' },
  { slug: 'papua', label: 'Papua', x: '89%', y: '62%', w: '18%', h: '32%' },
];

const QUESTION_TIME = 15;

export function PermainanPage({ onBackHome, onGoExplore, user }: PermainanPageProps) {
  const [gamesByJenis, setGamesByJenis] = useState<Partial<Record<JenisPermainan, ApiPermainan>>>({});
  const [badgeMaster, setBadgeMaster] = useState<ApiBadge[]>([]);
  const [loadingGames, setLoadingGames] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [activeGame, setActiveGame] = useState<GameModeId>('rumah');
  const [soalList, setSoalList] = useState<ApiSoal[]>([]);
  const [loadingSoal, setLoadingSoal] = useState(false);
  const [percobaanId, setPercobaanId] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [completedModes, setCompletedModes] = useState<GameModeId[]>([]);
  const [totalXp, setTotalXp] = useState(() => loadExploreProgress().xp);
  const [totalStars, setTotalStars] = useState(() => loadExploreProgress().stars);

  // Shared HUD
  const [roundIdx, setRoundIdx] = useState(0);
  const [selectedOpsiId, setSelectedOpsiId] = useState<number | null>(null);
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<{
    benar: boolean;
    kunciOpsiId: number;
    penjelasan: string;
    poinDiperoleh: number;
  } | null>(null);
  const [streak, setStreak] = useState(0);
  const [hearts, setHearts] = useState(3);
  const [showHint, setShowHint] = useState(false);
  const [gameScore, setGameScore] = useState(0);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  // Food Matching state
  const [selectedFoodSoalId, setSelectedFoodSoalId] = useState<number | null>(null);
  const [matchedSoalIds, setMatchedSoalIds] = useState<number[]>([]);
  const [matchedRegions, setMatchedRegions] = useState<string[]>([]);
  const [matchFeedback, setMatchFeedback] = useState<string | null>(null);

  // Map Find state
  const [clickedSpotSlug, setClickedSpotSlug] = useState<string | null>(null);

  // Quizizz-style countdown for 'kuis'
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [timedOut, setTimedOut] = useState(false);
  const [lastSpeedBonus, setLastSpeedBonus] = useState(0);

  const completionPercent = Math.round(
    (completedModes.length / GAME_MODES.length) * 100
  );

  const loadCatalog = async () => {
    setLoadingGames(true);
    setLoadError(null);
    try {
      const [permRes, kwRes] = await Promise.all([
        api.getPermainan(),
        api.getKawasan().catch(() => null),
      ]);
      const map: Partial<Record<JenisPermainan, ApiPermainan>> = {};
      for (const g of permRes.permainan) {
        map[g.jenis] = g;
      }
      setGamesByJenis(map);
      if (kwRes?.badge) setBadgeMaster(kwRes.badge);

      if (user?.peran === 'SISWA') {
        const srv = await api.getProgresSiswa().catch(() => null);
        if (srv) setTotalXp(srv.totalPoin);
      }

      const defaultMode = GAME_MODES[0];
      const defaultGame = map[defaultMode.jenis];
      if (defaultGame) {
        const soalRes = await api.getPermainanSoal(defaultGame.id);
        setSoalList(soalRes.soal);
      }
    } catch {
      setLoadError(
        'Gagal memuat permainan dari server backend. Pastikan server berjalan di http://localhost:3000.'
      );
    } finally {
      setLoadingGames(false);
    }
  };

  useEffect(() => {
    void loadCatalog();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const awardLocalPoints = (
    modeId: GameModeId,
    pts: number,
    starsEarned: number,
    isPerfect = false,
    extraBadges: ApiBadge[] = []
  ) => {
    const prog = loadExploreProgress();
    const next = {
      ...prog,
      xp: prog.xp + pts,
      stars: prog.stars + starsEarned,
      perfectQuizCount: prog.perfectQuizCount + (isPerfect ? 1 : 0),
    };
    const computed = computeUnlockedBadges(next, badgeMaster);
    next.unlockedBadges = Array.from(
      new Set([...next.unlockedBadges, ...computed, ...extraBadges.map((b) => b.kode)])
    );
    saveExploreProgress(next);
    if (user?.peran !== 'SISWA') {
      setTotalXp(next.xp);
    }
    setTotalStars(next.stars);
    setCompletedModes((prev) =>
      prev.includes(modeId) ? prev : [...prev, modeId]
    );
  };

  const resetGameStates = () => {
    setRoundIdx(0);
    setSelectedOpsiId(null);
    setFeedback(null);
    setStreak(0);
    setHearts(3);
    setShowHint(false);
    setGameScore(0);
    setCorrectTotal(0);
    setFinished(false);
    setSelectedFoodSoalId(null);
    setMatchedSoalIds([]);
    setMatchedRegions([]);
    setMatchFeedback(null);
    setClickedSpotSlug(null);
    setTimeLeft(QUESTION_TIME);
    setTimedOut(false);
    setLastSpeedBonus(0);
    setPercobaanId(null);
  };

  const startMode = async (modeId: GameModeId) => {
    const modeDef = GAME_MODES.find((g) => g.id === modeId);
    const game = modeDef ? gamesByJenis[modeDef.jenis] : undefined;
    setActiveGame(modeId);
    resetGameStates();
    setIsPlaying(true);

    if (!game) return;
    setLoadingSoal(true);
    try {
      const soalRes = await api.getPermainanSoal(game.id);
      setSoalList(soalRes.soal);

      if (user?.peran === 'SISWA') {
        const pRes = await api.mulaiPercobaan(game.id).catch(() => null);
        if (pRes) {
          setPercobaanId(pRes.percobaan.id);
        }
      }
    } catch {
      setLoadError('Gagal memuat soal permainan dari server.');
    } finally {
      setLoadingSoal(false);
    }

    window.setTimeout(() => {
      document
        .getElementById('arena-bermain')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const submitAnswerToServer = async (soalId: number, opsiId: number) => {
    if (user?.peran === 'SISWA' && percobaanId) {
      return api.kirimJawaban(percobaanId, soalId, opsiId);
    }
    const cek = await api.cekSoalTamu(soalId, opsiId);
    return { ...cek, poinDiperoleh: cek.benar ? 10 : 0 };
  };

  const finalizeGame = async (
    modeId: GameModeId,
    localFinalPts: number,
    starsEarned: number,
    isPerfect: boolean
  ) => {
    let badgeBaru: ApiBadge[] = [];
    if (user?.peran === 'SISWA' && percobaanId) {
      try {
        const selesai = await api.selesaiPercobaan(percobaanId);
        setTotalXp(selesai.totalPoin);
        badgeBaru = selesai.badgeBaru;
      } catch {
        // Keep local summary
      }
    }
    setGameScore(localFinalPts);
    awardLocalPoints(modeId, localFinalPts, starsEarned, isPerfect, badgeBaru);
    setFinished(true);
  };

  // --- Shared Question Answer (rumah & kuis) ---
  const currentQ = soalList[roundIdx] ?? soalList[0];

  const handleStandardAnswer = async (opsiId: number) => {
    if (!currentQ || selectedOpsiId !== null || feedback || checking) return;
    setSelectedOpsiId(opsiId);
    setChecking(true);
    try {
      const res = await submitAnswerToServer(currentQ.id, opsiId);
      setFeedback(res);
      if (res.benar) {
        if (activeGame === 'kuis') {
          const speedBonus = timedOut ? 0 : Math.max(2, timeLeft);
          setLastSpeedBonus(speedBonus);
          setGameScore((s) => s + res.poinDiperoleh + speedBonus);
        } else {
          setGameScore((s) => s + res.poinDiperoleh + streak * 5);
        }
        setCorrectTotal((c) => c + 1);
        setStreak((st) => st + 1);
      } else {
        setLastSpeedBonus(0);
        setStreak(0);
        if (activeGame === 'kuis') {
          setHearts((h) => Math.max(0, h - 1));
        }
      }
    } catch {
      setSelectedOpsiId(null);
    } finally {
      setChecking(false);
    }
  };

  const handleNextStandard = async () => {
    if (!feedback) return;
    if (roundIdx + 1 >= soalList.length) {
      const bonus = activeGame === 'kuis' && hearts <= 0 ? 5 : 20;
      await finalizeGame(
        activeGame,
        gameScore + bonus,
        Math.max(1, correctTotal),
        correctTotal === soalList.length
      );
    } else {
      setRoundIdx((i) => i + 1);
      setSelectedOpsiId(null);
      setFeedback(null);
      setShowHint(false);
      setTimeLeft(QUESTION_TIME);
      setTimedOut(false);
      setLastSpeedBonus(0);
    }
  };

  // --- Food Matching (COCOKKAN_MAKANAN) ---
  const regionChoices = useMemo(() => {
    if (activeGame !== 'makanan' || soalList.length === 0) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    for (const s of soalList) {
      for (const o of s.opsi) {
        if (!seen.has(o.teks)) {
          seen.add(o.teks);
          list.push(o.teks);
        }
      }
    }
    return [...list].reverse();
  }, [activeGame, soalList]);

  const handleSelectRegionForFood = async (regionLabel: string) => {
    if (!selectedFoodSoalId || matchedSoalIds.includes(selectedFoodSoalId) || checking) {
      return;
    }
    const soal = soalList.find((s) => s.id === selectedFoodSoalId);
    const opsi = soal?.opsi.find((o) => o.teks === regionLabel);
    if (!soal || !opsi) return;

    setChecking(true);
    try {
      const res = await submitAnswerToServer(soal.id, opsi.id);
      if (res.benar) {
        const nextMatched = [...matchedSoalIds, soal.id];
        setMatchedSoalIds(nextMatched);
        setMatchedRegions((prev) =>
          prev.includes(regionLabel) ? prev : [...prev, regionLabel]
        );
        setSelectedFoodSoalId(null);
        setGameScore((s) => s + res.poinDiperoleh);
        setCorrectTotal((c) => c + 1);
        setStreak((st) => st + 1);
        setMatchFeedback(`Cocok! ${soal.pertanyaan} berasal dari ${regionLabel}!`);

        if (nextMatched.length === soalList.length) {
          const finalPts = gameScore + res.poinDiperoleh + 20;
          window.setTimeout(() => {
            void finalizeGame('makanan', finalPts, 3, true);
          }, 650);
        }
      } else {
        setStreak(0);
        setMatchFeedback('Kurang tepat, coba pasangkan dengan daerah lain ya!');
      }
    } finally {
      setChecking(false);
    }
  };

  // --- Map Find (TEMUKAN_PULAU) ---
  const handleMapSpotClick = async (spotSlug: string) => {
    if (!currentQ || clickedSpotSlug !== null || feedback || checking) return;
    const opsi = currentQ.opsi.find((o) => o.kawasanSlug === spotSlug);
    if (!opsi) return;

    setClickedSpotSlug(spotSlug);
    setChecking(true);
    try {
      const res = await submitAnswerToServer(currentQ.id, opsi.id);
      setFeedback(res);
      if (res.benar) {
        setGameScore((s) => s + res.poinDiperoleh);
        setCorrectTotal((c) => c + 1);
        setStreak((st) => st + 1);
      } else {
        setStreak(0);
      }
    } catch {
      setClickedSpotSlug(null);
    } finally {
      setChecking(false);
    }
  };

  const handleNextMapRound = async () => {
    if (!feedback) return;
    if (roundIdx + 1 < soalList.length) {
      setRoundIdx((i) => i + 1);
      setClickedSpotSlug(null);
      setFeedback(null);
    } else {
      await finalizeGame(
        'peta',
        gameScore + 20,
        Math.max(1, correctTotal),
        correctTotal === soalList.length
      );
    }
  };

  // Countdown timer for 'kuis'
  useEffect(() => {
    if (activeGame !== 'kuis' || finished || feedback || timedOut || loadingSoal || !currentQ) {
      return;
    }
    if (timeLeft <= 0) {
      setTimedOut(true);
      setStreak(0);
      setHearts((h) => Math.max(0, h - 1));
      setLastSpeedBonus(0);
      return;
    }
    const interval = window.setInterval(() => {
      setTimeLeft((t) => Math.max(0, t - 1));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [activeGame, finished, feedback, timedOut, timeLeft, loadingSoal, currentQ]);

  const targetSpotSlug = useMemo(() => {
    if (!feedback || !currentQ) return null;
    const correctOpsi = currentQ.opsi.find((o) => o.id === feedback.kunciOpsiId);
    return correctOpsi?.kawasanSlug ?? null;
  }, [feedback, currentQ]);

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

        {/* PART 1: Peta Perjalanan Bermain */}
        <div className="clay-card relative overflow-hidden rounded-[36px] border-4 border-white bg-gradient-to-br from-[#D7EFFF] via-[#EAF6FF] to-[#E6F8E2] p-5 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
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

            <div className="relative min-h-[260px] overflow-hidden rounded-[28px] border-4 border-white bg-gradient-to-b from-[#FAF5E6] via-[#F2F9E8] to-[#DDF2DC] p-4 shadow-inner lg:col-span-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -left-10 h-44 w-56 rounded-full bg-[#B9E89C]/55"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -bottom-12 h-48 w-64 rounded-full bg-[#A5DF87]/55"
              />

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
                      onClick={() => void startMode(m.id)}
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

        {/* PART 2: Striped-Awning Shop Cards */}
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
                <div className="relative z-10 -mt-7 flex justify-center">
                  <div
                    style={{ backgroundColor: m.roofColor }}
                    className="clay-icon-squircle flex h-14 w-14 items-center justify-center rounded-2xl border-3 border-white text-white shadow-md"
                  >
                    <Icon className="h-6 w-6" />
                  </div>
                </div>

                <div className="mt-2 px-4 text-center">
                  <div
                    style={{ backgroundColor: m.roofColor }}
                    className="rounded-t-2xl py-2 text-white shadow-xs"
                  >
                    <h2 className="font-display text-base font-bold tracking-wide">
                      {m.title}
                    </h2>
                  </div>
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
                    onClick={() => void startMode(m.id)}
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

        {/* PART 3: Active Playable Arena */}
        <div
          id="arena-bermain"
          className="clay-card relative mt-8 overflow-hidden rounded-[34px] border-4 border-white bg-gradient-to-b from-[#FFFDF7] via-[#FAF6ED] to-[#FFF4D6] p-5 text-[#24201C] sm:p-8"
        >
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
                onClick={() => void startMode(activeGame)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E7DAC3] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#5C5349] shadow-xs hover:border-[#FF6B2C] hover:text-[#FF6B2C]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Ulangi</span>
              </button>
            </div>
          </div>

          <div className="relative rounded-[28px] border-3 border-white bg-[#FFFEFA] p-5 pt-8 text-[#24201C] shadow-md sm:p-7 sm:pt-9">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-white bg-[#FFE69A] px-5 py-1 text-xs font-extrabold tracking-wider text-[#7A5000] shadow-sm">
              {GAME_MODES.find((g) => g.id === activeGame)?.title.toUpperCase()}
            </div>

            {loadingGames || loadingSoal ? (
              <div className="flex items-center justify-center gap-2 py-14 text-sm font-bold text-[#62584D]">
                <Loader2 className="h-5 w-5 animate-spin text-[#FF6B2C]" />
                <span>Memuat soal dari server...</span>
              </div>
            ) : loadError ? (
              <div className="py-10 text-center">
                <AlertCircle className="mx-auto h-9 w-9 text-[#C84B0E]" />
                <p className="mt-2 text-sm font-bold text-[#A83219]">{loadError}</p>
                <button
                  type="button"
                  onClick={() => void loadCatalog()}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF6B2C] px-5 py-2.5 text-xs font-extrabold text-white"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Coba Lagi</span>
                </button>
              </div>
            ) : finished ? (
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
                      onClick={() => void startMode(activeGame)}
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
                {activeGame === 'rumah' && currentQ && (
                  <motion.div
                    key={`rumah-${roundIdx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="grid grid-cols-1 items-center gap-6 md:grid-cols-12"
                  >
                    <div className="md:col-span-5">
                      <div className="overflow-hidden rounded-[26px] border-4 border-[#EFE6D5] bg-[#FAF6ED] shadow-md">
                        {currentQ.gambarUrl && (
                          <img
                            src={currentQ.gambarUrl}
                            alt="Tebak rumah adat"
                            className="h-56 w-full object-cover sm:h-64"
                          />
                        )}
                        {currentQ.petunjuk && (
                          <div className="bg-white px-4 py-2.5 text-xs font-extrabold text-[#62584D]">
                            Petunjuk Daerah: {currentQ.petunjuk}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="md:col-span-7">
                      <span className="text-xs font-extrabold text-[#FF6B2C]">
                        Ronde {roundIdx + 1} / {soalList.length}
                      </span>
                      <h2 className="font-display mt-1 text-2xl font-bold text-[#24201C]">
                        {currentQ.pertanyaan}
                      </h2>

                      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {currentQ.opsi.map((opt, idx) => {
                          const pastelThemes = [
                            'from-[#E9E4FF] to-[#D8D0FA] border-[#C9BEF7]',
                            'from-[#DFF5F2] to-[#C6EAE4] border-[#B2E0D8]',
                            'from-[#FFEBE4] to-[#FFD6C9] border-[#F7C2B2]',
                            'from-[#FFF4D6] to-[#FFE5A8] border-[#F5D68E]',
                          ];
                          const isCorrect = feedback?.kunciOpsiId === opt.id;
                          const isChosen = selectedOpsiId === opt.id;
                          let cls = `bg-gradient-to-br ${pastelThemes[idx % pastelThemes.length]} text-[#282B4A] shadow-sm`;
                          if (feedback) {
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
                              key={opt.id}
                              type="button"
                              disabled={checking || Boolean(feedback)}
                              whileHover={!feedback ? { y: -2, scale: 1.02 } : {}}
                              whileTap={!feedback ? { scale: 0.98 } : {}}
                              onClick={() => void handleStandardAnswer(opt.id)}
                              className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-extrabold transition-all ${cls}`}
                            >
                              <span>{opt.teks}</span>
                              {feedback && isCorrect && (
                                <CheckCircle2 className="h-5 w-5 text-[#15844E]" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>

                      {feedback && (
                        <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl bg-[#FFF8E3] p-4 sm:flex-row sm:items-center">
                          <p className="text-xs font-bold text-[#5C4A14] sm:text-sm">
                            {feedback.benar ? 'Benar! ' : 'Kurang tepat. '}
                            {feedback.penjelasan}
                          </p>
                          <button
                            type="button"
                            onClick={() => void handleNextStandard()}
                            className="clay-button shrink-0 cursor-pointer rounded-full bg-[#FF6B2C] px-5 py-2.5 text-xs font-extrabold text-white"
                          >
                            {roundIdx + 1 < soalList.length ? 'Lanjut' : 'Selesai'}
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
                        Terpasang: {matchedSoalIds.length} / {soalList.length}
                      </span>
                    </div>

                    {matchFeedback && (
                      <div className="mb-4 rounded-2xl bg-[#FFF8E3] px-4 py-2.5 text-xs font-extrabold text-[#7A5000] sm:text-sm">
                        {matchFeedback}
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div className="space-y-2.5">
                        {soalList.map((soal) => {
                          const matched = matchedSoalIds.includes(soal.id);
                          const selected = selectedFoodSoalId === soal.id;
                          return (
                            <button
                              key={soal.id}
                              type="button"
                              disabled={matched}
                              onClick={() => setSelectedFoodSoalId(soal.id)}
                              className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl border-2 p-2.5 text-left transition-all ${
                                matched
                                  ? 'border-[#2FC27A] bg-[#E8FBF1] opacity-70'
                                  : selected
                                    ? 'border-[#FF6B2C] bg-[#FFF5EE] shadow-md'
                                    : 'border-[#EFE6D5] bg-white hover:border-[#22A866]'
                              }`}
                            >
                              {soal.gambarUrl && (
                                <img
                                  src={soal.gambarUrl}
                                  alt={soal.pertanyaan}
                                  className="h-12 w-16 rounded-xl object-cover"
                                />
                              )}
                              <span className="flex-1 text-sm font-extrabold text-[#24201C]">
                                {soal.pertanyaan}
                              </span>
                              {matched && (
                                <CheckCircle2 className="h-5 w-5 text-[#2FC27A]" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="space-y-2.5">
                        {regionChoices.map((regionLabel) => {
                          const isUsed = matchedRegions.includes(regionLabel);
                          return (
                            <button
                              key={regionLabel}
                              type="button"
                              disabled={isUsed || checking}
                              onClick={() => void handleSelectRegionForFood(regionLabel)}
                              className={`flex h-[68px] w-full cursor-pointer items-center justify-between rounded-2xl border-2 px-5 text-left text-sm font-extrabold transition-all ${
                                isUsed
                                  ? 'border-[#2FC27A] bg-[#E8FBF1] text-[#15844E] opacity-70'
                                  : selectedFoodSoalId
                                    ? 'border-[#9D6BFF] bg-[#FAF6FF] text-[#24201C] hover:bg-[#F0E6FF]'
                                    : 'border-[#EFE6D5] bg-white text-[#5C5349]'
                              }`}
                            >
                              <span>{regionLabel}</span>
                              {isUsed && (
                                <CheckCircle2 className="h-5 w-5 text-[#2FC27A]" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeGame === 'peta' && currentQ && (
                  <motion.div
                    key={`peta-${roundIdx}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="mb-4">
                      <span className="text-xs font-extrabold text-[#2096D4]">
                        Misi Peta {roundIdx + 1} / {soalList.length}
                      </span>
                      <h2 className="font-display text-2xl font-bold text-[#24201C]">
                        {currentQ.pertanyaan}
                      </h2>
                    </div>

                    <div className="relative mx-auto overflow-hidden rounded-[26px] border-4 border-[#E5EEF5] bg-[#2E86C1] shadow-md select-none">
                      <img
                        src={petaIndonesiaImg}
                        alt="Peta Indonesia untuk misi temukan pulau"
                        className="block h-auto w-full object-cover"
                      />
                      {MAP_SPOTS.map((spot) => {
                        const isTarget = feedback !== null && targetSpotSlug === spot.slug;
                        const isChosen = clickedSpotSlug === spot.slug;
                        return (
                          <button
                            key={spot.slug}
                            type="button"
                            disabled={checking || Boolean(feedback)}
                            onClick={() => void handleMapSpotClick(spot.slug)}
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
                              {!feedback && (
                                <span className="absolute inline-flex h-7 w-7 animate-ping rounded-full bg-[#FFE047]/70" />
                              )}
                              <span
                                className={`relative inline-flex h-5 w-5 rounded-full border-2 border-white shadow-md transition-transform group-hover:scale-125 ${
                                  isTarget
                                    ? 'scale-125 bg-[#2FC27A]'
                                    : isChosen && feedback && !feedback.benar
                                      ? 'bg-[#FF5E5E]'
                                      : 'bg-[#FFD53D]'
                                }`}
                              />
                            </span>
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
                        <p className="text-sm font-bold">
                          {feedback.benar ? 'Tepat sekali! ' : 'Jawabanmu kurang tepat. '}
                          {feedback.penjelasan}
                        </p>
                        <button
                          type="button"
                          onClick={() => void handleNextMapRound()}
                          className="clay-button shrink-0 cursor-pointer rounded-full bg-[#2096D4] px-5 py-2.5 text-xs font-extrabold text-white"
                        >
                          {roundIdx + 1 < soalList.length
                            ? 'Misi Berikutnya'
                            : 'Lihat Skor'}
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}

                {activeGame === 'kuis' && currentQ && (
                  <motion.div
                    key={`kuis-${roundIdx}`}
                    initial={{ opacity: 0, scale: 0.96, y: 12 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.2 }}
                    className="rounded-[24px] bg-[#FAF6ED] p-4 text-[#24201C] sm:p-6"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-[#E8DCFF] px-3.5 py-1 text-xs font-extrabold text-[#6E3AD6]">
                          Soal {roundIdx + 1} / {soalList.length}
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

                      {currentQ.petunjuk && (
                        <button
                          type="button"
                          onClick={() => setShowHint(true)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E7DAC3] bg-white px-3.5 py-1 text-xs font-extrabold text-[#6E3AD6] shadow-xs hover:border-[#FFD53D]"
                        >
                          <HelpCircle className="h-3.5 w-3.5" />
                          <span>Petunjuk Pando</span>
                        </button>
                      )}
                    </div>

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

                    <div className="rounded-[24px] border-3 border-white bg-[#FFFEFA] p-5 text-[#24201C] shadow-sm sm:p-6">
                      <h2 className="text-center text-lg font-extrabold leading-snug text-[#282B4A] sm:text-2xl">
                        {currentQ.pertanyaan}
                      </h2>

                      {showHint && currentQ.petunjuk && (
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
                          <span>Petunjuk Pando: {currentQ.petunjuk}</span>
                        </motion.div>
                      )}

                      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                        {currentQ.opsi.map((opt, idx) => {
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
                          const isCorrect = feedback?.kunciOpsiId === opt.id;
                          const isChosen = selectedOpsiId === opt.id;

                          let cardCls = `bg-gradient-to-br ${theme.card} border-2 shadow-[0_6px_14px_rgba(40,43,74,0.08)]`;
                          if (feedback) {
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
                              key={opt.id}
                              type="button"
                              disabled={checking || Boolean(feedback)}
                              whileHover={!feedback ? { y: -3, scale: 1.015 } : {}}
                              whileTap={!feedback ? { scale: 0.98 } : {}}
                              onClick={() => void handleStandardAnswer(opt.id)}
                              className={`flex cursor-pointer items-center justify-between rounded-2xl p-4 text-left transition-all ${cardCls}`}
                            >
                              <span className="flex items-center gap-3">
                                <span
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-black shadow-sm ${theme.btn}`}
                                >
                                  {theme.shape}
                                </span>
                                <span className="text-sm font-extrabold text-[#282B4A] sm:text-base">
                                  {opt.teks}
                                </span>
                              </span>
                              {feedback && isCorrect && (
                                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#15844E]" />
                              )}
                            </motion.button>
                          );
                        })}
                      </div>

                      {timedOut && !feedback && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-5 rounded-2xl border-2 border-[#FFD53D] bg-[#FFFBEB] p-4 text-center text-sm font-bold text-[#7A5000]"
                        >
                          Waktu bonus habis! Tetap pilih jawabanmu untuk lanjut ke soal berikutnya.
                        </motion.div>
                      )}

                      {feedback && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`mt-5 flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center ${
                            feedback.benar
                              ? 'bg-[#E6FAEE] text-[#15844E]'
                              : 'bg-[#FFF0EC] text-[#A83219]'
                          }`}
                        >
                          <div className="text-sm font-bold">
                            <p className="font-extrabold">
                              {feedback.benar
                                ? lastSpeedBonus > 0
                                  ? `Cepat & Benar! (+${feedback.poinDiperoleh} Poin +${lastSpeedBonus} Bonus Kecepatan)`
                                  : `Benar! (+${feedback.poinDiperoleh} Poin)`
                                : 'Jawabanmu kurang tepat.'}
                            </p>
                            {feedback.penjelasan && (
                              <p className="mt-0.5 font-semibold">
                                {feedback.penjelasan}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => void handleNextStandard()}
                            className="shrink-0 cursor-pointer rounded-xl bg-gradient-to-b from-[#8E6BFF] to-[#6D47E5] px-6 py-2.5 text-xs font-extrabold text-white shadow-[0_4px_0_#4F2EC4] sm:text-sm"
                          >
                            {roundIdx + 1 >= soalList.length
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
