import {
  ArrowLeft,
  MapPin,
  Home,
  Utensils,
  Mountain,
  Users,
  Trophy,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import type { ExploreTab } from '../../lib/storage';
import type { ApiKawasan } from '../../services/api';
import pandoImg from '../../assets/pando.png';

interface RegionDetailProps {
  region: ApiKawasan;
  activeTab: ExploreTab;
  onChangeTab: (tab: ExploreTab) => void;
  onBackToMap: () => void;
  onStartChallenge: () => void;
  challengeCompleted: boolean;
}

const TABS: {
  id: ExploreTab;
  label: string;
  icon: typeof MapPin;
  activeBg: string;
}[] = [
  { id: 'daerah', label: 'Kenali Daerah', icon: MapPin, activeBg: 'bg-[#FF6B2C]' },
  { id: 'budaya', label: 'Budaya', icon: Home, activeBg: 'bg-[#E55835]' },
  { id: 'kuliner', label: 'Kuliner', icon: Utensils, activeBg: 'bg-[#22A866]' },
  { id: 'alam', label: 'Alam', icon: Mountain, activeBg: 'bg-[#2096D4]' },
  {
    id: 'masyarakat',
    label: 'Kehidupan Masyarakat',
    icon: Users,
    activeBg: 'bg-[#8650F2]',
  },
];

function RealPhotoCard({
  src,
  alt,
  caption,
}: {
  src: string | null | undefined;
  alt: string;
  caption: string;
}) {
  return (
    <div className="overflow-hidden rounded-[24px] border-3 border-white bg-white shadow-md">
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F2E9D8]">
        {src ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs font-bold text-[#7A7065]">
            Gambar belum tersedia
          </div>
        )}
      </div>
      <div className="px-4 py-2.5 text-xs font-extrabold text-[#463F37]">
        {caption}
      </div>
    </div>
  );
}

export function RegionDetail({
  region,
  activeTab,
  onChangeTab,
  onBackToMap,
  onStartChallenge,
  challengeCompleted,
}: RegionDetailProps) {
  const shortName = region.namaPendek || region.nama;
  const photoPath = (tab: ExploreTab) => region.gambarTab?.[tab] ?? null;

  return (
    <section id="detail-wilayah" className="py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="clay-card overflow-hidden rounded-[36px] border-4 border-white bg-[#FFFEFA] p-5 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5">
            <button
              type="button"
              onClick={onBackToMap}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#463F37] shadow-sm transition-colors hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:text-sm"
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

          <div className="relative overflow-hidden rounded-[28px] border-3 border-white bg-gradient-to-br from-[#FFF8E3] via-[#FAF6ED] to-[#E6F6FF] p-5 shadow-inner sm:p-7">
            <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <div className="md:col-span-8">
                <span
                  className={`inline-block rounded-full px-3.5 py-1 text-xs font-extrabold shadow-xs ${
                    region.badgeBg || 'bg-[#FFF0E6] text-[#B84C10]'
                  }`}
                >
                  {region.lokasiPeta || `${region.jumlahProvinsi} provinsi`}
                </span>
                <h3 className="font-display mt-2.5 text-3xl font-bold text-[#24201C] sm:text-4xl">
                  {region.nama}
                </h3>
                <p className="mt-2 max-w-2xl text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                  {region.deskripsi}
                </p>
              </div>

              <div className="flex items-center justify-center md:col-span-4 md:justify-end">
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex items-center gap-3 rounded-[24px] border-3 border-white bg-white/95 px-4 py-3 shadow-md"
                >
                  <img
                    src={pandoImg}
                    alt="Pando memandu eksplorasi"
                    className="h-16 w-16 shrink-0 object-contain"
                  />
                  <div className="text-left text-xs font-extrabold leading-snug text-[#463F37]">
                    <span className="text-[#FF6B2C]">Pando:</span> “Lihat gambar asli
                    dan pelajari keunikan {shortName}!”
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Kategori Materi Wilayah"
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <motion.button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onChangeTab(tab.id)}
                  className={`flex cursor-pointer items-center gap-2 rounded-full border-2 px-4 py-2.5 text-xs font-extrabold transition-all sm:text-sm ${
                    isActive
                      ? `border-transparent ${tab.activeBg} text-white shadow-[0_4px_0_rgba(0,0,0,0.14)]`
                      : 'border-[#EDE4D3] bg-white text-[#5C5349] hover:border-[#FF6B2C]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </motion.button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${region.slug}-${activeTab}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="mt-6"
            >
              {activeTab === 'daerah' && (
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <RealPhotoCard
                      src={photoPath('daerah')}
                      alt={`Kenali ${region.nama}`}
                      caption={`Pesona ${region.nama}`}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 lg:col-span-7">
                    <div className="clay-card rounded-[26px] border-3 border-[#CBE6FA] bg-[#F4FAFF] p-5">
                      <h4 className="font-display text-xl font-bold text-[#24201C]">
                        Provinsi di {shortName}
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {region.provinsi.map((prov) => (
                          <span
                            key={prov}
                            className="rounded-full border border-[#BDE2FA] bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#1E4E6E]"
                          >
                            {prov}
                          </span>
                        ))}
                      </div>
                    </div>

                    {region.keunikan && (
                      <div className="clay-card rounded-[26px] border-3 border-[#F5E0A3] bg-[#FFFBEB] p-5">
                        <h4 className="font-display text-xl font-bold text-[#24201C]">
                          Keunikan Nusantara
                        </h4>
                        <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                          {region.keunikan}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'budaya' && region.budayaDetail && (
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <RealPhotoCard
                      src={photoPath('budaya')}
                      alt={`Budaya ${region.nama}`}
                      caption={`Budaya Khas ${shortName}`}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                    <div className="clay-card rounded-[24px] border-3 border-[#F5DDD3] bg-[#FFF9F6] p-5">
                      <h4 className="font-display text-lg font-bold text-[#E35326]">
                        Rumah Adat
                      </h4>
                      <p className="mt-1.5 text-sm font-semibold text-[#5C5349]">
                        {region.budayaDetail.rumahAdat}
                      </p>
                    </div>
                    <div className="clay-card rounded-[24px] border-3 border-[#E6DCFA] bg-[#FAF6FF] p-5">
                      <h4 className="font-display text-lg font-bold text-[#7B4AE2]">
                        Pakaian Adat
                      </h4>
                      <p className="mt-1.5 text-sm font-semibold text-[#5C5349]">
                        {region.budayaDetail.pakaianAdat}
                      </p>
                    </div>
                    <div className="clay-card rounded-[24px] border-3 border-[#F7D2E2] bg-[#FFF6FA] p-5">
                      <h4 className="font-display text-lg font-bold text-[#C42B5E]">
                        Tarian Tradisional
                      </h4>
                      <p className="mt-1.5 text-sm font-semibold text-[#5C5349]">
                        {region.budayaDetail.tarian}
                      </p>
                    </div>
                    <div className="clay-card rounded-[24px] border-3 border-[#F3E4BC] bg-[#FFFDF4] p-5">
                      <h4 className="font-display text-lg font-bold text-[#B87D00]">
                        Alat Musik
                      </h4>
                      <p className="mt-1.5 text-sm font-semibold text-[#5C5349]">
                        {region.budayaDetail.alatMusik}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'kuliner' && (
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <RealPhotoCard
                      src={photoPath('kuliner')}
                      alt={`Kuliner ${region.nama}`}
                      caption={`Kuliner Lezat ${shortName}`}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                    {(region.kulinerDetail || []).map((food) => (
                      <div
                        key={food.nama}
                        className="clay-card rounded-[24px] border-3 border-[#C9EED8] bg-[#F6FFF9] p-5"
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
                </div>
              )}

              {activeTab === 'alam' && (
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <RealPhotoCard
                      src={photoPath('alam')}
                      alt={`Alam ${region.nama}`}
                      caption={`Keindahan Alam ${shortName}`}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                    {(region.alamDetail || []).map((item) => (
                      <div
                        key={item.nama}
                        className="clay-card rounded-[24px] border-3 border-[#CBE6FA] bg-[#F4FAFF] p-5"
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
                </div>
              )}

              {activeTab === 'masyarakat' && region.masyarakatDetail && (
                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <RealPhotoCard
                      src={photoPath('masyarakat')}
                      alt={`Kehidupan masyarakat ${region.nama}`}
                      caption={`Aktivitas Masyarakat ${shortName}`}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 lg:col-span-7">
                    <div className="clay-card rounded-[24px] border-3 border-[#E2D4FA] bg-[#FAF6FF] p-5">
                      <h4 className="font-display text-xl font-bold text-[#24201C]">
                        Pekerjaan Masyarakat
                      </h4>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {region.masyarakatDetail.pekerjaan.map((job) => (
                          <span
                            key={job}
                            className="rounded-full border border-[#DFD0FA] bg-white px-3.5 py-1 text-xs font-extrabold text-[#4F4563]"
                          >
                            {job}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="clay-card rounded-[24px] border-3 border-[#C9EED8] bg-[#F6FFF9] p-5">
                      <h4 className="font-display text-xl font-bold text-[#24201C]">
                        Kegiatan Sehari-hari
                      </h4>
                      <p className="mt-2 text-sm font-semibold leading-relaxed text-[#5C5349] sm:text-base">
                        {region.masyarakatDetail.kebiasaan}
                      </p>
                    </div>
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
