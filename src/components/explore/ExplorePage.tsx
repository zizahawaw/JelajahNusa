import { useEffect, useState } from 'react';
import {
  ADVENTURE_BADGES,
  REGIONS_DATA,
  computeUnlockedBadges,
  loadExploreProgress,
  saveExploreProgress,
  type ExploreProgress,
  type ExploreTab,
  type RegionData,
} from '../../data/exploreData';
import { api, type ApiKawasan, type AuthUser } from '../../services/api';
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

function normalizeSlug(slug: string): string {
  const s = slug.toLowerCase();
  if (s.includes('bali') || s.includes('nusa')) return 'balinusra';
  return s;
}

export function ExplorePage({ onBackHome, user }: ExplorePageProps) {
  const [progress, setProgress] = useState<ExploreProgress>(() =>
    loadExploreProgress()
  );
  const [kawasanList, setKawasanList] = useState<ApiKawasan[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<RegionData | null>(null);
  const [activeTab, setActiveTab] = useState<ExploreTab>('daerah');
  const [challengeRegion, setChallengeRegion] = useState<RegionData | null>(null);
  const [recentBadgeTitle, setRecentBadgeTitle] = useState<string | null>(null);

  // Load kawasan list & student progress from backend when available
  useEffect(() => {
    let active = true;

    api
      .getKawasan()
      .then((res) => {
        if (!active) return;
        setKawasanList(res.kawasan);
      })
      .catch(() => {
        // Gracefully use local data when backend is offline
      });

    if (user?.peran === 'SISWA') {
      api
        .getProgresSiswa()
        .then((srv) => {
          if (!active) return;
          setProgress((prev) => {
            const visited = Array.from(
              new Set([
                ...prev.visitedRegions,
                ...srv.kunjunganKawasan.map((k) => {
                  const found = kawasanList.find((kw) => kw.id === k.kawasanId);
                  return found ? normalizeSlug(found.slug) : String(k.kawasanId);
                }),
              ])
            );
            const next: ExploreProgress = {
              ...prev,
              visitedRegions: visited,
              xp: Math.max(prev.xp, srv.totalPoin),
            };
            next.unlockedBadges = computeUnlockedBadges(next);
            saveExploreProgress(next);
            return next;
          });
        })
        .catch(() => {
          // Ignore if offline
        });
    }

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const updateProgressWithBadges = (next: ExploreProgress) => {
    const newBadgeIds = computeUnlockedBadges(next);
    const newlyUnlocked = newBadgeIds.find(
      (id) => !next.unlockedBadges.includes(id)
    );
    const finalProgress: ExploreProgress = {
      ...next,
      unlockedBadges: newBadgeIds,
    };
    setProgress(finalProgress);
    saveExploreProgress(finalProgress);

    if (newlyUnlocked) {
      const badgeObj = ADVENTURE_BADGES.find((b) => b.id === newlyUnlocked);
      if (badgeObj) {
        setRecentBadgeTitle(badgeObj.title);
      }
    }
  };

  const handleSelectRegion = (region: RegionData, tab: ExploreTab = 'daerah') => {
    setSelectedRegion(region);
    setActiveTab(tab);

    const alreadyVisited = progress.visitedRegions.includes(region.id);
    const materialKey = `${region.id}_${tab}`;
    const alreadyStudied = progress.studiedMaterials.includes(materialKey);

    if (!alreadyVisited || !alreadyStudied) {
      updateProgressWithBadges({
        ...progress,
        visitedRegions: alreadyVisited
          ? progress.visitedRegions
          : [...progress.visitedRegions, region.id],
        studiedMaterials: alreadyStudied
          ? progress.studiedMaterials
          : [...progress.studiedMaterials, materialKey],
        xp: progress.xp + (alreadyVisited ? 0 : 5),
      });
    }

    // Sync visit to backend if logged in as SISWA
    if (user?.peran === 'SISWA') {
      const matched = kawasanList.find(
        (k) => normalizeSlug(k.slug) === region.id
      );
      if (matched) {
        api.catatKunjunganKawasan(matched.id).catch(() => {});
      }
    }

    window.setTimeout(() => {
      document
        .getElementById('detail-wilayah')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const handleSelectCategory = (tab: ExploreTab) => {
    const targetRegion = selectedRegion ?? REGIONS_DATA[1];
    handleSelectRegion(targetRegion, tab);
  };

  const handleCompleteChallenge = (
    regionId: string,
    earnedStars: number,
    earnedXp: number,
    isPerfect: boolean
  ) => {
    const alreadyDone = progress.completedChallenges.includes(regionId);
    const nextCompleted = alreadyDone
      ? progress.completedChallenges
      : [...progress.completedChallenges, regionId];

    updateProgressWithBadges({
      ...progress,
      completedChallenges: nextCompleted,
      perfectQuizCount: progress.perfectQuizCount + (isPerfect ? 1 : 0),
      stars: progress.stars + earnedStars,
      xp: progress.xp + (alreadyDone ? 0 : earnedXp),
    });
  };

  const scrollToMap = () => {
    document
      .getElementById('peta-nusantara')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-cream-canvas flex-1">
      <ExploreHero onStartExploring={scrollToMap} onBackHome={onBackHome} />

      <ProgressReward
        progress={progress}
        recentBadgeTitle={recentBadgeTitle}
        onDismissNotification={() => setRecentBadgeTitle(null)}
      />

      <IndonesiaMap
        regions={REGIONS_DATA}
        selectedRegionId={selectedRegion?.id ?? null}
        visitedRegions={progress.visitedRegions}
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
            selectedRegion.id
          )}
        />
      )}

      <ExploreCategories onSelectCategory={handleSelectCategory} />

      <MiniChallenge
        region={challengeRegion}
        onClose={() => setChallengeRegion(null)}
        onCompleteChallenge={handleCompleteChallenge}
      />
    </div>
  );
}
