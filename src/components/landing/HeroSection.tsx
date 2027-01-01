import { Compass } from 'lucide-react';
import { motion } from 'motion/react';
import pandoImg from '../../assets/pando.png';

interface HeroSectionProps {
  onStartAdventure: () => void;
  onMeetPando: () => void;
}

export function HeroSection({ onStartAdventure, onMeetPando }: HeroSectionProps) {
  return (
    <section
      id="beranda"
      className="relative overflow-hidden pt-10 pb-0 sm:pt-14 md:pt-16"
    >
      {/* Subtle floating playful decorations */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-14 left-[7%] hidden h-10 w-10 rounded-full bg-[#FFE047] opacity-80 shadow-[inset_0_-4px_6px_rgba(0,0,0,0.12)] sm:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 12, 0], rotate: [0, -8, 0] }}
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
        className="pointer-events-none absolute top-28 right-[8%] hidden h-8 w-8 rounded-2xl bg-[#3EC78A] opacity-80 shadow-[inset_0_-4px_6px_rgba(0,0,0,0.12)] sm:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="pointer-events-none absolute bottom-32 left-[12%] hidden h-6 w-6 rounded-full bg-[#4EA8FF] opacity-75 shadow-[inset_0_-3px_5px_rgba(0,0,0,0.12)] lg:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 9, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        className="pointer-events-none absolute bottom-40 right-[13%] hidden h-7 w-7 rounded-full bg-[#9D6BFF] opacity-75 shadow-[inset_0_-3px_5px_rgba(0,0,0,0.12)] lg:block"
      />

      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-[#24201C] sm:text-6xl md:text-[68px]"
        >
          Yuk, Jelajahi{' '}
          <span className="text-[#FF6B2C]">Indonesia!</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="mx-auto mt-5 max-w-2xl text-base font-semibold leading-relaxed text-[#62584D] sm:text-lg md:text-xl"
        >
          Temukan keindahan pulau, budaya, dan keunikan Nusantara melalui
          petualangan belajar yang menyenangkan.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.22 }}
          className="mt-8 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4"
        >
          <motion.button
            type="button"
            onClick={onStartAdventure}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ y: 2, scale: 0.97 }}
            className="clay-button flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#FF6B2C] px-7 py-3.5 text-base font-extrabold text-white transition-colors hover:bg-[#F55D1E] sm:w-auto sm:text-lg"
          >
            <Compass className="h-5 w-5 stroke-[2.5]" />
            <span>Mulai Petualangan</span>
          </motion.button>

          <motion.button
            type="button"
            onClick={onMeetPando}
            whileHover={{ y: -3, scale: 1.03 }}
            whileTap={{ y: 2, scale: 0.97 }}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-7 py-3.5 text-base font-extrabold text-[#24201C] shadow-[0_6px_0_#E7DAC3] transition-colors hover:border-[#FFD53D] hover:bg-[#FFFDF7] sm:w-auto sm:text-lg"
          >
            <span>Kenali Pando</span>
          </motion.button>
        </motion.div>

        {/* Pando Mascot Centerpiece peeking up from bottom of hero */}
        <div className="relative mx-auto mt-8 flex justify-center sm:mt-10">
          {/* Soft warm glow behind Pando */}
          <div
            aria-hidden="true"
            className="absolute bottom-0 h-44 w-72 rounded-full bg-[#FFE373]/55 blur-2xl sm:h-56 sm:w-96"
          />

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.28, type: 'spring', bounce: 0.35 }}
            className="relative z-10 flex flex-col items-center"
          >
            {/* Friendly greeting badge */}
            <motion.button
              type="button"
              onClick={onMeetPando}
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-1 cursor-pointer rounded-2xl border-2 border-[#EADEC9] bg-white px-4 py-1.5 text-xs font-extrabold text-[#463F37] shadow-sm transition-colors hover:border-[#FF6B2C] sm:text-sm"
            >
              Hai! Aku <span className="text-[#FF6B2C]">Pando</span>, teman jelajahmu!
            </motion.button>

            {/* Mascot Image - transparent PNG */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="-mb-5 w-60 select-none sm:-mb-7 sm:w-72 md:w-80"
            >
              <img
                src={pandoImg}
                alt="Pando maskot penjelajah JelajahNusa bertopi safari dengan peta Indonesia dan kompas"
                className="h-auto w-full object-contain drop-shadow-[0_14px_20px_rgba(74,57,36,0.16)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
