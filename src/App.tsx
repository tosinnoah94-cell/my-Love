import {useEffect, useState} from 'react';
import {
  STORAGE_KEY,
  createDefaultKeepsake,
  loadKeepsake,
  saveKeepsake,
} from './data/defaultKeepsake';
import {
  KeepsakeData,
  MemoryPhoto,
  PartnerReply,
  ReasonCategory,
  StoryChapter,
} from './types/keepsake';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {StoryTimeline} from './components/StoryTimeline';
import {MemoryGallery} from './components/MemoryGallery';
import {LoveLetterSection} from './components/LoveLetterSection';
import {ReasonsAndDatesSection} from './components/ReasonsAndDatesSection';
import {PersonalizeDrawer} from './components/PersonalizeDrawer';
import {Footer} from './components/Footer';

export default function App() {
  const [keepsake, setKeepsake] = useState<KeepsakeData>(() => loadKeepsake());
  const [letterOpen, setLetterOpen] = useState(false);
  const [personalizeOpen, setPersonalizeOpen] = useState(false);

  useEffect(() => {
    saveKeepsake(keepsake);
    document.title = `For ${keepsake.herName} — Yours, Always`;
  }, [keepsake]);

  const handleOpenLetterFromHero = () => {
    setLetterOpen(true);
    const el = document.getElementById('love-letter');
    el?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const handleJumpToReasons = () => {
    const el = document.getElementById('reasons-and-dates');
    el?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const handleAddChapter = (chapter: Omit<StoryChapter, 'id' | 'number'>) => {
    setKeepsake((prev) => {
      const nextNum = String(prev.chapters.length + 1).padStart(2, '0');
      return {
        ...prev,
        chapters: [
          ...prev.chapters,
          {
            ...chapter,
            id: `ch-${Date.now()}`,
            number: nextNum,
          },
        ],
      };
    });
  };

  const handleAddMemory = (memory: Omit<MemoryPhoto, 'id' | 'figureNumber'>) => {
    setKeepsake((prev) => {
      const nextFig = `Fig. ${String(prev.memories.length + 1).padStart(2, '0')}`;
      return {
        ...prev,
        memories: [
          ...prev.memories,
          {
            ...memory,
            id: `mem-${Date.now()}`,
            figureNumber: nextFig,
          },
        ],
      };
    });
  };

  const handleRemoveMemory = (id: string) => {
    setKeepsake((prev) => ({
      ...prev,
      memories: prev.memories
        .filter((m) => m.id !== id)
        .map((m, idx) => ({
          ...m,
          figureNumber: `Fig. ${String(idx + 1).padStart(2, '0')}`,
        })),
    }));
  };

  const handleAddReply = (reply: Omit<PartnerReply, 'id' | 'createdAt'>) => {
    const today = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    setKeepsake((prev) => ({
      ...prev,
      replies: [
        ...prev.replies,
        {
          ...reply,
          id: `rep-${Date.now()}`,
          createdAt: today,
        },
      ],
    }));
  };

  const handleToggleReasonFavorite = (id: string) => {
    setKeepsake((prev) => ({
      ...prev,
      reasons: prev.reasons.map((r) =>
        r.id === id ? {...r, favorited: !r.favorited} : r
      ),
    }));
  };

  const handleAddReason = (text: string, category: ReasonCategory) => {
    setKeepsake((prev) => ({
      ...prev,
      reasons: [
        ...prev.reasons,
        {
          id: `r-${Date.now()}`,
          text,
          category,
          favorited: false,
        },
      ],
    }));
  };

  const handleToggleDateCompleted = (id: string) => {
    const today = new Date().toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
    setKeepsake((prev) => ({
      ...prev,
      dateIdeas: prev.dateIdeas.map((d) =>
        d.id === id
          ? {
              ...d,
              completed: !d.completed,
              completedAt: !d.completed ? today : undefined,
            }
          : d
      ),
    }));
  };

  const handleAddDateIdea = (title: string, mood: string, note: string) => {
    setKeepsake((prev) => ({
      ...prev,
      dateIdeas: [
        ...prev.dateIdeas,
        {
          id: `d-${Date.now()}`,
          title,
          mood,
          note,
          completed: false,
        },
      ],
    }));
  };

  const handleReset = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
      if (window.location.hash.startsWith('#gift=')) {
        window.history.replaceState(null, '', window.location.pathname);
      }
    } catch {
      // ignore storage errors
    }
    setKeepsake(createDefaultKeepsake());
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1E1918]">
      <Header onOpenPersonalize={() => setPersonalizeOpen(true)} />

      <main>
        <HeroSection
          data={keepsake}
          onReadLetter={handleOpenLetterFromHero}
          onJumpToReasons={handleJumpToReasons}
        />

        <StoryTimeline
          chapters={keepsake.chapters}
          herName={keepsake.herName}
          onAddChapter={handleAddChapter}
        />

        <MemoryGallery
          memories={keepsake.memories}
          onAddMemory={handleAddMemory}
          onRemoveMemory={handleRemoveMemory}
        />

        <LoveLetterSection
          data={keepsake}
          isOpen={letterOpen}
          onToggleOpen={setLetterOpen}
          onAddReply={handleAddReply}
        />

        <ReasonsAndDatesSection
          herName={keepsake.herName}
          reasons={keepsake.reasons}
          dateIdeas={keepsake.dateIdeas}
          onToggleReasonFavorite={handleToggleReasonFavorite}
          onAddReason={handleAddReason}
          onToggleDateCompleted={handleToggleDateCompleted}
          onAddDateIdea={handleAddDateIdea}
        />
      </main>

      <Footer
        herName={keepsake.herName}
        myName={keepsake.myName}
        startedDate={keepsake.startedDate}
        onOpenPersonalize={() => setPersonalizeOpen(true)}
      />

      <PersonalizeDrawer
        open={personalizeOpen}
        data={keepsake}
        onClose={() => setPersonalizeOpen(false)}
        onSave={setKeepsake}
        onReset={handleReset}
      />
    </div>
  );
}
