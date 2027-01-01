import {
  ArrowLeft,
  MapPin,
  Home,
  Utensils,
  Mountain,
  Users,
  Trophy,
  Music,
  Shirt,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { ExploreTab, RegionData } from '../data/exploreData';
import pandoImg from '../assets/pando.png';

interface RegionDetailProps {
  region: RegionData;
  activeTab: ExploreTab;
  onChangeTab: (tab: ExploreTab) => void;
  onBackToMap: () => void;
  onStartChallenge: () => void;
  challengeCompleted: boolean;
}

const TABS: { id: ExploreTab; label: string; icon: typeof MapPin }[] = [
  { id: 'daerah', label: 'Kenali Daerah', icon: MapPin },
  { id: 'budaya', label: 'Budaya', icon: Home },
  { id: 'kuliner', label: 'Kuliner', icon: Utensils },
  { id: 'alam', label: 'Alam', icon: Mountain },
  { id: 'masyarakat', label: 'Kehidupan Masyarakat', icon: Users },
];

export function RegionDetail({
  region,
  activeTab,
  onChangeTab,
  onBackToMap,
  onStartChallenge,
  challengeCompleted,
}: RegionDetailProps) {
  return (
    <section id="detail-wilayah" className="py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="clay-card overflow-hidden rounded-[34px] border-4 border-white bg-[#FFFEFA] p-5 sm:p-8"
        >
          {/* Top Navigation Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE6D5] pb-5">
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#463F37] transition-colors hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Kembali ke Peta</span>
            </button>

            <motion.button
              type="button"
              onClick={onStartChallenge}
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ y: 2, scale: 0.97 }}
              className="clay-button flex cursor-pointer items-center gap-2 rounded-full bg-[#9D6BFF] px-5 py-2.5 text-xs font-extrabold text-white transition-colors hover:bg-[#8750F2] sm:text-sm"
            >
              <Trophy className="h-4 w-4" />
              <span>
                {challengeCompleted ? 'Ulangi Tantangan Mini' : 'Ikuti Tantangan Mini'}
              </span>
            </motion.button>
          </div>

          {/* Region Header + Pando Guide */}
          <div className="mt-6 flex flex-col items-start justify-between gap-5 rounded-[26px] bg-[#FAF6ED] p-5 sm:flex-row sm:items-center sm:p-6">
            <div>
              <span
                className={`inline-block rounded-full px-3.5 py-1 text-xs font-extrabold ${region.badgeBg}`}
              >
                {region.locationOnMap}
              </span>
              <h3 className="font-display mt-2.5 text-3xl font-bold text-[#24201C] sm:text-4xl">
                {region.name}
              </h3>
              <p className="mt-2 max-w-2xl text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                {region.summary}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-3 rounded-2xl border-2 border-white bg-white/90 px-4 py-2.5 shadow-sm">
              <img
                src={pandoImg}
                alt="Pando memandu eksplorasi"
                className="h-14 w-14 object-contain"
              />
              <div className="max-w-[170px] text-xs font-bold text-[#463F37]">
                “Pilih tab di bawah untuk mengenal {region.shortName} lebih dekat!”
              </div>
            </div>
          </div>

          {/* Category Tabs */}
          <div
            role="tablist"
            aria-label="Kategori Materi Wilayah"
            className="mt-6 flex flex-wrap gap-2"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onChangeTab(tab.id)}
                  className={`flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2 text-xs font-extrabold transition-all sm:text-sm ${
                    isActive
                      ? 'border-[#FF6B2C] bg-[#FF6B2C] text-white shadow-sm'
                      : 'border-[#EDE4D3] bg-white text-[#5C5349] hover:border-[#FF6B2C]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${region.id}-${activeTab}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-6"
            >
              {activeTab === 'daerah' && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-[24px] border-2 border-[#EFE6D5] bg-[#FFFDF8] p-5">
                    <h4 className="font-display text-xl font-bold text-[#24201C]">
                      Provinsi di {region.shortName}
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {region.provinces.map((prov) => (
                        <span
                          key={prov}
                          className="rounded-full bg-[#F3EBD9] px-3 py-1 text-xs font-extrabold text-[#4B4237]"
                        >
                          {prov}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[24px] border-2 border-[#F5E0A3] bg-[#FFFBEB] p-5">
                    <h4 className="font-display text-xl font-bold text-[#24201C]">
                      Keunikan Nusantara
                    </h4>
                    <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                      {region.keunikan}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'budaya' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] border-2 border-[#F5DDD3] bg-[#FFF9F6] p-5">
                    <div className="flex items-center gap-2 text-[#E35326]">
                      <Home className="h-5 w-5" />
                      <h4 className="font-display text-lg font-bold">Rumah Adat</h4>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#5C5349]">
                      {region.budaya.rumahAdat}
                    </p>
                  </div>

                  <div className="rounded-[24px] border-2 border-[#E6DCFA] bg-[#FAF6FF] p-5">
                    <div className="flex items-center gap-2 text-[#7B4AE2]">
                      <Shirt className="h-5 w-5" />
                      <h4 className="font-display text-lg font-bold">Pakaian Adat</h4>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#5C5349]">
                      {region.budaya.pakaianAdat}
                    </p>
                  </div>

                  <div className="rounded-[24px] border-2 border-[#F3E4BC] bg-[#FFFDF4] p-5">
                    <div className="flex items-center gap-2 text-[#C87D00]">
                      <Users className="h-5 w-5" />
                      <h4 className="font-display text-lg font-bold">Tarian Tradisional</h4>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#5C5349]">
                      {region.budaya.tarian}
                    </p>
                  </div>

                  <div className="rounded-[24px] border-2 border-[#CBE6FA] bg-[#F4FAFF] p-5">
                    <div className="flex items-center gap-2 text-[#1E75B8]">
                      <Music className="h-5 w-5" />
                      <h4 className="font-display text-lg font-bold">Alat Musik</h4>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-[#5C5349]">
                      {region.budaya.alatMusik}
                    </p>
                  </div>
                </div>
              )}

              {activeTab === 'kuliner' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {region.kuliner.map((food) => (
                    <div
                      key={food.nama}
                      className="rounded-[24px] border-2 border-[#C9EED8] bg-[#F6FFF9] p-5"
                    >
                      <span className="inline-block rounded-full bg-[#DCF7E6] px-3 py-0.5 text-xs font-extrabold text-[#167A45]">
                        Khas {food.asal}
                      </span>
                      <h4 className="font-display mt-2 text-xl font-bold text-[#24201C]">
                        {food.nama}
                      </h4>
                      <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#5C5349]">
                        {food.deskripsi}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'alam' && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {region.alam.map((item) => (
                    <div
                      key={item.nama}
                      className="rounded-[24px] border-2 border-[#CBE6FA] bg-[#F4FAFF] p-5"
                    >
                      <span className="inline-block rounded-full bg-[#DFF1FF] px-3 py-0.5 text-xs font-extrabold text-[#16679A]">
                        {item.jenis}
                      </span>
                      <h4 className="font-display mt-2 text-xl font-bold text-[#24201C]">
                        {item.nama}
                      </h4>
                      <p className="mt-1.5 text-sm font-semibold leading-relaxed text-[#5C5349]">
                        {item.deskripsi}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'masyarakat' && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className="rounded-[24px] border-2 border-[#E2D4FA] bg-[#FAF6FF] p-5">
                    <h4 className="font-display text-xl font-bold text-[#24201C]">
                      Pekerjaan Masyarakat
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {region.masyarakat.pekerjaan.map((job) => (
                        <li
                          key={job}
                          className="flex items-center gap-2 text-sm font-bold text-[#4F4563]"
                        >
                          <span className="h-2 w-2 rounded-full bg-[#9D6BFF]" />
                          <span>{job}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[24px] border-2 border-[#EFE6D5] bg-[#FFFDF8] p-5">
                    <h4 className="font-display text-xl font-bold text-[#24201C]">
                      Kegiatan Sehari-hari
                    </h4>
                    <p className="mt-2.5 text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                      {region.masyarakat.kebiasaan}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
