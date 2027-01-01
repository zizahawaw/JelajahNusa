import { useEffect, useRef, useState } from 'react';
import { Compass, HeartHandshake, SkipForward } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import pandoImg from '../../assets/pando.png';

interface TentangIntroProps {
  onComplete: () => void;
}

const tentangMessages = [
  'Hai, Penjelajah!',
  'Yuk kenalan lebih dekat!',
  'Tentang JELAJAHNUSA & Pando!',
];

export function TentangIntro({ onComplete }: TentangIntroProps) {
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const triggerComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(
      () => {
        onComplete();
      },
      shouldReduceMotion ? 220 : 420
    );
  };

  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        triggerComplete();
      },
      shouldReduceMotion ? 1500 : 3400
    );
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldReduceMotion]);

  if (shouldReduceMotion) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: exiting ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        className="bg-cream-canvas fixed inset-0 z-50 flex flex-col items-center justify-center px-5 py-8 text-center text-[#24201C]"
        role="dialog"
        aria-label="Splash screen Tentang JelajahNusa"
      >
        <button
          type="button"
          onClick={triggerComplete}
          className="absolute top-5 right-5 flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#5C5349] shadow-sm sm:top-7 sm:right-8 sm:text-sm"
        >
          <span>Lewati</span>
          <SkipForward className="h-3.5 w-3.5" />
        </button>
        <img
          src={pandoImg}
          alt="Pando JelajahNusa"
          className="h-44 w-44 object-contain"
        />
        <p className="font-display mt-4 text-2xl font-bold text-[#FF6B2C] sm:text-3xl">
          Tentang JELAJAHNUSA & Pando!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={exiting ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="bg-cream-canvas fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-5 py-8 text-[#24201C]"
      role="dialog"
      aria-label="Splash screen Tentang JelajahNusa"
    >
      {/* Skip Button */}
      <motion.button
        type="button"
        onClick={triggerComplete}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute top-5 right-5 z-20 flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E7DAC3] bg-white/95 px-4 py-2 text-xs font-extrabold text-[#5C5349] shadow-sm transition-colors hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:top-7 sm:right-8 sm:text-sm"
      >
        <span>Lewati</span>
        <SkipForward className="h-3.5 w-3.5" />
      </motion.button>

      {/* Soft Clay Background Clouds & Hills */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 14, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-16 left-[10%] hidden h-10 w-24 rounded-full bg-white/90 shadow-sm sm:block"
      />
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[12%] bottom-20 hidden h-12 w-12 rounded-2xl bg-[#74C947]/80 shadow-[0_6px_0_rgba(86,172,48,0.2)] sm:block"
      />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <div className="relative flex items-center justify-center">
          {/* Compass Badge */}
          <motion.div
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: -8 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 280, damping: 16 }}
            className="absolute -top-2 -left-6 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-[#FFD53D] text-[#7A5000] shadow-lg"
          >
            <Compass className="h-7 w-7" />
          </motion.div>

          {/* Pando Walking Cheerfully */}
          <motion.div
            initial={{ y: 120, opacity: 0, scale: 0.75 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 240, damping: 18 }}
          >
            <motion.img
              src={pandoImg}
              alt="Pando berjalan menyapa pengunjung"
              animate={{
                x: [-18, 18, -18],
                y: [0, -8, 0, -8, 0],
                rotate: [-3, 3, -3],
              }}
              transition={{
                x: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 1.1, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 1.1, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="w-48 select-none drop-shadow-[0_14px_20px_rgba(74,57,36,0.18)] sm:w-56"
            />
          </motion.div>

          {/* Friendly Heart Badge */}
          <motion.div
            initial={{ scale: 0, rotate: 15 }}
            animate={{ scale: 1, rotate: 8 }}
            transition={{ delay: 0.65, type: 'spring', stiffness: 280, damping: 16 }}
            className="absolute -right-5 bottom-4 z-20 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#2FC27A] text-white shadow-lg"
          >
            <HeartHandshake className="h-7 w-7" />
          </motion.div>
        </div>

        {/* Staggered Text */}
        <div className="mt-5 space-y-2">
          {tentangMessages.map((msg, idx) => (
            <motion.p
              key={msg}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + idx * 0.55, duration: 0.4 }}
              className={
                idx === 2
                  ? 'font-display text-2xl font-bold text-[#FF6B2C] sm:text-4xl'
                  : idx === 1
                    ? 'font-display text-lg font-bold text-[#24201C] sm:text-2xl'
                    : 'inline-block rounded-full bg-white/95 px-4 py-1 text-sm font-extrabold text-[#15844E] shadow-sm sm:text-base'
              }
            >
              {msg}
            </motion.p>
          ))}
        </div>

        {/* Animated Loading Dots */}
        <div
          className="mt-6 flex items-center gap-2.5"
          aria-label="Memuat halaman tentang"
        >
          {['#FF6B2C', '#FFD53D', '#2FC27A', '#3AB4F2'].map((color, i) => (
            <motion.span
              key={color}
              animate={{ y: [0, -8, 0], scale: [1, 1.2, 1] }}
              transition={{
                duration: 0.85,
                repeat: Infinity,
                delay: i * 0.16,
                ease: 'easeInOut',
              }}
              style={{ backgroundColor: color }}
              className="h-3.5 w-3.5 rounded-full shadow-sm"
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}
