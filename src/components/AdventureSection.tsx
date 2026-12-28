import { useState } from 'react';
import { Compass, MapPin, Gamepad2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { IndonesiaMap3D, type Island3DData } from './IndonesiaMap3D';

const islands: Island3DData[] = [
  {
    id: 'sumatra',
    name: 'Pulau Sumatra',
    badgeBg: 'bg-[#E6FAEE] text-[#15844E]',
    direction: 'Bagian Barat Indonesia',
    culture: 'Rumah Gadang & Tari Saman',
    funFact:
      'Di Sumatra ada Danau Toba yang sangat luas dan bunga raksasa Rafflesia arnoldii!',
  },
  {
    id: 'jawa',
    name: 'Pulau Jawa',
    badgeBg: 'bg-[#FFF0E6] text-[#C84B0E]',
    direction: 'Bagian Selatan Indonesia',
    culture: 'Batik, Wayang Kulit & Angklung',
    funFact:
      'Pulau Jawa memiliki banyak gunung berapi indah dan Candi Borobudur yang terkenal di dunia.',
  },
  {
    id: 'kalimantan',
    name: 'Pulau Kalimantan',
    badgeBg: 'bg-[#E5F9F4] text-[#137C65]',
    direction: 'Bagian Tengah-Utara Indonesia',
    culture: 'Rumah Betang & Kain Sasirangan',
    funFact:
      'Kalimantan dijuluki Paru-Paru Dunia karena hutannya yang lebat dan menjadi rumah bagi orangutan!',
  },
  {
    id: 'sulawesi',
    name: 'Pulau Sulawesi',
    badgeBg: 'bg-[#F3EEFF] text-[#6636C9]',
    direction: 'Bagian Tengah-Timur Indonesia',
    culture: 'Rumah Tongkonan & Kapal Pinisi',
    funFact:
      'Bentuk Pulau Sulawesi unik seperti huruf K! Di sini hidup hewan langka Anoa dan Tarsius.',
  },
  {
    id: 'balinusra',
    name: 'Bali & Nusa Tenggara',
    badgeBg: 'bg-[#FFEBF2] text-[#C42B5E]',
    direction: 'Sebelah Timur Pulau Jawa',
    culture: 'Tari Kecak & Kain Tenun Ikat',
    funFact:
      'Di Nusa Tenggara Timur ada Pulau Komodo, satu-satunya habitat asli kadal raksasa Komodo!',
  },
  {
    id: 'maluku',
    name: 'Kepulauan Maluku',
    badgeBg: 'bg-[#EAF6FF] text-[#1868A8]',
    direction: 'Antara Sulawesi dan Papua',
    culture: 'Tari Cakalele & Pala Rempah Nusantara',
    funFact:
      'Maluku terkenal sejak dulu sebagai Kepulauan Rempah yang menghasilkan cengkeh dan pala!',
  },
  {
    id: 'papua',
    name: 'Pulau Papua',
    badgeBg: 'bg-[#FFF6DF] text-[#A86B00]',
    direction: 'Bagian Timur Indonesia',
    culture: 'Rumah Honai, Alat Musik Tifa & Noken',
    funFact:
      'Papua adalah rumah bagi burung Cenderawasih yang cantik dan Puncak Jaya yang bersalju!',
  },
];

interface AdventureSectionProps {
  onStartQuiz: () => void;
}

export function AdventureSection({ onStartQuiz }: AdventureSectionProps) {
  const [selectedIsland, setSelectedIsland] = useState<Island3DData | null>(null);

  const handleNextIsland = () => {
    if (!selectedIsland) {
      setSelectedIsland(islands[0]);
      return;
    }
    const currentIndex = islands.findIndex((i) => i.id === selectedIsland.id);
    const nextIndex = (currentIndex + 1) % islands.length;
    setSelectedIsland(islands[nextIndex]);
  };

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
            <span>Peta 3D Interaktif Nusantara</span>
          </span>

          <h2 className="font-display mt-4 text-3xl font-bold leading-tight text-[#24201C] sm:text-5xl">
            Indonesia Punya Banyak Cerita!
          </h2>

          <p className="mt-4 text-base font-semibold leading-relaxed text-[#62584D] sm:text-lg">
            Setiap pulau memiliki keunikan. Ayo temukan keindahan dan keberagaman
            Indonesia bersama Pando!
          </p>
        </motion.div>

        {/* Interactive 3D Clay Map Stage */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="clay-card relative mt-10 overflow-hidden rounded-[36px] border-4 border-white bg-[#EAF4FB] p-4 sm:p-6 md:p-8"
        >
          {/* Top Bar: Hint & Arah Mata Angin */}
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-2xl bg-white/95 px-3.5 py-2 text-xs font-extrabold text-[#1E567E] shadow-sm sm:text-sm">
              <Compass className="h-4 w-4 text-[#FF6B2C]" />
              <span>
                Pencet pulau 3D untuk memanggil Pando, atau geser untuk memutar peta!
              </span>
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

          {/* Unified 3D Clay Map */}
          <IndonesiaMap3D
            islands={islands}
            selectedIsland={selectedIsland}
            onSelectIsland={setSelectedIsland}
          />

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
                    onClick={handleNextIsland}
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
                    Pencet salah satu pulau 3D di atas!
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-[#5C5349] sm:text-base">
                    Pulau akan terangkat utuh dalam 3D dan Pando akan keluar
                    memberitahu nama serta ceritanya.
                  </p>
                </div>

                <motion.button
                  type="button"
                  onClick={handleNextIsland}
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
