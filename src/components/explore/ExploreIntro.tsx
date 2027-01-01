import { useEffect, useRef, useState } from 'react';
import { Compass, Footprints, SkipForward } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import pandoImg from '../../assets/pando.png';

interface ExploreIntroProps {
  onComplete: () => void;
}

const introMessages = [
  'Hai, Petualang!',
  'Pando sudah siap!',
  'Yuk, kita jelajahi Nusantara!',
];

export function ExploreIntro({ onComplete }: ExploreIntroProps) {
  const [exiting, setExiting] = useState(false);
  const completedRef = useRef(false);
  const shouldReduceMotion = useReducedMotion();

  const triggerComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setExiting(true);
    window.setTimeout(() => {
      onComplete();
    }, shouldReduceMotion ? 220 : 480);
  };

  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        triggerComplete();
      },
      shouldReduceMotion ? 1600 : 3900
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
        className="bg-cream-canvas fixed inset-0 z-50 flex flex-col items-center justify-center px-5 py-8 text-center"
        role="dialog"
        aria-label="Animasi pembuka Jelajahi Nusantara"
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
          alt="Pando siap berpetualang"
          className="h-44 w-44 object-contain"
        />
        <p className="font-display mt-4 text-2xl font-bold text-[#FF6B2C] sm:text-3xl">
          Yuk, kita jelajahi Nusantara!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={
        exiting
          ? { opacity: 0, scale: 1.08 }
          : { opacity: 1, scale: 1 }
      }
      transition={{ duration: 0.45, ease: 'easeInOut' }}
      className="bg-cream-canvas fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden px-5 py-8"
      role="dialog"
      aria-label="Animasi pembuka Jelajahi Nusantara"
    >
      {/* Skip Button */}
      <motion.button
        type="button"
        onClick={triggerComplete}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="absolute top-5 right-5 z-20 flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#E7DAC3] bg-white/95 px-4 py-2 text-xs font-extrabold text-[#5C5349] shadow-sm transition-colors hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:top-7 sm:right-8 sm:text-sm"
      >
        <span>Lewati</span>
        <SkipForward className="h-3.5 w-3.5" />
      </motion.button>

      {/* Light Parallax Decorative Elements (Clouds, Little Islands, Compass, Stars) */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 18, 0], y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-14 left-[8%] h-10 w-28 rounded-full bg-white/90 shadow-sm"
      >
        <div className="-mt-4 ml-5 h-8 w-14 rounded-full bg-white" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -16, 0], y: [0, 10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-20 right-[10%] hidden h-9 w-24 rounded-full bg-white/85 shadow-sm sm:block"
      >
        <div className="-mt-3 ml-4 h-7 w-12 rounded-full bg-white" />
      </motion.div>

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, -12, 0], rotate: [0, 12, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-16 left-[12%] hidden h-12 w-12 rounded-2xl bg-[#7AC142]/80 shadow-[0_6px_0_rgba(82,139,37,0.25)] sm:block"
      />

      <motion.div
        aria-hidden="true"
        animate={{ y: [0, 10, 0], rotate: [0, -15, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[12%] bottom-20 hidden h-10 w-10 rounded-full bg-[#FFD53D] shadow-[inset_0_-4px_6px_rgba(0,0,0,0.12)] sm:block"
      />

      {/* Main Animated Stage */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center text-center">
        {/* Scene 2: Pop-up Map & Spinning Compass */}
        <div className="relative flex items-end justify-center">
          {/* Pop-up Indonesia Map Card behind/beside Pando */}
          <motion.div
            initial={{ opacity: 0, scale: 0.3, y: 40, rotate: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0, rotate: -4 }}
            transition={{
              delay: 0.75,
              type: 'spring',
              stiffness: 260,
              damping: 16,
            }}
            className="clay-card -mr-6 mb-4 hidden rounded-3xl border-4 border-white bg-[#DFF3FF] p-3.5 shadow-lg sm:block"
          >
            <svg viewBox="0 0 180 90" className="h-20 w-40" fill="none">
              <path
                d="M12 24C22 18 32 34 45 50C40 58 24 44 12 24Z"
                fill="#0F93AA"
              />
              <path
                d="M46 60C62 56 80 58 92 64C88 70 64 70 46 64Z"
                fill="#7AC142"
              />
              <path
                d="M66 24C78 16 94 18 96 34C94 46 74 48 66 36Z"
                fill="#D5DC35"
              />
              <path
                d="M104 28C116 24 124 30 118 42C122 48 110 54 104 42Z"
                fill="#E36F2A"
              />
              <path
                d="M132 32C148 24 166 34 170 54C158 58 140 50 132 32Z"
                fill="#D7AD25"
              />
            </svg>
          </motion.div>

          {/* Scene 1: Pando Jumps Up & Waves */}
          <motion.div
            initial={{ y: 180, opacity: 0, scale: 0.75 }}
            animate={{
              y: [180, -18, 0],
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: 0.85,
              times: [0, 0.65, 1],
              ease: 'easeOut',
            }}
            className="relative"
          >
            {/* Gentle wave / hat-bobbing motion */}
            <motion.div
              animate={{
                rotate: [0, -4, 4, -3, 0],
                y: [0, -6, 0],
              }}
              transition={{
                delay: 0.85,
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-48 select-none sm:w-56"
            >
              <img
                src={pandoImg}
                alt="Pando siap berpetualang"
                className="h-auto w-full object-contain drop-shadow-[0_14px_20px_rgba(74,57,36,0.18)]"
              />
            </motion.div>

            {/* Spinning Compass Badge popping out */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.95,
                type: 'spring',
                stiffness: 320,
                damping: 16,
              }}
              className="absolute -top-2 -right-3 flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-[#FFD53D] shadow-lg"
            >
              <motion.div
                animate={{ rotate: [0, 360] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              >
                <Compass className="h-7 w-7 text-[#24201C] stroke-[2.4]" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scene 3: Staggered Messages */}
        <div className="mt-5 space-y-2">
          {introMessages.map((msg, idx) => (
            <motion.p
              key={msg}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.55 + idx * 0.65,
                duration: 0.45,
                ease: 'easeOut',
              }}
              className={
                idx === 2
                  ? 'font-display text-2xl font-bold text-[#FF6B2C] sm:text-4xl'
                  : idx === 1
                    ? 'font-display text-xl font-bold text-[#24201C] sm:text-2xl'
                    : 'inline-block rounded-full bg-white/90 px-4 py-1 text-sm font-extrabold text-[#B85D14] shadow-sm sm:text-base'
              }
            >
              {msg}
            </motion.p>
          ))}
        </div>

        {/* Creative Footprint Loading Indicator (no rigid loading bar) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-7 flex items-center gap-3"
          aria-label="Memuat petualangan"
        >
          {[0, 1, 2, 3].map((step) => (
            <motion.div
              key={step}
              animate={{
                opacity: [0.25, 1, 0.25],
                y: [0, -5, 0],
                scale: [0.9, 1.15, 0.9],
              }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: step * 0.22,
                ease: 'easeInOut',
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm"
            >
              <Footprints className="h-4 w-4 text-[#FF6B2C]" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
