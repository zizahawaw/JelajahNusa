import {
  ArrowLeft,
  Backpack,
  BookOpen,
  Compass,
  GraduationCap,
  HeartHandshake,
  Map,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import pandoImg from '../../assets/pando.png';

interface TentangPageProps {
  onBackHome: () => void;
  onGoExplore: () => void;
}

export function TentangPage({ onBackHome, onGoExplore }: TentangPageProps) {
  return (
    <section className="bg-cream-canvas flex-1 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Navigation */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#463F37] shadow-sm hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>

          <motion.button
            type="button"
            onClick={onGoExplore}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ y: 2, scale: 0.97 }}
            className="clay-button flex cursor-pointer items-center gap-2 rounded-full bg-[#FF6B2C] px-5 py-2.5 text-xs font-extrabold text-white sm:text-sm"
          >
            <Compass className="h-4 w-4" />
            <span>Mulai Jelajahi Nusantara</span>
          </motion.button>
        </div>

        {/* Main Brand-Story Poster Container */}
        <div className="clay-card overflow-hidden rounded-[36px] border-4 border-white bg-[#FFFEFA]">
          {/* 1. TOP CURVED SKY & GREEN MEADOW BANNER (inspired by Bellyboo top banner) */}
          <div className="relative overflow-hidden bg-gradient-to-b from-[#CBEBFF] via-[#E8F6FF] to-[#FFFDF7] pt-10 pb-0 text-center sm:pt-14">
            {/* Fluffy Clouds */}
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, 14, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-8 left-[6%] h-10 w-28 rounded-full bg-white/90 shadow-xs"
            >
              <div className="-mt-4 ml-5 h-8 w-14 rounded-full bg-white" />
            </motion.div>
            <motion.div
              aria-hidden="true"
              animate={{ x: [0, -14, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-10 right-[8%] hidden h-10 w-28 rounded-full bg-white/90 shadow-xs sm:block"
            >
              <div className="-mt-4 ml-5 h-8 w-14 rounded-full bg-white" />
            </motion.div>

            <div className="relative z-10 px-5">
              <h1 className="font-display text-4xl font-bold tracking-tight text-[#FF6B2C] drop-shadow-[0_4px_0_rgba(255,255,255,0.9)] sm:text-6xl">
                JELAJAHNUSA
              </h1>
              <p className="font-display mt-1 text-sm font-bold tracking-wider text-[#2C5D80] uppercase sm:text-lg">
                Petualangan Seru Mengenal Indonesia!
              </p>
            </div>

            {/* Pando & Floating Equipment on Curved Green Meadow */}
            <div className="relative mt-6 pt-4">
              {/* Floating Equipment Icons + Cute Speech Bubble */}
              <div className="relative z-20 mx-auto flex max-w-2xl items-end justify-center gap-6 px-4 sm:gap-12">
                <motion.div
                  animate={{ y: [0, -10, 0], rotate: [-6, 6, -6] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-8 hidden flex-col items-center sm:flex"
                >
                  <div className="clay-icon-squircle flex h-16 w-16 items-center justify-center rounded-2xl border-3 border-white bg-[#FFD53D] text-[#7A5000] shadow-md">
                    <Compass className="h-8 w-8" />
                  </div>
                  <span className="mt-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#7A5000] shadow-xs">
                    Kompas
                  </span>
                </motion.div>

                <div className="relative flex flex-col items-center">
                  <motion.div
                    animate={{ y: [0, -4, 0], rotate: [-2, 2, -2] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="mb-1 rounded-2xl border-2 border-[#FFD53D] bg-white px-3.5 py-1 text-xs font-extrabold text-[#24201C] shadow-sm"
                  >
                    Hai! Aku <span className="text-[#FF6B2C]">Pando!</span>
                  </motion.div>
                  <motion.div
                    animate={{
                      x: [-26, 26, -26],
                      y: [0, -10, 0, -10, 0],
                      rotate: [-3, 3, -3],
                    }}
                    transition={{
                      x: { duration: 4.6, repeat: Infinity, ease: 'easeInOut' },
                      y: { duration: 1.15, repeat: Infinity, ease: 'easeInOut' },
                      rotate: { duration: 1.15, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="relative z-20 -mb-6 w-44 select-none sm:w-52"
                  >
                    <img
                      src={pandoImg}
                      alt="Pando maskot JelajahNusa"
                      className="h-auto w-full object-contain drop-shadow-[0_12px_16px_rgba(36,32,28,0.18)]"
                    />
                  </motion.div>
                </div>

                <motion.div
                  animate={{ y: [0, 10, 0], rotate: [6, -6, 6] }}
                  transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="mb-8 hidden flex-col items-center sm:flex"
                >
                  <div className="clay-icon-squircle flex h-16 w-16 items-center justify-center rounded-2xl border-3 border-white bg-[#9D6BFF] text-white shadow-md">
                    <Backpack className="h-8 w-8" />
                  </div>
                  <span className="mt-1.5 rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-extrabold text-[#6E3AD6] shadow-xs">
                    Ransel
                  </span>
                </motion.div>
              </div>

              {/* Curved Green Meadow Hill */}
              <div className="relative z-10 h-20 w-full overflow-hidden sm:h-24">
                <div className="absolute -bottom-24 left-1/2 h-44 w-[130%] -translate-x-1/2 rounded-[50%] bg-gradient-to-b from-[#74C947] to-[#56AC30] shadow-[inset_0_8px_16px_rgba(255,255,255,0.35)]" />
              </div>
            </div>
          </div>

          {/* 2. MIDDLE BRAND STORY + CIRCULAR SIGNBOARD MOCKUP */}
          <div className="mx-auto max-w-5xl px-6 py-10 sm:px-10 sm:py-12">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="md:col-span-7">
                <h2 className="font-display text-3xl font-bold text-[#FF6B2C] sm:text-4xl">
                  JELAJAH<span className="text-[#24201C]">NUSA</span>
                </h2>
                <p className="mt-3 text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                  <strong>JELAJAHNUSA</strong> adalah media pembelajaran interaktif
                  IPAS untuk siswa Sekolah Dasar kelas 1–4. Diciptakan agar anak
                  tidak hanya membaca materi, tetapi juga menjelajahi peta
                  Indonesia, mengenal budaya, kuliner, kekayaan alam, serta bermain
                  kuis bersama maskot <strong>Pando</strong> dengan cara yang
                  aman dan menyenangkan.
                </p>
              </div>

              {/* Circular Hanging Signboard Badge (inspired by Bellyboo sign mockup) */}
              <div className="flex justify-center md:col-span-5">
                <div className="relative flex items-center justify-center rounded-[28px] border-2 border-[#EFE6D5] bg-[#FAF6ED] p-6 shadow-inner">
                  <motion.div
                    whileHover={{ rotate: 4, scale: 1.04 }}
                    className="flex h-36 w-36 flex-col items-center justify-center rounded-full border-6 border-[#24201C] bg-[#FF6B2C] text-white shadow-[0_12px_24px_rgba(36,32,28,0.22)]"
                  >
                    <Compass className="h-9 w-9 stroke-[2.5]" />
                    <span className="font-display mt-1 text-base font-bold tracking-tight">
                      JELAJAHNUSA
                    </span>
                  </motion.div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. CURVED GREEN ISLAND SHOWCASE (Siswa, Guru, Orang Tua) */}
          <div className="relative overflow-hidden bg-gradient-to-b from-[#FFFEFA] via-[#F2FAEC] to-[#74C947] px-6 pt-6 pb-12 text-center sm:px-10">
            <div className="relative z-10 mx-auto grid max-w-4xl grid-cols-1 gap-5 sm:grid-cols-3">
              <motion.div
                whileHover={{ y: -5 }}
                className="clay-card flex flex-col items-center rounded-[28px] border-3 border-white bg-[#FFFDF8] p-5"
              >
                <div className="clay-icon-squircle mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FF6B2C] text-white">
                  <GraduationCap className="h-7 w-7" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#24201C]">
                  Untuk Siswa SD
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#5C5349]">
                  Belajar peta & budaya sambil mengumpulkan poin dan lencana.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="clay-card flex flex-col items-center rounded-[28px] border-3 border-white bg-[#FFFDF8] p-5"
              >
                <div className="clay-icon-squircle mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#3AB4F2] text-white">
                  <BookOpen className="h-7 w-7" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#24201C]">
                  Untuk Guru
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#5C5349]">
                  Tampilkan materi per kawasan dan pantau progres kelas.
                </p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="clay-card flex flex-col items-center rounded-[28px] border-3 border-white bg-[#FFFDF8] p-5"
              >
                <div className="clay-icon-squircle mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#9D6BFF] text-white">
                  <HeartHandshake className="h-7 w-7" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#24201C]">
                  Untuk Orang Tua
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#5C5349]">
                  Dampingi anak belajar dengan aman dan ramah anak.
                </p>
              </motion.div>
            </div>

            <div className="relative z-10 mt-7 flex flex-col items-center">
              <p className="font-display text-2xl font-bold text-[#194716] sm:text-3xl">
                Belajar Sambil Menjelajah
              </p>
              <p className="mt-2 inline-block rounded-full bg-white/95 px-4 py-1 text-xs font-extrabold tracking-widest text-[#236B1C] uppercase shadow-xs sm:text-sm">
                Bermain Sambil Mengenal Indonesia
              </p>
            </div>
          </div>

          {/* 4. BOTTOM ANATOMY CALLOUT SECTION + Peeking Pando */}
          <div className="relative mx-auto max-w-5xl px-6 pt-10 pb-8 sm:px-10 sm:pt-12">
            <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
              <div className="border-l-4 border-[#FF6B2C] pl-5 md:col-span-5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#8A7F72]">
                  Konsep & Keamanan
                </span>
                <div className="mt-1 flex items-center gap-3">
                  <h2 className="font-display text-3xl font-bold text-[#FF6B2C]">
                    PANDO
                  </h2>
                  <motion.img
                    src={pandoImg}
                    alt="Pando kecil"
                    animate={{ rotate: [-5, 5, -5] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-12 w-12 object-contain"
                  />
                </div>
                <p className="mt-2 text-xs font-semibold leading-relaxed text-[#5C5349] sm:text-sm">
                  Maskot penjelajah ceria yang memandu anak mengenal 7 kawasan
                  dan 38 provinsi Indonesia dengan bahasa sederhana serta visual
                  ramah anak.
                </p>
              </div>

              <div className="space-y-3 md:col-span-7">
                <div className="flex items-start gap-3 rounded-2xl border-2 border-[#EFE6D5] bg-[#FAF6ED] p-4">
                  <Map className="mt-0.5 h-5 w-5 shrink-0 text-[#2FC27A]" />
                  <p className="text-xs font-semibold leading-relaxed text-[#463F37] sm:text-sm">
                    <strong>Peta & Budaya Asli:</strong> Dilengkapi 35 foto asli
                    rumah adat, kuliner, dan keindahan alam Nusantara.
                  </p>
                </div>

                <div className="flex items-start gap-3 rounded-2xl border-2 border-[#EFE6D5] bg-[#FAF6ED] p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#3AB4F2]" />
                  <p className="text-xs font-semibold leading-relaxed text-[#463F37] sm:text-sm">
                    <strong>Privasi & Aksesibilitas:</strong> Siswa cukup memakai
                    nama panggilan, kode kelas, dan PIN, serta mendukung mode{' '}
                    <code className="rounded bg-white px-1.5 py-0.5 text-[11px]">
                      reduced-motion
                    </code>
                    .
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
