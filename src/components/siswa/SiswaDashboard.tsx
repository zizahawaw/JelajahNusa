import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Award,
  BookOpen,
  Compass,
  Loader2,
  Star,
  Zap,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  api,
  type ApiBadge,
  type ApiProgresSiswa,
  type SiswaUser,
} from '../../services/api';
import { loadExploreProgress } from '../../lib/storage';
import pandoImg from '../../assets/pando.png';

interface SiswaDashboardProps {
  user: SiswaUser;
  onStartExplore: () => void;
  onBackHome: () => void;
}

export function SiswaDashboard({
  user,
  onStartExplore,
  onBackHome,
}: SiswaDashboardProps) {
  const [serverProgres, setServerProgres] = useState<ApiProgresSiswa | null>(
    null
  );
  const [badgeMaster, setBadgeMaster] = useState<ApiBadge[]>([]);
  const [loading, setLoading] = useState(true);
  const [offlineNote, setOfflineNote] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([
      api.getProgresSiswa(),
      api.getKawasan().catch(() => null),
    ])
      .then(([prog, kw]) => {
        if (!active) return;
        setServerProgres(prog);
        if (kw?.badge) {
          setBadgeMaster(kw.badge);
        }
        setOfflineNote(false);
      })
      .catch(() => {
        if (!active) return;
        setOfflineNote(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user.id]);

  const local = loadExploreProgress();
  const totalPoin = serverProgres?.totalPoin ?? local.xp;
  const jumlahKunjungan =
    serverProgres?.jumlahKunjungan ?? local.visitedRegions.length;
  const totalKawasan = serverProgres?.totalKawasan ?? 7;
  const jumlahMateri =
    serverProgres?.jumlahMateriDibaca ?? local.studiedMaterials.length;
  const serverBadgeCodes = serverProgres?.badge.map((b) => b.kode) ?? [];
  const activeBadges = serverProgres ? serverBadgeCodes : local.unlockedBadges;
  const displayedBadges =
    badgeMaster.length > 0 ? badgeMaster : serverProgres?.badge ?? [];

  return (
    <section className="bg-cream-canvas flex-1 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#E7DAC3] bg-white px-4 py-2 text-xs font-extrabold text-[#463F37] shadow-sm hover:border-[#FF6B2C] hover:text-[#FF6B2C] sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Beranda</span>
          </button>

          <span className="rounded-full bg-[#E6FAEE] px-4 py-1.5 text-xs font-extrabold text-[#15844E]">
            {user.kelas.nama} • Kode: {user.kelas.kodeKelas}
          </span>
        </div>

        <div className="clay-card rounded-[34px] border-4 border-white bg-gradient-to-br from-[#FFF9E6] via-[#FAF6ED] to-[#E6F6FF] p-6 sm:p-9">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="text-center md:text-left">
              <span className="inline-block rounded-full bg-[#FFE047] px-3.5 py-1 text-xs font-extrabold text-[#7A5000]">
                Dasbor Siswa
              </span>
              <h1 className="font-display mt-3 text-3xl font-bold text-[#24201C] sm:text-4xl">
                Halo, {user.namaPanggilan}!
              </h1>
              <p className="mt-2 max-w-xl text-sm font-semibold text-[#5C5349] sm:text-base">
                Lihat poin petualangan, kawasan yang sudah kamu kunjungi, dan
                lencana yang berhasil kamu kumpulkan bersama Pando.
              </p>

              <motion.button
                type="button"
                onClick={onStartExplore}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ y: 2, scale: 0.97 }}
                className="clay-button mt-5 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF6B2C] px-6 py-3 text-sm font-extrabold text-white sm:text-base"
              >
                <Compass className="h-5 w-5" />
                <span>Lanjut Jelajahi Nusantara</span>
              </motion.button>
            </div>

            <motion.img
              src={pandoImg}
              alt="Pando menyapa siswa"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
              className="h-36 w-36 object-contain drop-shadow-md sm:h-44 sm:w-44"
            />
          </div>
        </div>

        {offlineNote && (
          <div className="mt-4 rounded-2xl border-2 border-[#FFE047] bg-[#FFFBEB] px-4 py-2.5 text-xs font-bold text-[#7A5000]">
            Server backend belum aktif — menampilkan progres lokal di perangkat ini.
          </div>
        )}

        {loading ? (
          <div className="mt-8 flex items-center justify-center gap-2 py-10 text-sm font-bold text-[#62584D]">
            <Loader2 className="h-5 w-5 animate-spin text-[#FF6B2C]" />
            <span>Memuat progres belajarmu...</span>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="clay-card flex items-center gap-4 rounded-[26px] border-3 border-[#FFE69A] bg-[#FFFBEB] p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFD53D] text-[#7A5000]">
                  <Zap className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#7A5000]">Total Poin</p>
                  <p className="font-display text-2xl font-bold text-[#24201C]">
                    {totalPoin} Poin
                  </p>
                </div>
              </div>

              <div className="clay-card flex items-center gap-4 rounded-[26px] border-3 border-[#C9EED8] bg-[#F6FFF9] p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2FC27A] text-white">
                  <Compass className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#15844E]">
                    Kawasan Dikunjungi
                  </p>
                  <p className="font-display text-2xl font-bold text-[#24201C]">
                    {jumlahKunjungan} / {totalKawasan}
                  </p>
                </div>
              </div>

              <div className="clay-card flex items-center gap-4 rounded-[26px] border-3 border-[#CBE6FA] bg-[#F4FAFF] p-5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#3AB4F2] text-white">
                  <BookOpen className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#16679A]">Materi Dibaca</p>
                  <p className="font-display text-2xl font-bold text-[#24201C]">
                    {jumlahMateri} Materi
                  </p>
                </div>
              </div>
            </div>

            <div className="clay-card mt-6 rounded-[30px] border-4 border-white bg-[#FFFEFA] p-6">
              <div className="flex items-center gap-2">
                <Award className="h-5 w-5 text-[#FF6B2C]" />
                <h2 className="font-display text-xl font-bold text-[#24201C]">
                  Koleksi Lencana Petualangan
                </h2>
              </div>

              {displayedBadges.length === 0 ? (
                <p className="mt-4 text-sm font-semibold text-[#62584D]">
                  Belum ada lencana terbuka. Ayo jelajahi kawasan Nusantara!
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                  {displayedBadges.map((b) => {
                    const unlocked = activeBadges.includes(b.kode);
                    return (
                      <div
                        key={b.kode}
                        className={`rounded-2xl border-2 p-4 ${
                          unlocked
                            ? 'border-[#FFE047] bg-[#FFFDF4]'
                            : 'border-[#EFE6D5] bg-[#FAF6ED]/60 opacity-60'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                              unlocked
                                ? b.warna || 'bg-[#FFE047] text-[#7A5000]'
                                : 'bg-[#E3DAC8] text-[#7A7065]'
                            }`}
                          >
                            <Star className="h-4 w-4" />
                          </span>
                          <p className="font-display text-base font-bold text-[#24201C]">
                            {b.nama}
                          </p>
                        </div>
                        <p className="mt-2 text-xs font-semibold text-[#62584D]">
                          {b.deskripsi}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
