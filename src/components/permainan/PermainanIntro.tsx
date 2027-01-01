import { useEffect, useRef, useState } from 'react';
import { Gamepad2, SkipForward, Star, Trophy } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import pandoImg from '../../assets/pando.png';

interface PermainanIntroProps {
  onComplete: () => void;
}

const permainanMessages = [
  'Hai, Jagoan Nusantara!',
  'Arena permainan sudah dibuka!',
  'Yuk, main dan kumpulkan poin!',
];

export function PermainanIntro({ onComplete }: PermainanIntroProps) {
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
        aria-label="Splash screen Arena Bermain Pando"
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
          alt="Pando siap bermain"
          className="h-44 w-44 object-contain"
        />
        <p className="font-display mt-4 text-2xl font-bold text-[#FF6B2C] sm:text-3xl">
          Yuk, main dan kumpulkan poin!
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
      aria-label="Splash screen Arena Bermain Pando"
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

      {/* Soft Clay Decorations (matching JelajahNusa palette) */}
      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -10, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-16 left-[12%] hidden h-11 w-11 items-center justify-center rounded-2xl bg-[#FFE047] shadow-[inset_0_-4px_6px_rgba(0,0,0,0.12)] sm:flex"
      >
        <Star className="h-5 w-5 fill-white text-white" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 10, 0], rotate: [0, -12, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[12%] bottom-20 hidden h-12 w-12 items-center justify-center rounded-full bg-[#3EC78A] shadow-[inset_0_-4px_6px_rgba(0,0,0,0.12)] sm:flex"
      >
        <Trophy className="h-6 w-6 text-white" />
      </motion.div>

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <div className="relative flex items-center justify-center">
          {/* Gamepad Badge */}
          <motion.div
            initial={{ scale: 0, rotate: -15 }}
            animate={{ scale: 1, rotate: -8 }}
            transition={{ delay: 0.45, type: 'spring', stiffness: 280, damping: 16 }}
            className="absolute -top-2 -left-6 z-20 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-[#9D6BFF] text-white shadow-lg"
          >
            <Gamepad2 className="h-7 w-7" />
          </motion.div>

          {/* Pando Pop-in */}
          <motion.div
            initial={{ y: 120, opacity: 0, scale: 0.75 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 240, damping: 18 }}
          >
            <motion.img
              src={pandoImg}
              alt="Pando siap bermain bersama"
              animate={{ y: [0, -7, 0], rotate: [0, -3, 3, 0] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
              className="w-48 select-none drop-shadow-[0_14px_20px_rgba(74,57,36,0.18)] sm:w-56"
            />
          </motion.div>

          {/* Trophy Badge */}
          <motion.div
            initial={{ scale: 0, rotate: 15 }}
            animate={{ scale: 1, rotate: 8 }}
            transition={{ delay: 0.65, type: 'spring', stiffness: 280, damping: 16 }}
            className="absolute -right-5 bottom-4 z-20 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#FFD53D] text-[#7A5000] shadow-lg"
          >
            <Trophy className="h-7 w-7" />
          </motion.div>
        </div>

        {/* Staggered Text */}
        <div className="mt-5 space-y-2">
          {permainanMessages.map((msg, idx) => (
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
                    : 'inline-block rounded-full bg-white/95 px-4 py-1 text-sm font-extrabold text-[#6E3AD6] shadow-sm sm:text-base'
              }
            >
              {msg}
            </motion.p>
          ))}
        </div>

        {/* Animated Loading Dots */}
        <div
          className="mt-6 flex items-center gap-2.5"
          aria-label="Memuat arena permainan"
        >
          {['#FF6B2C', '#FFD53D', '#2FC27A', '#9D6BFF'].map((color, i) => (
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
