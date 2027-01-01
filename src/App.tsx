import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeatureCards } from './components/FeatureCards';
import { AdventureSection } from './components/AdventureSection';
import { Footer } from './components/Footer';
import { PandoModal, type ModalMode } from './components/PandoModal';
import { ExploreIntro } from './components/ExploreIntro';
import { ExplorePage } from './components/ExplorePage';
import { LoginModal } from './components/LoginModal';
import { api, type AuthUser } from './services/api';
import { loadExploreProgress } from './data/exploreData';

type PageView = 'home' | 'explore';

export function App() {
  const [view, setView] = useState<PageView>('home');
  const [showIntro, setShowIntro] = useState(false);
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
        const matched = kawasan.find((k) => {
          const s = k.slug.toLowerCase();
          return (
            s === localSlug ||
            (localSlug === 'balinusra' &&
              (s.includes('bali') || s.includes('nusa')))
          );
        });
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
    void syncGuestToStudent(loggedInUser);
  };

  const handleLogout = async () => {
    try {
      await api.logout();
    } catch {
      // Ignore if offline
    }
    setUser(null);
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

  const handleNavigate = (href: string) => {
    const targetId = href.replace('#', '');
    if (targetId === 'jelajahi') {
      enterExplore();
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
    if (openQuiz) {
      setModalMode('quiz');
      return;
    }
    if (targetId === 'jelajahi') {
      enterExplore();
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
        onLogout={handleLogout}
      />

      {view === 'home' ? (
        <main className="flex-1">
          <HeroSection
            onStartAdventure={enterExplore}
            onMeetPando={() => setModalMode('profile')}
          />

          <FeatureCards onSelectFeature={handleSelectFeature} />

          <AdventureSection
            onStartQuiz={() => setModalMode('quiz')}
            onExploreNow={enterExplore}
          />
        </main>
      ) : (
        <main className="flex-1">
          <ExplorePage onBackHome={() => handleNavigate('#beranda')} user={user} />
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
    </div>
  );
}

export default App;
