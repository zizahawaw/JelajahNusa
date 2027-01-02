import { useEffect, useState } from 'react';
import { AlertCircle, Loader2, RefreshCw } from 'lucide-react';
import {
  computeUnlockedBadges,
  DEFAULT_PROGRESS,
  loadExploreProgress,
  saveExploreProgress,
  type ExploreProgress,
  type ExploreTab,
} from '../../lib/storage';
import {
  api,
  type ApiBadge,
  type ApiKategori,
  type ApiKawasan,
  type AuthUser,
} from '../../services/api';
import { ExploreHero } from './ExploreHero';
import { IndonesiaMap } from './IndonesiaMap';
import { ExploreCategories } from './ExploreCategories';
import { RegionDetail } from './RegionDetail';
import { MiniChallenge } from './MiniChallenge';
import { ProgressReward } from './ProgressReward';

interface ExplorePageProps {
  onBackHome: () => void;
  user?: AuthUser | null;
}

export function ExplorePage({ onBackHome, user }: ExplorePageProps) {
  const [progress, setProgress] = useState<ExploreProgress>(() =>
    user?.peran === 'SISWA' ? DEFAULT_PROGRESS : loadExploreProgress()
  );
  const [kawasanList, setKawasanList] = useState<ApiKawasan[]>([]);
  const [kategoriList, setKategoriList] = useState<ApiKategori[]>([]);
  const [badgeList, setBadgeList] = useState<ApiBadge[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [selectedRegion, setSelectedRegion] = useState<ApiKawasan | null>(null);
  const [activeTab, setActiveTab] = useState<ExploreTab>('daerah');
  const [challengeRegion, setChallengeRegion] = useState<ApiKawasan | null>(null);
  const [recentBadgeTitle, setRecentBadgeTitle] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await api.getKawasan();
      setKawasanList(res.kawasan);
      setKategoriList(res.kategori);
      setBadgeList(res.badge);

      if (user?.peran === 'SISWA') {
        const srv = await api.getProgresSiswa().catch(() => null);
        if (srv) {
          const completed = srv.tantanganKawasanSelesai ?? [];
          setProgress({
            visitedRegions: srv.kunjunganKawasan.map((k) => k.slug),
            completedChallenges: completed,
            studiedMaterials: srv.materiDibaca.map((m) => String(m.id)),
            perfectQuizCount: srv.riwayatPercobaan.filter(
              (p) => Boolean(p.selesaiPada) && p.skor === 100
            ).length,
            xp: srv.totalPoin,
            stars: completed.length,
            unlockedBadges: srv.badge.map((b) => b.kode),
          });
        } else {
          setProgress(DEFAULT_PROGRESS);
        }
      } else {
        setProgress(loadExploreProgress());
      }
    } catch {
      setErrorMsg(
        'Gagal memuat data kawasan dari server backend. Pastikan server berjalan di http://localhost:3000.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const updateProgressWithBadges = (next: ExploreProgress, extraBadges: ApiBadge[] = []) => {
    const isSiswa = user?.peran === 'SISWA';
    const computedIds = isSiswa ? next.unlockedBadges : computeUnlockedBadges(next, badgeList);
    const mergedIds = Array.from(
      new Set([...computedIds, ...extraBadges.map((b) => b.kode)])
    );
    const newlyUnlocked = mergedIds.find(
      (id) => !progress.unlockedBadges.includes(id)
    );
    const finalProgress: ExploreProgress = {
      ...next,
      unlockedBadges: mergedIds,
    };
    setProgress(finalProgress);
    if (!isSiswa) {
      saveExploreProgress(finalProgress);
    }

    if (newlyUnlocked) {
      const badgeObj =
        extraBadges.find((b) => b.kode === newlyUnlocked) ??
        badgeList.find((b) => b.kode === newlyUnlocked);
      if (badgeObj) {
        setRecentBadgeTitle(badgeObj.nama);
      }
    }
  };

  const handleSelectRegion = (region: ApiKawasan, tab: ExploreTab = 'daerah') => {
    setSelectedRegion(region);
    setActiveTab(tab);

    if (user?.peran === 'SISWA') {
      api
        .catatKunjunganKawasan(region.id)
        .then((res) => {
          setProgress((prev) => {
            const nextVisited = prev.visitedRegions.includes(region.slug)
              ? prev.visitedRegions
              : [...prev.visitedRegions, region.slug];
            const extraCodes = res.badgeBaru.map((b) => b.kode);
            const nextBadges = Array.from(
              new Set([...prev.unlockedBadges, ...extraCodes])
            );
            if (res.badgeBaru.length > 0) {
              setRecentBadgeTitle(res.badgeBaru[0].nama);
            }
            return {
              ...prev,
              visitedRegions: nextVisited,
              xp: prev.xp + (res.poinDiperoleh ?? 0),
              unlockedBadges: nextBadges,
            };
          });
        })
        .catch(() => {});
    } else {
      const alreadyVisited = progress.visitedRegions.includes(region.slug);
      const materialKey = `${region.slug}_${tab}`;
      const alreadyStudied = progress.studiedMaterials.includes(materialKey);

      if (!alreadyVisited || !alreadyStudied) {
        updateProgressWithBadges({
          ...progress,
          visitedRegions: alreadyVisited
            ? progress.visitedRegions
            : [...progress.visitedRegions, region.slug],
          studiedMaterials: alreadyStudied
            ? progress.studiedMaterials
            : [...progress.studiedMaterials, materialKey],
          xp: progress.xp + (alreadyVisited ? 0 : 5),
        });
      }
    }

    window.setTimeout(() => {
      document
        .getElementById('detail-wilayah')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleSelectCategory = (tab: ExploreTab) => {
    if (kawasanList.length === 0) return;
    const targetRegion = selectedRegion ?? kawasanList[1] ?? kawasanList[0];
    handleSelectRegion(targetRegion, tab);
  };

  const handleCompleteChallenge = (
    regionSlug: string,
    earnedStars: number,
    earnedXp: number,
    isPerfect: boolean,
    badgeBaru: ApiBadge[] = []
  ) => {
    const alreadyDone = progress.completedChallenges.includes(regionSlug);
    const nextCompleted = alreadyDone
      ? progress.completedChallenges
      : [...progress.completedChallenges, regionSlug];

    updateProgressWithBadges(
      {
        ...progress,
        completedChallenges: nextCompleted,
        perfectQuizCount: progress.perfectQuizCount + (isPerfect ? 1 : 0),
        stars: progress.stars + earnedStars,
        xp:
          user?.peran === 'SISWA'
            ? Math.max(progress.xp, progress.xp + earnedXp)
            : progress.xp + (alreadyDone ? 0 : earnedXp),
      },
      badgeBaru
    );
  };

  const scrollToMap = () => {
    document
      .getElementById('peta-nusantara')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-cream-canvas flex-1">
      <ExploreHero onStartExploring={scrollToMap} onBackHome={onBackHome} />

      {loading ? (
        <div className="flex items-center justify-center gap-2 py-20 text-sm font-bold text-[#62584D]">
          <Loader2 className="h-5 w-5 animate-spin text-[#FF6B2C]" />
          <span>Memuat peta & data kawasan dari server...</span>
        </div>
      ) : errorMsg ? (
        <div className="mx-auto max-w-2xl px-5 py-14 text-center">
          <div className="rounded-[28px] border-3 border-[#F7C2B2] bg-[#FFF0EC] p-6">
            <AlertCircle className="mx-auto h-9 w-9 text-[#C84B0E]" />
            <p className="mt-3 text-sm font-bold text-[#A83219]">{errorMsg}</p>
            <button
              type="button"
              onClick={() => void loadData()}
              className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#FF6B2C] px-5 py-2.5 text-xs font-extrabold text-white"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Coba Lagi</span>
            </button>
          </div>
        </div>
      ) : (
        <>
          <ProgressReward
            progress={progress}
            badges={badgeList}
            totalRegions={kawasanList.length || 7}
            recentBadgeTitle={recentBadgeTitle}
            onDismissNotification={() => setRecentBadgeTitle(null)}
          />

          <IndonesiaMap
            regions={kawasanList}
            selectedRegionSlug={selectedRegion?.slug ?? null}
            completedRegions={progress.completedChallenges}
            onSelectRegion={(region) => handleSelectRegion(region, 'daerah')}
          />

          {selectedRegion && (
            <RegionDetail
              region={selectedRegion}
              activeTab={activeTab}
              onChangeTab={setActiveTab}
              onBackToMap={() => {
                setSelectedRegion(null);
                scrollToMap();
              }}
              onStartChallenge={() => setChallengeRegion(selectedRegion)}
              challengeCompleted={progress.completedChallenges.includes(
                selectedRegion.slug
              )}
            />
          )}

          <ExploreCategories
            categories={kategoriList}
            onSelectCategory={handleSelectCategory}
          />
        </>
      )}

      <MiniChallenge
        region={challengeRegion}
        user={user}
        onClose={() => setChallengeRegion(null)}
        onCompleteChallenge={handleCompleteChallenge}
      />
    </div>
  );
}
