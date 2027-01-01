import { Award, Check, Compass, Flag, Lock, Star, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ADVENTURE_BADGES,
  REGIONS_DATA,
  type ExploreProgress,
} from '../../data/exploreData';
import pandoImg from '../../assets/pando.png';

interface ProgressRewardProps {
  progress: ExploreProgress;
  recentBadgeTitle: string | null;
  onDismissNotification: () => void;
}

export function ProgressReward({
  progress,
  recentBadgeTitle,
  onDismissNotification,
}: ProgressRewardProps) {
  const totalRegions = REGIONS_DATA.length;
  const exploredCount = progress.visitedRegions.length;
  const percent = Math.round((exploredCount / totalRegions) * 100);

  // Staircase offsets (bottom-left -> top-right) on desktop
  const stepPositions = [
    'md:translate-y-20 md:ml-0',
    'md:translate-y-8 md:ml-10',
    'md:-translate-y-4 md:ml-20',
    'md:-translate-y-16 md:ml-30',
  ];

  return (
    <section className="py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Badge Unlock Toast */}
        <AnimatePresence>
          {recentBadgeTitle && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.94 }}
              className="mb-5 flex items-center justify-between gap-4 rounded-2xl border-2 border-[#FFD53D] bg-[#FFFBEB] px-5 py-3.5 shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFD53D] text-[#7A5000]">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-[#B87000]">
                    Penghargaan Baru Terbuka!
                  </p>
                  <p className="font-display text-lg font-bold text-[#24201C]">
                    Kamu meraih lencana “{recentBadgeTitle}”
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onDismissNotification}
                className="cursor-pointer rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#5C5349] shadow-sm hover:text-[#FF6B2C]"
              >
                Tutup
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Clay Staircase Progress Card */}
        <div className="clay-card relative overflow-hidden rounded-[36px] border-4 border-white bg-gradient-to-b from-[#BCE6FF] via-[#DCF2FF] to-[#EAF8E6] p-6 sm:p-8 md:p-10">
          {/* Decorative Clay Sun & Clouds */}
          <motion.div
            aria-hidden="true"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-6 right-8 h-16 w-16 rounded-full bg-[#FFE047] shadow-[0_0_28px_rgba(255,224,71,0.75),inset_0_-5px_8px_rgba(218,145,0,0.25)] sm:h-20 sm:w-20"
          />

          <motion.div
            aria-hidden="true"
            animate={{ x: [0, 12, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute top-10 left-[44%] hidden h-9 w-24 rounded-full bg-white/90 shadow-sm md:block"
          >
            <div className="-mt-3.5 ml-4 h-7 w-12 rounded-full bg-white" />
          </motion.div>

          {/* Soft Green Clay Hills at bottom */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-96 rounded-[50%] bg-[#8AD454] shadow-[inset_0_8px_14px_rgba(255,255,255,0.45)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -bottom-20 h-44 w-80 rounded-[50%] bg-[#75C443] shadow-[inset_0_8px_14px_rgba(255,255,255,0.35)]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            {/* Left Side: Title, Stats & Pando on the clay hill */}
            <div className="flex flex-col items-center text-center md:col-span-5 md:items-start md:text-left">
              <span className="inline-block rounded-full bg-white/90 px-3.5 py-1 text-xs font-extrabold text-[#6E3AD6] shadow-sm">
                Progres Petualanganmu
              </span>

              <h2 className="font-display mt-3 text-2xl font-bold leading-tight text-[#1E3A54] sm:text-3xl">
                {exploredCount} dari {totalRegions} Wilayah Telah Dijelajahi
              </h2>

              {/* Smooth rounded clay progress bar */}
              <div className="mt-4 h-4 w-full max-w-sm overflow-hidden rounded-full border-2 border-white bg-white/75 shadow-inner">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${percent}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#FF6B2C] to-[#FFD53D]"
                />
              </div>

              {/* Compact Clay Stats Pills */}
              <div className="mt-4 flex flex-wrap justify-center gap-2.5 md:justify-start">
                <div className="flex items-center gap-2 rounded-2xl border-2 border-white bg-white/95 px-3.5 py-2 shadow-sm">
                  <Zap className="h-4 w-4 text-[#E59B00]" />
                  <span className="text-xs font-extrabold text-[#24201C]">
                    {progress.xp} XP
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl border-2 border-white bg-white/95 px-3.5 py-2 shadow-sm">
                  <Star className="h-4 w-4 fill-[#FFD53D] text-[#E59B00]" />
                  <span className="text-xs font-extrabold text-[#24201C]">
                    {progress.stars} Bintang
                  </span>
                </div>

                <div className="flex items-center gap-2 rounded-2xl border-2 border-white bg-white/95 px-3.5 py-2 shadow-sm">
                  <Compass className="h-4 w-4 text-[#22A866]" />
                  <span className="text-xs font-extrabold text-[#24201C]">
                    {exploredCount}/{totalRegions} Wilayah
                  </span>
                </div>
              </div>

              {/* Pando standing on the green hill looking toward the steps */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                className="mt-5 w-36 select-none sm:w-44"
              >
                <img
                  src={pandoImg}
                  alt="Pando mendaki tangga petualangan Nusantara"
                  className="h-auto w-full object-contain drop-shadow-[0_12px_16px_rgba(30,58,84,0.22)]"
                />
              </motion.div>
            </div>

            {/* Right Side: Clay Staircase Badges (Tangga dari bawah ke atas) */}
            <div className="relative flex flex-col-reverse gap-3.5 md:col-span-7 md:py-16">
              {/* Curved dashed path behind steps on desktop */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 260"
                className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
                fill="none"
              >
                <path
                  d="M65 225 C 125 225, 115 165, 175 165 C 235 165, 225 105, 285 105 C 345 105, 335 45, 385 45"
                  stroke="#FFFFFF"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="10 10"
                  opacity="0.85"
                />
              </svg>

              {ADVENTURE_BADGES.map((badge, idx) => {
                const unlocked = progress.unlockedBadges.includes(badge.id);
                const isLast = idx === ADVENTURE_BADGES.length - 1;

                return (
                  <motion.div
                    key={badge.id}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    whileHover={{ scale: 1.03, y: -3 }}
                    className={`relative z-10 flex w-full max-w-sm items-center gap-3.5 rounded-[24px] border-3 border-white px-4 py-3.5 shadow-[0_10px_22px_rgba(30,58,84,0.14),inset_0_-3px_0_rgba(0,0,0,0.06)] transition-colors ${
                      unlocked ? 'bg-white' : 'bg-white/85'
                    } ${stepPositions[idx] ?? ''}`}
                  >
                    {/* Step Icon */}
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl shadow-[inset_0_-3px_5px_rgba(0,0,0,0.15)] ${
                        unlocked
                          ? isLast
                            ? 'bg-[#FF6B2C] text-white'
                            : 'bg-[#2FC27A] text-white'
                          : 'bg-[#EFE6D5] text-[#8A7F72]'
                      }`}
                    >
                      {unlocked ? (
                        isLast ? (
                          <Flag className="h-5 w-5" />
                        ) : (
                          <Check className="h-5 w-5 stroke-[3]" />
                        )
                      ) : (
                        <Lock className="h-4 w-4" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 text-left">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-display truncate text-base font-bold text-[#24201C]">
                          {badge.title}
                        </p>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                            unlocked
                              ? 'bg-[#E6FAEE] text-[#15844E]'
                              : 'bg-[#F3EBD9] text-[#7A7065]'
                          }`}
                        >
                          {unlocked ? 'Terbuka' : `Langkah ${idx + 1}`}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs font-semibold text-[#62584D]">
                        {badge.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
