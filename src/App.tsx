import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeatureCards } from './components/FeatureCards';
import { AdventureSection } from './components/AdventureSection';
import { Footer } from './components/Footer';
import { PandoModal, type ModalMode } from './components/PandoModal';

export function App() {
  const [modalMode, setModalMode] = useState<ModalMode>(null);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleStartAdventure = () => {
    scrollToSection('jelajahi');
  };

  const handleSelectFeature = (targetId: string, openQuiz?: boolean) => {
    if (openQuiz) {
      setModalMode('quiz');
      return;
    }
    scrollToSection(targetId);
  };

  return (
    <div className="bg-cream-canvas flex min-h-screen flex-col text-[#24201C]">
      <Navbar onStartAdventure={handleStartAdventure} />

      <main className="flex-1">
        <HeroSection
          onStartAdventure={handleStartAdventure}
          onMeetPando={() => setModalMode('profile')}
        />

        <FeatureCards onSelectFeature={handleSelectFeature} />

        <AdventureSection onStartQuiz={() => setModalMode('quiz')} />
      </main>

      <Footer />

      <PandoModal
        mode={modalMode}
        onClose={() => setModalMode(null)}
        onSwitchToQuiz={() => setModalMode('quiz')}
      />
    </div>
  );
}

export default App;
