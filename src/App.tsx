import { useEffect, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/landing/HeroSection';
import { FeatureCards } from './components/landing/FeatureCards';
import { AdventureSection } from './components/landing/AdventureSection';
import { Footer } from './components/layout/Footer';
import { BackgroundMusic } from './components/layout/BackgroundMusic';
import { PandoModal, type ModalMode } from './components/landing/PandoModal';
import { ExploreIntro } from './components/explore/ExploreIntro';
import { ExplorePage } from './components/explore/ExplorePage';
import { LoginModal } from './components/auth/LoginModal';
import { SiswaDashboard } from './components/siswa/SiswaDashboard';
import { GuruDashboard } from './components/guru/GuruDashboard';
import { BelajarPage } from './components/belajar/BelajarPage';
import { BelajarIntro } from './components/belajar/BelajarIntro';
import { PermainanPage } from './components/permainan/PermainanPage';
import { PermainanIntro } from './components/permainan/PermainanIntro';
import { TentangPage } from './components/tentang/TentangPage';
import { TentangIntro } from './components/tentang/TentangIntro';
import { api, type AuthUser } from './services/api';
import { loadExploreProgress, normalizeRegionSlug } from './lib/storage';

type PageView =
  | 'home'
  | 'explore'
  | 'belajar'
  | 'permainan'
  | 'tentang'
  | 'siswa'
  | 'guru';

export function App() {
  const [view, setView] = useState<PageView>('home');
  const [showIntro, setShowIntro] = useState(false);
  const [showBelajarIntro, setShowBelajarIntro] = useState(false);
  const [showPermainanIntro, setShowPermainanIntro] = useState(false);
  const [showTentangIntro, setShowTentangIntro] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  // Restore active httpOnly session on mount if backend is running
  useEffect(() => {
    api
      .getMe()
      .then((res) => setUser(res.user))
      .catch(() => {
        // Not logged in or backend offline
      });
  }, []);

  const syncGuestToStudent = async (loggedInUser: AuthUser) => {
    if (loggedInUser.peran !== 'SISWA') return;
    try {
      const local = loadExploreProgress();
      if (local.visitedRegions.length === 0) return;
      const { kawasan } = await api.getKawasan();
      for (const localSlug of local.visitedRegions) {
        const normalized = normalizeRegionSlug(localSlug);
        const matched = kawasan.find((k) => k.slug.toLowerCase() === normalized);
        if (matched) {
          await api.catatKunjunganKawasan(matched.id).catch(() => {});
        }
      }
    } catch {
      // Ignore sync errors if offline
    }
  };

  const handleLoginSuccess = (loggedInUser: AuthUser) => {
    setUser(loggedInUser);
    if (loggedInUser.peran === 'SISWA') {
      void syncGuestToStudent(loggedInUser);
      setView('siswa');
    } else {
      setView('guru');
    }
  };

  const handleOpenDashboard = () => {
    if (!user) return;
    setView(user.peran === 'SISWA' ? 'siswa' : 'guru');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch {
      // Ignore if offline
    }
    setUser(null);
    if (view === 'siswa' || view === 'guru') {
      setView('home');
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const enterExplore = () => {
    if (showIntro) return;
    if (view === 'explore') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setShowIntro(true);
  };

  const handleIntroComplete = () => {
    setShowIntro(false);
    setView('explore');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const enterBelajar = () => {
    if (showBelajarIntro || showIntro) return;
    if (view === 'belajar') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setShowBelajarIntro(true);
  };

  const handleBelajarIntroComplete = () => {
    setShowBelajarIntro(false);
    setView('belajar');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const enterPermainan = () => {
    if (showPermainanIntro || showBelajarIntro || showIntro) return;
    if (view === 'permainan') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setShowPermainanIntro(true);
  };

  const handlePermainanIntroComplete = () => {
    setShowPermainanIntro(false);
    setView('permainan');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const enterTentang = () => {
    if (
      showTentangIntro ||
      showPermainanIntro ||
      showBelajarIntro ||
      showIntro
    ) {
      return;
    }
    if (view === 'tentang') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setShowTentangIntro(true);
  };

  const handleTentangIntroComplete = () => {
    setShowTentangIntro(false);
    setView('tentang');
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const handleNavigate = (href: string) => {
    const targetId = href.replace('#', '');
    if (targetId === 'jelajahi') {
      enterExplore();
      return;
    }
    if (targetId === 'belajar') {
      enterBelajar();
      return;
    }
    if (targetId === 'permainan') {
      enterPermainan();
      return;
    }
    if (targetId === 'tentang') {
      enterTentang();
      return;
    }
    if (view !== 'home') {
      setView('home');
      window.setTimeout(() => {
        if (targetId === 'beranda') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          scrollToSection(targetId);
        }
      }, 60);
      return;
    }
    if (targetId === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      scrollToSection(targetId);
    }
  };

  const handleSelectFeature = (targetId: string, openQuiz?: boolean) => {
    if (openQuiz || targetId === 'permainan') {
      enterPermainan();
      return;
    }
    if (targetId === 'jelajahi') {
      enterExplore();
      return;
    }
    if (targetId === 'belajar') {
      enterBelajar();
      return;
    }
    if (targetId === 'permainan') {
      enterPermainan();
      return;
    }
    if (targetId === 'tentang') {
      enterTentang();
      return;
    }
    scrollToSection(targetId);
  };

  return (
    <div className="bg-cream-canvas flex min-h-screen flex-col text-[#24201C]">
      <Navbar
        onStartAdventure={enterExplore}
        onNavigate={handleNavigate}
        user={user}
        onOpenLogin={() => setLoginOpen(true)}
        onOpenDashboard={handleOpenDashboard}
        onLogout={handleLogout}
      />

      {view === 'home' && (
        <main className="flex-1">
          <HeroSection
            onStartAdventure={enterExplore}
            onMeetPando={() => setModalMode('profile')}
          />

          <FeatureCards onSelectFeature={handleSelectFeature} />

          <AdventureSection
            onStartQuiz={enterPermainan}
            onExploreNow={enterExplore}
          />
        </main>
      )}

      {view === 'explore' && (
        <main className="flex-1">
          <ExplorePage onBackHome={() => handleNavigate('#beranda')} user={user} />
        </main>
      )}

      {view === 'belajar' && (
        <main className="flex-1">
          <BelajarPage
            onBackHome={() => handleNavigate('#beranda')}
            onGoExplore={enterExplore}
          />
        </main>
      )}

      {view === 'permainan' && (
        <main className="flex-1">
          <PermainanPage
            onBackHome={() => handleNavigate('#beranda')}
            onGoExplore={enterExplore}
            user={user}
          />
        </main>
      )}

      {view === 'tentang' && (
        <main className="flex-1">
          <TentangPage
            onBackHome={() => handleNavigate('#beranda')}
            onGoExplore={enterExplore}
          />
        </main>
      )}

      {view === 'siswa' && user?.peran === 'SISWA' && (
        <main className="flex-1">
          <SiswaDashboard
            user={user}
            onStartExplore={enterExplore}
            onBackHome={() => handleNavigate('#beranda')}
          />
        </main>
      )}

      {view === 'guru' && user && user.peran !== 'SISWA' && (
        <main className="flex-1">
          <GuruDashboard
            user={user}
            onBackHome={() => handleNavigate('#beranda')}
          />
        </main>
      )}

      <Footer onNavigate={handleNavigate} />

      <PandoModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onSwitchToQuiz={() => setModalMode('quiz')}
      />

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onSuccess={handleLoginSuccess}
      />

      {showIntro && <ExploreIntro onComplete={handleIntroComplete} />}
      {showBelajarIntro && <BelajarIntro onComplete={handleBelajarIntroComplete} />}
      {showPermainanIntro && (
        <PermainanIntro onComplete={handlePermainanIntroComplete} />
      )}
      {showTentangIntro && (
        <TentangIntro onComplete={handleTentangIntroComplete} />
      )}

      <BackgroundMusic />
    </div>
  );
}

export default App;
