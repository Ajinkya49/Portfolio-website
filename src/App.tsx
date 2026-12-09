import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ROOMS, type ProjectCategory } from './data/portfolio';
import { computeRoomProgress, type RoomProgressState } from './utils/navigation';
import { Header } from './components/Header';
import { HeroHall } from './components/HeroHall';
import { RecruiterFitBar } from './components/RecruiterFitBar';
import { ProjectsSection } from './components/ProjectsSection';
import { EngineeringRoom } from './components/EngineeringRoom';
import { ExperienceSection } from './components/ExperienceSection';
import { RecognitionSection } from './components/RecognitionSection';
import { ChronologySection } from './components/ChronologySection';
import { StatementContactSection } from './components/StatementContactSection';
import { ResumeModal } from './components/ResumeModal';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [projectCategory, setProjectCategory] = useState<ProjectCategory>('all');
  const [roomProgress, setRoomProgress] = useState<RoomProgressState>(() =>
    computeRoomProgress(ROOMS, [0], 160)
  );

  const handleCloseResume = useCallback(() => setResumeOpen(false), []);

  const handleJumpToProject = (projectId: string) => {
    setProjectCategory('all');
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.getElementById(projectId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    });
  };

  const handleSelectDiscipline = (category: Exclude<ProjectCategory, 'all'>) => {
    setProjectCategory(category);
    window.requestAnimationFrame(() => {
      const workEl = document.getElementById('work');
      if (workEl) {
        workEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  useEffect(() => {
    let rafId = 0;

    const updateRoom = () => {
      const tops = ROOMS.map((room) => {
        const el = document.getElementById(room.id);
        return el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY;
      });
      const triggerY = Math.min(220, window.innerHeight * 0.28);
      setRoomProgress(computeRoomProgress(ROOMS, tops, triggerY));
    };

    const onScrollOrResize = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateRoom);
    };

    updateRoom();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F1EFEB] text-[#141311] selection:bg-[#EA4C1E] selection:text-[#F1EFEB]">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#141311] focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F1EFEB]"
        >
          Skip to the projects
        </a>

        <Header
          roomProgress={roomProgress}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main>
          <HeroHall
            onOpenResume={() => setResumeOpen(true)}
            onSelectDiscipline={handleSelectDiscipline}
          />
          <RecruiterFitBar onJumpToProject={handleJumpToProject} />
          <ProjectsSection
            category={projectCategory}
            onCategoryChange={setProjectCategory}
          />
          <EngineeringRoom />
          <ExperienceSection />
          <RecognitionSection />
          <ChronologySection />
          <StatementContactSection onOpenResume={() => setResumeOpen(true)} />
        </main>

        <ResumeModal open={resumeOpen} onClose={handleCloseResume} />
      </div>
    </MotionConfig>
  );
}
