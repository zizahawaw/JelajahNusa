import { useState } from 'react';
import { X, CheckCircle2, Trophy, RotateCcw, Home, Utensils, Mountain, Shirt, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { ChallengeQuestion, RegionData } from '../../data/exploreData';
import pandoImg from '../../assets/pando.png';

interface MiniChallengeProps {
  region: RegionData | null;
  onClose: () => void;
  onCompleteChallenge: (
    regionId: string,
    earnedStars: number,
    earnedXp: number,
    isPerfect: boolean
  ) => void;
}

function QuestionTypeIcon({ type }: { type: ChallengeQuestion['type'] }) {
  if (type === 'rumah') return <Home className="h-5 w-5 text-[#FF6B2C]" />;
  if (type === 'kuliner') return <Utensils className="h-5 w-5 text-[#2FC27A]" />;
  if (type === 'alam') return <Mountain className="h-5 w-5 text-[#3AB4F2]" />;
  if (type === 'pakaian') return <Shirt className="h-5 w-5 text-[#9D6BFF]" />;
  return <MapPin className="h-5 w-5 text-[#E59B00]" />;
}

export function MiniChallenge({
  region,
  onClose,
  onCompleteChallenge,
}: MiniChallengeProps) {
  const [idx, setIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!region) return null;

  const questions = region.challenges;
  const currentQ = questions[idx];
  const isCorrect = selectedOpt === currentQ.correctIndex;

  const reset = () => {
    setIdx(0);
    setSelectedOpt(null);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleSelect = (optIdx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    if (optIdx === currentQ.correctIndex) {
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNext = () => {
    if (idx + 1 < questions.length) {
      setIdx((i) => i + 1);
      setSelectedOpt(null);
    } else {
      const earnedStars = Math.max(1, correctCount);
      const earnedXp = correctCount * 10 + 20;
      const isPerfect = correctCount === questions.length;
      onCompleteChallenge(region.id, earnedStars, earnedXp, isPerfect);
      setFinished(true);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#24201C]/45 p-4 backdrop-blur-sm"
        onClick={() => {
          reset();
          onClose();
        }}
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
              reset();
              onClose();
            }}
            aria-label="Tutup tantangan"
            className="absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white text-[#5C5349] shadow-sm hover:text-[#FF6B2C]"
          >
            <X className="h-5 w-5" />
          </button>

          {finished ? (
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
                Tantangan {region.shortName} Selesai!
              </h3>
              <p className="mt-2 text-sm font-bold text-[#5C5349] sm:text-base">
                Kamu menjawab benar{' '}
                <span className="text-[#FF6B2C]">
                  {correctCount} dari {questions.length}
                </span>{' '}
                soal dan mendapatkan +{correctCount * 10 + 20} poin!
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={reset}
                  className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#E5D7BF] bg-white px-5 py-3 text-sm font-extrabold text-[#24201C]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Main Lagi</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    onClose();
                  }}
                  className="clay-button flex-1 cursor-pointer rounded-full bg-[#2FC27A] px-5 py-3 text-sm font-extrabold text-white"
                >
                  Lanjut Jelajah
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-4 flex items-center gap-2.5 pr-8">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-sm">
                  <QuestionTypeIcon type={currentQ.type} />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#7B4AE2]">
                    Tantangan {region.shortName} • Soal {idx + 1}/{questions.length}
                  </p>
                </div>
              </div>

              <h3 className="font-display text-xl font-bold leading-snug text-[#24201C] sm:text-2xl">
                {currentQ.prompt}
              </h3>

              <div className="mt-5 space-y-2.5">
                {currentQ.options.map((opt, optIdx) => {
                  const optCorrect = optIdx === currentQ.correctIndex;
                  const optChosen = selectedOpt === optIdx;
                  let style =
                    'border-[#E7DAC3] bg-white text-[#24201C] hover:border-[#9D6BFF]';

                  if (selectedOpt !== null) {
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
                      key={opt.label}
                      type="button"
                      onClick={() => handleSelect(optIdx)}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 text-left transition-all ${style}`}
                    >
                      <div>
                        <p className="text-sm font-extrabold sm:text-base">
                          {opt.label}
                        </p>
                        <p className="text-xs font-semibold opacity-80">
                          {opt.hint}
                        </p>
                      </div>
                      {selectedOpt !== null && optCorrect && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2FC27A]" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-4 flex items-center gap-3 rounded-2xl p-3.5 text-sm font-bold ${
                    isCorrect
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
                      {isCorrect
                        ? 'Hebat, jawabanmu benar!'
                        : `Jawabanmu kurang tepat. Yang benar adalah "${currentQ.options[currentQ.correctIndex].label}".`}
                    </p>
                    <p className="mt-0.5 font-semibold">{currentQ.explanation}</p>
                  </div>
                </motion.div>
              )}

              {selectedOpt !== null && (
                <button
                  type="button"
                  onClick={handleNext}
                  className="clay-button mt-5 w-full cursor-pointer rounded-full bg-[#9D6BFF] px-6 py-3 text-sm font-extrabold text-white sm:text-base"
                >
                  {idx + 1 < questions.length
                    ? 'Soal Berikutnya'
                    : 'Selesaikan Tantangan'}
                </button>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
