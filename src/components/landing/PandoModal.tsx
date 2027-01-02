import { useEffect, useState } from 'react';
import {
  X,
  Star,
  CheckCircle2,
  RotateCcw,
  Compass,
  Backpack,
  Map,
  Loader2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { api, type ApiSoal } from '../../services/api';
import pandoImg from '../../assets/pando.png';

export type ModalMode = 'profile' | 'quiz' | null;

interface PandoModalProps {
  mode: ModalMode;
  onClose: () => void;
  onSwitchToQuiz: () => void;
}

export function PandoModal({ mode, onClose, onSwitchToQuiz }: PandoModalProps) {
  const [questions, setQuestions] = useState<ApiSoal[]>([]);
  const [loadingQuiz, setLoadingQuiz] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpsiId, setSelectedOpsiId] = useState<number | null>(null);
  const [checking, setChecking] = useState(false);
  const [feedback, setFeedback] = useState<{
    benar: boolean;
    kunciOpsiId: number;
    penjelasan: string;
  } | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpsiId(null);
    setFeedback(null);
    setScore(0);
    setFinished(false);
  };

  useEffect(() => {
    if (mode !== 'quiz') return;
    let active = true;
    setLoadingQuiz(true);
    setErrorMsg(null);
    resetQuiz();

    api
      .getPermainan({ jenis: 'KUIS_PANDO' })
      .then((listRes) => {
        const game = listRes.permainan[0];
        if (!game) throw new Error('Kuis Pando belum tersedia.');
        return api.getPermainanSoal(game.id);
      })
      .then((soalRes) => {
        if (active) setQuestions(soalRes.soal);
      })
      .catch(() => {
        if (active) setErrorMsg('Gagal memuat kuis dari server backend.');
      })
      .finally(() => {
        if (active) setLoadingQuiz(false);
      });

    return () => {
      active = false;
    };
  }, [mode]);

  const handleSelectOption = async (opsiId: number) => {
    const q = questions[currentIdx];
    if (!q || selectedOpsiId !== null || checking) return;
    setSelectedOpsiId(opsiId);
    setChecking(true);
    try {
      const res = await api.cekSoalTamu(q.id, opsiId);
      setFeedback(res);
      if (res.benar) {
        setScore((prev) => prev + 1);
      }
    } catch {
      setErrorMsg('Gagal memeriksa jawaban ke server.');
      setSelectedOpsiId(null);
    } finally {
      setChecking(false);
    }
  };

  const handleNextQuestion = () => {
    if (!feedback) return;
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpsiId(null);
      setFeedback(null);
    } else {
      setFinished(true);
    }
  };

  const currentQuestion = questions[currentIdx];

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#24201C]/45 p-4 backdrop-blur-sm"
          onClick={onClose}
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
              onClick={() => {
                resetQuiz();
                onClose();
              }}
              aria-label="Tutup jendela"
              className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#5C5349] shadow-sm transition-colors hover:bg-[#FFE5DA] hover:text-[#FF6B2C]"
            >
              <X className="h-5 w-5" />
            </button>

            {mode === 'profile' ? (
              <div className="text-center">
                <div className="mx-auto w-36">
                  <img
                    src={pandoImg}
                    alt="Pando sang penjelajah Nusantara"
                    className="h-auto w-full object-contain drop-shadow-[0_10px_14px_rgba(74,57,36,0.14)]"
                  />
                </div>
                <span className="inline-block rounded-full bg-[#FFE373] px-3.5 py-1 text-xs font-extrabold text-[#6B4700]">
                  Maskot Resmi JelajahNusa
                </span>
                <h3 className="font-display mt-2 text-3xl font-bold text-[#24201C]">
                  Kenalan dengan Pando!
                </h3>
                <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                  Pando adalah penjelajah kecil berbulu cokelat dan krem yang ceria.
                  Ia selalu siap menemani siswa SD kelas 1–4 mengenal peta dan
                  keberagaman Indonesia!
                </p>

                <div className="mt-5 grid grid-cols-3 gap-2.5 text-left">
                  <div className="rounded-2xl bg-white p-3 shadow-sm">
                    <Compass className="h-5 w-5 text-[#FF6B2C]" />
                    <p className="mt-1.5 text-xs font-extrabold text-[#24201C]">
                      Kompas Ajaib
                    </p>
                    <p className="text-[11px] font-semibold text-[#6F655A]">
                      Penunjuk arah mata angin
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-3 shadow-sm">
                    <Map className="h-5 w-5 text-[#2FC27A]" />
                    <p className="mt-1.5 text-xs font-extrabold text-[#24201C]">
                      Peta Nusantara
                    </p>
                    <p className="text-[11px] font-semibold text-[#6F655A]">
                      Mengenal pulau & budaya
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-3 shadow-sm">
                    <Backpack className="h-5 w-5 text-[#9D6BFF]" />
                    <p className="mt-1.5 text-xs font-extrabold text-[#24201C]">
                      Ransel Siaga
                    </p>
                    <p className="text-[11px] font-semibold text-[#6F655A]">
                      Berisi catatan petualangan
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    resetQuiz();
                    onSwitchToQuiz();
                  }}
                  className="clay-button mt-6 w-full cursor-pointer rounded-full bg-[#FF6B2C] px-6 py-3 text-base font-extrabold text-white transition-colors hover:bg-[#F55D1E]"
                >
                  Ayo Main Kuis Bersama Pando!
                </button>
              </div>
            ) : loadingQuiz ? (
              <div className="flex items-center justify-center gap-2 py-12 text-sm font-bold text-[#62584D]">
                <Loader2 className="h-5 w-5 animate-spin text-[#9D6BFF]" />
                <span>Memuat kuis Pando...</span>
              </div>
            ) : errorMsg ? (
              <div className="py-8 text-center">
                <p className="text-sm font-bold text-[#B82828]">{errorMsg}</p>
              </div>
            ) : finished ? (
              <div className="py-4 text-center">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FFE047] text-[#B96A00] shadow-md">
                  <Star className="h-10 w-10 fill-current" />
                </div>
                <h3 className="font-display mt-4 text-3xl font-bold text-[#24201C]">
                  Petualangan Selesai!
                </h3>
                <p className="mt-2 text-base font-bold text-[#5C5349]">
                  Kamu berhasil menjawab{' '}
                  <span className="text-[#FF6B2C]">
                    {score} dari {questions.length}
                  </span>{' '}
                  pertanyaan dengan benar!
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#E5D7BF] bg-white px-5 py-3 text-sm font-extrabold text-[#24201C]"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Ulangi Kuis</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetQuiz();
                      onClose();
                    }}
                    className="clay-button flex-1 cursor-pointer rounded-full bg-[#2FC27A] px-5 py-3 text-sm font-extrabold text-white"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            ) : currentQuestion ? (
              <div>
                <div className="mb-4 flex items-center justify-between pr-8">
                  <span className="rounded-full bg-[#F0E6FF] px-3.5 py-1 text-xs font-extrabold text-[#6E3AD6]">
                    Pertanyaan {currentIdx + 1} / {questions.length}
                  </span>
                  <span className="text-xs font-extrabold text-[#B96A00]">
                    Skor: {score}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold leading-snug text-[#24201C] sm:text-2xl">
                  {currentQuestion.pertanyaan}
                </h3>

                <div className="mt-5 space-y-2.5">
                  {currentQuestion.opsi.map((opt) => {
                    const isCorrect = feedback?.kunciOpsiId === opt.id;
                    const isChosen = selectedOpsiId === opt.id;
                    let btnStyle =
                      'border-[#E7DAC3] bg-white text-[#24201C] hover:border-[#9D6BFF]';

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
                        onClick={() => void handleSelectOption(opt.id)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 text-left text-sm font-extrabold transition-all sm:text-base ${btnStyle}`}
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
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 rounded-2xl p-3.5 text-sm font-bold ${
                      feedback.benar
                        ? 'bg-[#E8FBF1] text-[#127343]'
                        : 'bg-[#FFF0EC] text-[#A83219]'
                    }`}
                  >
                    <p className="font-extrabold">
                      {feedback.benar
                        ? 'Hebat, jawabanmu benar!'
                        : 'Jawabanmu kurang tepat, yuk simak penjelasannya!'}
                    </p>
                    <p className="mt-1 font-semibold">{feedback.penjelasan}</p>
                  </motion.div>
                )}

                {feedback && (
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="clay-button mt-5 w-full cursor-pointer rounded-full bg-[#9D6BFF] px-6 py-3 text-sm font-extrabold text-white sm:text-base"
                  >
                    {currentIdx + 1 < questions.length
                      ? 'Pertanyaan Berikutnya'
                      : 'Lihat Hasil Petualangan'}
                  </button>
                )}
              </div>
            ) : null}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
