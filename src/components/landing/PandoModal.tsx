import { useState } from 'react';
import { X, Star, CheckCircle2, RotateCcw, Compass, Backpack, Map } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import pandoImg from '../../assets/pando.png';

export type ModalMode = 'profile' | 'quiz' | null;

interface PandoModalProps {
  mode: ModalMode;
  onClose: () => void;
  onSwitchToQuiz: () => void;
}

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const quizQuestions: QuizQuestion[] = [
  {
    question: 'Di peta, arah mata angin yang menunjuk ke atas adalah...',
    options: ['Selatan', 'Utara', 'Timur', 'Barat'],
    correctIndex: 1,
    explanation: 'Pada peta, arah atas selalu menunjuk ke arah Utara.',
  },
  {
    question: 'Pulau Indonesia yang bentuknya unik seperti huruf K adalah...',
    options: ['Pulau Jawa', 'Pulau Sumatra', 'Pulau Sulawesi', 'Pulau Bali'],
    correctIndex: 2,
    explanation: 'Pulau Sulawesi memiliki bentuk unik menyerupai huruf K.',
  },
  {
    question: 'Rumah adat Tongkonan dan Kapal Pinisi berasal dari pulau...',
    options: ['Sulawesi', 'Kalimantan', 'Papua', 'Jawa'],
    correctIndex: 0,
    explanation: 'Rumah Tongkonan dan Kapal Pinisi berasal dari Pulau Sulawesi.',
  },
];

export function PandoModal({ mode, onClose, onSwitchToQuiz }: PandoModalProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const resetQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === quizQuestions[currentIdx].correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedOpt(null);
    } else {
      setFinished(true);
    }
  };

  const currentQuestion = quizQuestions[currentIdx];
  const isAnswerCorrect = selectedOpt === currentQuestion.correctIndex;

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
                    {score} dari {quizQuestions.length}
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
            ) : (
              <div>
                <div className="mb-4 flex items-center justify-between pr-8">
                  <span className="rounded-full bg-[#F0E6FF] px-3.5 py-1 text-xs font-extrabold text-[#6E3AD6]">
                    Pertanyaan {currentIdx + 1} / {quizQuestions.length}
                  </span>
                  <span className="text-xs font-extrabold text-[#B96A00]">
                    Skor: {score}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold leading-snug text-[#24201C] sm:text-2xl">
                  {currentQuestion.question}
                </h3>

                <div className="mt-5 space-y-2.5">
                  {currentQuestion.options.map((opt, idx) => {
                    const isCorrect = idx === currentQuestion.correctIndex;
                    const isChosen = selectedOpt === idx;
                    let btnStyle =
                      'border-[#E7DAC3] bg-white text-[#24201C] hover:border-[#9D6BFF]';

                    if (selectedOpt !== null) {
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
                        onClick={() => handleSelectOption(idx)}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 text-left text-sm font-extrabold transition-all sm:text-base ${btnStyle}`}
                      >
                        <span>{opt}</span>
                        {selectedOpt !== null && isCorrect && (
                          <CheckCircle2 className="h-5 w-5 text-[#2FC27A]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {selectedOpt !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`mt-4 rounded-2xl p-3.5 text-sm font-bold ${
                      isAnswerCorrect
                        ? 'bg-[#E8FBF1] text-[#127343]'
                        : 'bg-[#FFF0EC] text-[#A83219]'
                    }`}
                  >
                    <p className="font-extrabold">
                      {isAnswerCorrect
                        ? 'Hebat, jawabanmu benar!'
                        : `Jawabanmu kurang tepat. Jawaban yang benar adalah "${currentQuestion.options[currentQuestion.correctIndex]}".`}
                    </p>
                    <p className="mt-1 font-semibold">
                      {currentQuestion.explanation}
                    </p>
                  </motion.div>
                )}

                {selectedOpt !== null && (
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="clay-button mt-5 w-full cursor-pointer rounded-full bg-[#9D6BFF] px-6 py-3 text-sm font-extrabold text-white sm:text-base"
                  >
                    {currentIdx + 1 < quizQuestions.length
                      ? 'Pertanyaan Berikutnya'
                      : 'Lihat Hasil Petualangan'}
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
