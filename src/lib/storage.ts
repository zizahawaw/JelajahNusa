import type { ApiBadge } from '../services/api';

export type ExploreTab =
  | 'daerah'
  | 'budaya'
  | 'kuliner'
  | 'alam'
  | 'masyarakat';

export interface ExploreProgress {
  visitedRegions: string[];
  studiedMaterials: string[];
  completedChallenges: string[];
  perfectQuizCount: number;
  xp: number;
  stars: number;
  unlockedBadges: string[];
}

const STORAGE_KEY = 'jelajahnusa_explore_progress_v1';

export const DEFAULT_PROGRESS: ExploreProgress = {
  visitedRegions: [],
  studiedMaterials: [],
  completedChallenges: [],
  perfectQuizCount: 0,
  xp: 0,
  stars: 0,
  unlockedBadges: [],
};

export function normalizeRegionSlug(slug: string): string {
  const s = slug.toLowerCase();
  if (s === 'balinusra') return 'bali-nusa-tenggara';
  return s;
}

export function loadExploreProgress(): ExploreProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<ExploreProgress>;
    return {
      visitedRegions: Array.isArray(parsed.visitedRegions)
        ? Array.from(new Set(parsed.visitedRegions.map(normalizeRegionSlug)))
        : [],
      studiedMaterials: Array.isArray(parsed.studiedMaterials)
        ? parsed.studiedMaterials
        : [],
      completedChallenges: Array.isArray(parsed.completedChallenges)
        ? Array.from(new Set(parsed.completedChallenges.map(normalizeRegionSlug)))
        : [],
      perfectQuizCount:
        typeof parsed.perfectQuizCount === 'number' ? parsed.perfectQuizCount : 0,
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      stars: typeof parsed.stars === 'number' ? parsed.stars : 0,
      unlockedBadges: Array.isArray(parsed.unlockedBadges)
        ? parsed.unlockedBadges
        : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveExploreProgress(progress: ExploreProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeUnlockedBadges(
  progress: ExploreProgress,
  badges: ApiBadge[]
): string[] {
  return badges
    .filter((b) => {
      if (b.kode === 'juara_kuis') {
        return progress.perfectQuizCount >= 1;
      }
      return (
        progress.visitedRegions.length >= b.syaratKawasan &&
        progress.completedChallenges.length >= b.syaratTantangan
      );
    })
    .map((b) => b.kode);
}
