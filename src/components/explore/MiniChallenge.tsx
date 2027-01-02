import { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  Trophy,
  RotateCcw,
  Home,
  Utensils,
  Mountain,
  Shirt,
  MapPin,
  Loader2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  api,
  type ApiBadge,
  type ApiKawasan,
  type ApiSoal,
  type AuthUser,
} from '../../services/api';
import pandoImg from '../../assets/pando.png';

interface MiniChallengeProps {
  region: ApiKawasan | null;
  user?: AuthUser | null;
  onClose: () => void;
  onCompleteChallenge: (
    regionSlug: string,
    earnedStars: number,
    earnedXp: number,
    isPerfect: boolean,
    badgeBaru?: ApiBadge[]
  ) => void;
}

function QuestionTypeIcon({ type }: { type: string | null }) {
  if (type === 'rumah') return <Home className="h-5 w-5 text-[#FF6B2C]" />;
  if (type === 'kuliner') return <Utensils className="h-5 w-5 text-[#2FC27A]" />;
  if (type === 'alam') return <Mountain className="h-5 w-5 text-[#3AB4F2]" />;
  if (type === 'pakaian') return <Shirt className="h-5 w-5 text-[#9D6BFF]" />;
  return <MapPin className="h-5 w-5 text-[#E59B00]" />;
}

export function MiniChallenge({
  region,
  user,
  onClose,
  onCompleteChallenge,
}: MiniChallengeProps) {
  const [questions, setQuestions] = useState<ApiSoal[]>([]);
  const [permainanId, setPermainanId] = useState<number | null>(null);
  const [percobaanId, setPercobaanId] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [idx, setIdx] = useState(0);
  const [selectedOpsiId, setSelectedOpsiId] = useState<number | null>(null);
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<{
    benar: boolean;
    kunciOpsiId: number;
    penjelasan: string;
    poinDiperoleh: number;
  } | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [sessionPoints, setSessionPoints] = useState(0);
  const [finished, setFinished] = useState(false);

  const loadChallenge = async (target: ApiKawasan) => {
    setLoading(true);
    setErrorMsg(null);
    setIdx(0);
    setSelectedOpsiId(null);
    setFeedback(null);
    setCorrectCount(0);
    setSessionPoints(0);
    setFinished(false);
    setPercobaanId(null);

    try {
      const listRes = await api.getPermainan({
        jenis: 'TANTANGAN_KAWASAN',
        kawasanId: target.id,
      });
      const game = listRes.permainan[0];
      if (!game) {
        setErrorMsg('Tantangan untuk kawasan ini belum tersedia.');
        setQuestions([]);
        setPermainanId(null);
        return;
      }

      const soalRes = await api.getPermainanSoal(game.id);
      setPermainanId(game.id);
      setQuestions(soalRes.soal);

      if (user?.peran === 'SISWA') {
        const pRes = await api.mulaiPercobaan(game.id).catch(() => null);
        if (pRes) {
          setPercobaanId(pRes.percobaan.id);
        }
      }
    } catch {
      setErrorMsg('Gagal memuat soal tantangan dari server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!region) return;
    void loadChallenge(region);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region?.id, user?.peran]);

  if (!region) return null;

  const shortName = region.namaPendek || region.nama;
  const currentQ = questions[idx];

  const handleClose = () => {
    setQuestions([]);
    setSelectedOpsiId(null);
    setFeedback(null);
    setFinished(false);
    onClose();
  };

  const handleSelect = async (opsiId: number) => {
    if (!currentQ || selectedOpsiId !== null || checking) return;
    setSelectedOpsiId(opsiId);
    setChecking(true);
    try {
      let result: {
        benar: boolean;
        kunciOpsiId: number;
        penjelasan: string;
        poinDiperoleh: number;
      };
      if (user?.peran === 'SISWA' && percobaanId) {
        result = await api.kirimJawaban(percobaanId, currentQ.id, opsiId);
      } else {
        const cek = await api.cekSoalTamu(currentQ.id, opsiId);
        result = { ...cek, poinDiperoleh: cek.benar ? 10 : 0 };
      }

      setFeedback(result);
      if (result.benar) {
        setCorrectCount((c) => c + 1);
      }
      setSessionPoints((p) => p + result.poinDiperoleh);
    } catch {
      setErrorMsg('Gagal memeriksa jawaban ke server.');
      setSelectedOpsiId(null);
    } finally {
      setChecking(false);
    }
  };

  const handleNext = async () => {
    if (!feedback) return;
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelectedOpsiId(null);
      setFeedback(null);
      return;
    }

    const earnedStars = Math.max(1, correctCount);
    const isPerfect = correctCount === questions.length;
    let totalEarnedXp = sessionPoints + 20;
    let badgeBaru: ApiBadge[] = [];

    if (user?.peran === 'SISWA' && percobaanId) {
      try {
        const selesai = await api.selesaiPercobaan(percobaanId);
        totalEarnedXp = sessionPoints + selesai.bonusPoin;
        badgeBaru = selesai.badgeBaru;
      } catch {
        // Keep session summary even if finalize call fails
      }
    }

    setSessionPoints(totalEarnedXp);
    onCompleteChallenge(region.slug, earnedStars, totalEarnedXp, isPerfect, badgeBaru);
    setFinished(true);
  };

  const handleReplay = () => {
    if (permainanId) {
      void loadChallenge(region);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#24201C]/45 p-4 backdrop-blur-sm"
        onClick={handleClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 18 }}
          transition={{ type: 'spring', duration: 0.35 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg overflow-hidden rounded-[32px] border-4 border-white bg-[#FAF6ED] p-6 shadow-2xl sm:p-8"
        >
          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup tantangan"
            className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#5C5349] shadow-sm hover:text-[#FF6B2C]"
          >
            <X className="h-5 w-5" />
          </button>

          {loading ? (
            <div className="flex items-center justify-center gap-2 py-12 text-sm font-bold text-[#62584D]">
              <Loader2 className="h-5 w-5 animate-spin text-[#9D6BFF]" />
              <span>Menyiapkan tantangan {shortName}...</span>
            </div>
          ) : errorMsg ? (
            <div className="py-8 text-center">
              <p className="text-sm font-bold text-[#B82828]">{errorMsg}</p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-4 cursor-pointer rounded-full bg-[#FF6B2C] px-5 py-2.5 text-xs font-extrabold text-white"
              >
                Tutup
              </button>
            </div>
          ) : finished ? (
            <div className="py-3 text-center">
              <motion.div
                initial={{ scale: 0.4, rotate: -15 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 16 }}
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FFE047] text-[#A86200] shadow-md"
              >
                <Trophy className="h-10 w-10" />
              </motion.div>

              <h3 className="font-display mt-4 text-3xl font-bold text-[#24201C]">
                Tantangan {shortName} Selesai!
              </h3>
              <p className="mt-2 text-sm font-bold text-[#5C5349] sm:text-base">
                Kamu menjawab benar{' '}
                <span className="text-[#FF6B2C]">
                  {correctCount} dari {questions.length}
                </span>{' '}
                soal dan mendapatkan +{sessionPoints} poin!
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#E5D7BF] bg-white px-5 py-3 text-sm font-extrabold text-[#24201C]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Main Lagi</span>
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  className="clay-button flex-1 cursor-pointer rounded-full bg-[#2FC27A] px-5 py-3 text-sm font-extrabold text-white"
                >
                  Lanjut Jelajah
                </button>
              </div>
            </div>
          ) : currentQ ? (
            <div>
              <div className="mb-4 flex items-center gap-2.5 pr-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                  <QuestionTypeIcon type={currentQ.tipeSoal} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#7B4AE2]">
                    Tantangan {shortName} • Soal {idx + 1}/{questions.length}
                  </p>
                </div>
              </div>

              <h3 className="font-display text-xl font-bold leading-snug text-[#24201C] sm:text-2xl">
                {currentQ.pertanyaan}
              </h3>

              <div className="mt-5 space-y-2.5">
                {currentQ.opsi.map((opt) => {
                  const optCorrect = feedback?.kunciOpsiId === opt.id;
                  const optChosen = selectedOpsiId === opt.id;
                  let style =
                    'border-[#E7DAC3] bg-white text-[#24201C] hover:border-[#9D6BFF]';

                  if (feedback) {
                    if (optCorrect) {
                      style = 'border-[#2FC27A] bg-[#E8FBF1] text-[#127343]';
                    } else if (optChosen) {
                      style = 'border-[#FF5E5E] bg-[#FFECEC] text-[#B82828]';
                    } else {
                      style = 'border-[#EDE4D3] bg-white/60 text-[#8D8275]';
                    }
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={checking || Boolean(feedback)}
                      onClick={() => void handleSelect(opt.id)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 text-left transition-all ${style}`}
                    >
                      <div>
                        <p className="text-sm font-extrabold sm:text-base">
                          {opt.teks}
                        </p>
                        {opt.petunjuk && (
                          <p className="text-xs font-semibold opacity-80">
                            {opt.petunjuk}
                          </p>
                        )}
                      </div>
                      {feedback && optCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2FC27A]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {checking && (
                <div className="mt-3 flex items-center gap-2 text-xs font-bold text-[#62584D]">
                  <Loader2 className="h-4 w-4 animate-spin text-[#9D6BFF]" />
                  <span>Memeriksa jawaban...</span>
                </div>
              )}

              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 flex items-center gap-3 rounded-2xl p-3.5 text-sm font-bold ${
                    feedback.benar
                      ? 'bg-[#E8FBF1] text-[#127343]'
                      : 'bg-[#FFF0EC] text-[#A83219]'
                  }`}
                >
                  <img
                    src={pandoImg}
                    alt="Pando"
                    className="h-11 w-11 shrink-0 object-contain"
                  />
                  <div>
                    <p className="font-extrabold">
                      {feedback.benar
                        ? `Hebat, jawabanmu benar! (+${feedback.poinDiperoleh} poin)`
                        : 'Jawabanmu kurang tepat, yuk pelajari penjelasannya!'}
                    </p>
                    <p className="mt-0.5 font-semibold">{feedback.penjelasan}</p>
                  </div>
                </motion.div>
              )}

              {feedback && (
                <button
                  type="button"
                  onClick={() => void handleNext()}
                  className="clay-button mt-5 w-full cursor-pointer rounded-full bg-[#9D6BFF] px-6 py-3 text-sm font-extrabold text-white sm:text-base"
                >
                  {idx + 1 < questions.length
                    ? 'Soal Berikutnya'
                    : 'Selesaikan Tantangan'}
                </button>
              )}
            </div>
          ) : null}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
