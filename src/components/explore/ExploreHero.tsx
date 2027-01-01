import { ArrowLeft, Compass, Send } from 'lucide-react';
import { motion } from 'motion/react';
import pandoImg from '../../assets/pando.png';

interface ExploreHeroProps {
  onStartExploring: () => void;
  onBackHome: () => void;
}

export function ExploreHero({ onStartExploring, onBackHome }: ExploreHeroProps) {
  return (
    <section className="relative overflow-hidden pt-6 pb-10 sm:pt-10 sm:pb-14">
      {/* Decorative floating clouds, paper plane, compass, small islands */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 14, 0], y: [0, -6, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-14 left-[6%] hidden h-9 w-24 rounded-full bg-white/90 shadow-sm sm:block"
      >
        <div className="-mt-3.5 ml-4 h-7 w-12 rounded-full bg-white" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -14, 0], y: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-20 right-[8%] hidden h-8 w-20 rounded-full bg-white/85 shadow-sm lg:block"
      >
        <div className="-mt-3 ml-3 h-6 w-10 rounded-full bg-white" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], x: [0, 8, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[15%] bottom-16 hidden rounded-2xl bg-white/90 p-2.5 text-[#FF6B2C] shadow-sm md:block"
      >
        <Send className="h-5 w-5 -rotate-12" />
      </motion.div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Back to Landing Page Pill */}
        <div className="mb-6 flex items-center justify-between">
          <motion.button
            type="button"
            onClick={onBackHome}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#463F37] shadow-sm transition-colors hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </motion.button>

          <div className="hidden items-center gap-2 rounded-full bg-[#FFE69A] px-3.5 py-1.5 text-xs font-extrabold text-[#7A5000] sm:inline-flex">
            <Compass className="h-4 w-4" />
            <span>Mode Petualangan IPAS</span>
          </div>
        </div>

        {/* Hero Card */}
        <div className="clay-card relative overflow-hidden rounded-[36px] border-4 border-white bg-gradient-to-br from-[#FFFDF7] via-[#FAF6ED] to-[#FFF4D6] p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Text Content */}
            <div className="text-center md:col-span-7 md:text-left">
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="font-display text-3xl font-bold leading-tight text-[#24201C] sm:text-5xl lg:text-[54px]"
              >
                Petualanganmu Dimulai di{' '}
                <span className="text-[#FF6B2C]">Sini!</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08 }}
                className="mt-4 max-w-xl text-base font-semibold leading-relaxed text-[#62584D] sm:text-lg"
              >
                Yuk, jelajahi pulau-pulau Indonesia dan temukan keunikan budaya,
                alam, serta kehidupan masyarakatnya bersama Pando!
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.16 }}
                className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start"
              >
                <motion.button
                  type="button"
                  onClick={onStartExploring}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ y: 2, scale: 0.97 }}
                  className="clay-button flex cursor-pointer items-center gap-2.5 rounded-full bg-[#FF6B2C] px-7 py-3.5 text-base font-extrabold text-white transition-colors hover:bg-[#F55D1E]"
                >
                  <Compass className="h-5 w-5 stroke-[2.5]" />
                  <span>Mulai Menjelajah</span>
                </motion.button>
              </motion.div>
            </div>

            {/* Pando Illustration holding Indonesia Map */}
            <div className="flex justify-center md:col-span-5">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-52 select-none sm:w-64"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full bg-[#FFE047]/45 blur-2xl"
                />
                <img
                  src={pandoImg}
                  alt="Pando memegang peta Indonesia siap menemani petualangan"
                  className="relative z-10 h-auto w-full object-contain drop-shadow-[0_14px_20px_rgba(74,57,36,0.16)]"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
