import { useState } from 'react';
import { Compass, MapPin, Gamepad2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import petaIndonesiaImg from '../../assets/peta-indonesia.jpg';
import pandoImg from '../../assets/pando.png';

interface IslandStory {
  id: string;
  name: string;
  badgeBg: string;
  direction: string;
  culture: string;
  funFact: string;
  x: string;
  y: string;
  hitWidth: string;
  hitHeight: string;
}

const islands: IslandStory[] = [
  {
    id: 'sumatra',
    name: 'Pulau Sumatra',
    badgeBg: 'bg-[#E6FAEE] text-[#15844E]',
    direction: 'Bagian Barat Indonesia',
    culture: 'Rumah Gadang & Tari Saman',
    funFact:
      'Di Sumatra ada Danau Toba yang sangat luas dan bunga raksasa Rafflesia arnoldii!',
    x: '15%',
    y: '51%',
    hitWidth: '20%',
    hitHeight: '38%',
  },
  {
    id: 'jawa',
    name: 'Pulau Jawa',
    badgeBg: 'bg-[#FFF0E6] text-[#C84B0E]',
    direction: 'Bagian Selatan Indonesia',
    culture: 'Batik, Wayang Kulit & Angklung',
    funFact:
      'Pulau Jawa memiliki banyak gunung berapi indah dan Candi Borobudur yang terkenal di dunia.',
    x: '34%',
    y: '79%',
    hitWidth: '22%',
    hitHeight: '14%',
  },
  {
    id: 'kalimantan',
    name: 'Pulau Kalimantan',
    badgeBg: 'bg-[#E5F9F4] text-[#137C65]',
    direction: 'Bagian Tengah-Utara Indonesia',
    culture: 'Rumah Betang & Kain Sasirangan',
    funFact:
      'Kalimantan dijuluki Paru-Paru Dunia karena hutannya yang lebat dan menjadi rumah bagi orangutan!',
    x: '41%',
    y: '45%',
    hitWidth: '20%',
    hitHeight: '34%',
  },
  {
    id: 'sulawesi',
    name: 'Pulau Sulawesi',
    badgeBg: 'bg-[#F3EEFF] text-[#6636C9]',
    direction: 'Bagian Tengah-Timur Indonesia',
    culture: 'Rumah Tongkonan & Kapal Pinisi',
    funFact:
      'Bentuk Pulau Sulawesi unik seperti huruf K! Di sini hidup hewan langka Anoa dan Tarsius.',
    x: '57%',
    y: '51%',
    hitWidth: '16%',
    hitHeight: '32%',
  },
  {
    id: 'balinusra',
    name: 'Bali & Nusa Tenggara',
    badgeBg: 'bg-[#FFEBF2] text-[#C42B5E]',
    direction: 'Sebelah Timur Pulau Jawa',
    culture: 'Tari Kecak & Kain Tenun Ikat',
    funFact:
      'Di Nusa Tenggara Timur ada Pulau Komodo, satu-satunya habitat asli kadal raksasa Komodo!',
    x: '55%',
    y: '84%',
    hitWidth: '20%',
    hitHeight: '14%',
  },
  {
    id: 'maluku',
    name: 'Kepulauan Maluku',
    badgeBg: 'bg-[#EAF6FF] text-[#1868A8]',
    direction: 'Antara Sulawesi dan Papua',
    culture: 'Tari Cakalele & Pala Rempah Nusantara',
    funFact:
      'Maluku terkenal sejak dulu sebagai Kepulauan Rempah yang menghasilkan cengkeh dan pala!',
    x: '73%',
    y: '53%',
    hitWidth: '13%',
    hitHeight: '28%',
  },
  {
    id: 'papua',
    name: 'Pulau Papua',
    badgeBg: 'bg-[#FFF6DF] text-[#A86B00]',
    direction: 'Bagian Timur Indonesia',
    culture: 'Rumah Honai, Alat Musik Tifa & Noken',
    funFact:
      'Papua adalah rumah bagi burung Cenderawasih yang cantik dan Puncak Jaya yang bersalju!',
    x: '89%',
    y: '62%',
    hitWidth: '18%',
    hitHeight: '32%',
  },
];

interface AdventureSectionProps {
  onStartQuiz: () => void;
  onExploreNow: () => void;
}

export function AdventureSection({
  onStartQuiz,
  onExploreNow,
}: AdventureSectionProps) {
  const [selectedIsland, setSelectedIsland] = useState<IslandStory | null>(null);

  return (
    <section id="jelajahi" className="bg-[#FAF6ED] py-16 sm:py-22">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE69A] px-4 py-1 text-xs font-extrabold tracking-wide text-[#7A5000] sm:text-sm">
            <MapPin className="h-4 w-4" />
            <span>Peta Interaktif Nusantara</span>
          </span>

          <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-[#24201C] sm:text-5xl">
            Indonesia Punya Banyak Cerita!
          </h2>

          <p className="mt-4 text-base font-semibold leading-relaxed text-[#62584D] sm:text-lg">
            Setiap pulau memiliki keunikan. Ayo temukan keindahan dan keberagaman
            Indonesia bersama Pando!
          </p>
        </motion.div>

        {/* Interactive Real Indonesia Map Stage */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="clay-card relative mt-10 overflow-hidden rounded-[36px] border-4 border-white bg-[#2E86C1] p-4 sm:p-6 md:p-8"
        >
          {/* Top Bar: Hint & Arah Mata Angin */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/95 px-3.5 py-2 text-xs font-extrabold text-[#1E567E] shadow-sm sm:text-sm">
              <Compass className="h-4 w-4 text-[#FF6B2C]" />
              <span>Klik pulau di peta untuk memanggil Pando dan melihat ceritanya!</span>
            </div>

            <div
              aria-label="Arah Mata Angin"
              className="hidden h-13 w-13 shrink-0 flex-col items-center justify-center rounded-full border-2 border-white bg-[#FFF8E6] text-[10px] font-black text-[#8B5A12] shadow-sm sm:flex"
            >
              <span>U</span>
              <div className="flex w-full items-center justify-between px-1.5">
                <span>B</span>
                <span className="h-2 w-2 rounded-full bg-[#FF6B2C]" />
                <span>T</span>
              </div>
              <span>S</span>
            </div>
          </div>

          {/* Real Indonesia Clay Map Image with Clickable Island Hotspots */}
          <div className="relative mx-auto overflow-hidden rounded-[26px] border-4 border-white/85 shadow-lg select-none">
            <img
              src={petaIndonesiaImg}
              alt="Peta Kepulauan Indonesia"
              className="block h-auto w-full object-cover"
            />

            {islands.map((island) => {
              const isSelected = selectedIsland?.id === island.id;
              return (
                <button
                  key={island.id}
                  type="button"
                  onClick={() => setSelectedIsland(island)}
                  aria-label={`Pilih ${island.name}`}
                  style={{
                    left: island.x,
                    top: island.y,
                    width: island.hitWidth,
                    height: island.hitHeight,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                >
                  <span className="relative inline-flex items-center justify-center">
                    {!isSelected && (
                      <span className="absolute inline-flex h-7 w-7 animate-ping rounded-full bg-[#FFE047]/70 sm:h-8 sm:w-8" />
                    )}
                    <span
                      className={`relative inline-flex h-4 w-4 rounded-full border-2 border-white shadow-md transition-transform group-hover:scale-125 sm:h-5 sm:w-5 ${
                        isSelected ? 'scale-125 bg-[#FF6B2C]' : 'bg-[#FFD53D]'
                      }`}
                    />
                  </span>
                </button>
              );
            })}

            {/* Pando pops out right at the clicked island */}
            <AnimatePresence>
              {selectedIsland && (
                <motion.div
                  key={`pando-${selectedIsland.id}`}
                  initial={{ opacity: 0, y: 26, scale: 0.45, rotate: -8 }}
                  animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                  exit={{ opacity: 0, y: 14, scale: 0.6 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                  style={{
                    left:
                      selectedIsland.id === 'papua'
                        ? '80%'
                        : selectedIsland.id === 'sumatra'
                          ? '18%'
                          : selectedIsland.x,
                    top:
                      selectedIsland.id === 'jawa' ||
                      selectedIsland.id === 'balinusra'
                        ? '68%'
                        : selectedIsland.y,
                  }}
                  className="pointer-events-none absolute z-30 flex -translate-x-1/2 -translate-y-full flex-col items-center"
                >
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: 0.06,
                      type: 'spring',
                      stiffness: 380,
                      damping: 20,
                    }}
                    className="relative mb-1 whitespace-nowrap rounded-2xl border-2 border-[#FFD53D] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#24201C] shadow-[0_8px_18px_rgba(0,0,0,0.25)] sm:px-4 sm:py-2 sm:text-sm"
                  >
                    <span>Ini </span>
                    <span className="text-[#FF6B2C]">{selectedIsland.name}!</span>
                    <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#FFD53D] bg-white" />
                  </motion.div>

                  <motion.img
                    src={pandoImg}
                    alt={`Pando menunjuk ${selectedIsland.name}`}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    className="h-16 w-16 object-contain drop-shadow-[0_10px_14px_rgba(0,0,0,0.3)] sm:h-22 sm:w-22"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Selected Island Story Card */}
          <AnimatePresence mode="wait">
            {selectedIsland ? (
              <motion.div
                key={selectedIsland.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-5 flex flex-col items-start justify-between gap-5 rounded-[26px] border-2 border-white bg-white/95 p-5 shadow-sm sm:flex-row sm:items-center sm:p-6"
              >
                <div className="space-y-2 text-left">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-extrabold ${selectedIsland.badgeBg}`}
                    >
                      {selectedIsland.direction}
                    </span>
                    <span className="text-xs font-bold text-[#7C7165]">
                      Budaya: {selectedIsland.culture}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#24201C]">
                    {selectedIsland.name}
                  </h3>
                  <p className="max-w-2xl text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                    {selectedIsland.funFact}
                  </p>
                </div>

                <div className="flex w-full shrink-0 flex-col gap-2.5 sm:w-auto sm:flex-row">
                  <motion.button
                    type="button"
                    onClick={onExploreNow}
                    whileHover={{ y: -2, scale: 1.03 }}
                    whileTap={{ y: 2, scale: 0.97 }}
                    className="clay-button flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF6B2C] px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#F55D1E] sm:text-base"
                  >
                    <Compass className="h-4 w-4" />
                    <span>Jelajahi Sekarang</span>
                  </motion.button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty-prompt"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-5 flex flex-col items-center justify-between gap-4 rounded-[26px] border-2 border-white bg-white/95 p-5 text-center shadow-sm sm:flex-row sm:p-6 sm:text-left"
              >
                <div>
                  <h3 className="font-display text-xl font-bold text-[#24201C] sm:text-2xl">
                    Pilih salah satu pulau di atas!
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#5C5349] sm:text-base">
                    Klik titik kuning di peta untuk memanggil Pando dan membaca
                    ceritanya, atau langsung mulai petualangan lengkap.
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={onExploreNow}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ y: 2, scale: 0.97 }}
                  className="clay-button flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#FF6B2C] px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#F55D1E] sm:text-base"
                >
                  <Compass className="h-4 w-4" />
                  <span>Jelajahi Sekarang</span>
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Mini Permainan Callout Bar */}
        <motion.div
          id="permainan"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[28px] border-2 border-[#E6DCFA] bg-[#F7F3FF] px-6 py-5 text-center sm:flex-row sm:px-8 sm:text-left"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#9D6BFF] text-white shadow-[0_4px_0_#7645D9]">
              <Gamepad2 className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-[#24201C] sm:text-xl">
                Siap Uji Pengetahuanmu?
              </h3>
              <p className="text-sm font-semibold text-[#5E5470]">
                Jawab 3 pertanyaan seru dari Pando dan kumpulkan bintang penjelajah!
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            onClick={onStartQuiz}
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ y: 2, scale: 0.97 }}
            className="clay-button shrink-0 cursor-pointer rounded-full bg-[#9D6BFF] px-6 py-3 text-sm font-extrabold text-white transition-colors hover:bg-[#8B55F7] sm:text-base"
          >
            Main Kuis Pando
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
