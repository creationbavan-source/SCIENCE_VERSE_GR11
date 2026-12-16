import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BookOpen,
  Compass,
  FlaskConical,
  Menu,
  Search,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AudioSystemProvider, useAudioSystem } from './store/useAudioSystem';
import { ALL_LESSONS, ProgressProvider, useProgress } from './store/useProgressStore';
import { BavanLabStationId, JourneyStage, LabId, LessonSectionId, TissueDomain } from './types/curriculum';
import { getAssistantById } from './data/assistants';
import { IdentityScreen } from './components/journey/IdentityScreen';
import { AssistantSelectView } from './components/journey/AssistantSelectView';
import { CinematicWelcomeView } from './components/journey/CinematicWelcomeView';
import { SubjectSelectView } from './components/journey/SubjectSelectView';
import { ChapterSelectView } from './components/journey/ChapterSelectView';
import { TopicSelectView } from './components/journey/TopicSelectView';
import { BavanLabWorld, mapLabIdToStation } from './components/lab/BavanLabWorld';
import { SoundSettingsModal } from './components/audio/SoundSettingsModal';
import { HomeView } from './components/views/HomeView';
import { LessonsView } from './components/views/LessonsView';
import { LabsHubView } from './components/views/LabsHubView';
import { MicroscopeView } from './components/views/MicroscopeView';
import { DiagramsView } from './components/views/DiagramsView';
import { ActivitiesView } from './components/views/ActivitiesView';
import { ExamArenaView } from './components/views/ExamArenaView';
import { RevisionView } from './components/views/RevisionView';
import { SearchGlossaryModal } from './components/views/SearchGlossaryModal';

type AppRoute =
  | JourneyStage
  | 'labs';

const TOOL_SUBTABS: { id: AppRoute; label: string }[] = [
  { id: 'overview', label: 'Lab Dashboard' },
  { id: 'labs', label: '3D Labs Hub (7)' },
  { id: 'microscope', label: 'Virtual Microscope' },
  { id: 'diagrams', label: 'Diagrams (1.1–1.22)' },
  { id: 'activities', label: 'Activities & Assignments' },
  { id: 'revision', label: 'Smart Revision' },
];

const AppShell: React.FC = () => {
  const { state, resetProgress } = useProgress();
  const { settings, playSfx, toggleMute, stopSpeech, setAmbienceScene } = useAudioSystem();

  const [route, setRoute] = useState<AppRoute>(() => {
    if (!state.studentName) return 'identity';
    if (!state.selectedAssistant) return 'assistant';
    if (!state.onboardingCompleted) return 'welcome';
    return 'chapters';
  });

  const [lessonTarget, setLessonTarget] = useState<{
    id?: LessonSectionId;
    domain?: TissueDomain;
  }>({ id: state.lastOpenedTopic });
  const [labTarget, setLabTarget] = useState<LabId | undefined>(undefined);
  const [bavanStationTarget, setBavanStationTarget] = useState<BavanLabStationId | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [soundModalOpen, setSoundModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const assistant = getAssistantById(state.selectedAssistant);

  const navigate = (nextRoute: AppRoute) => {
    playSfx('click');
    setRoute(nextRoute);
    setMobileMenuOpen(false);
    if (nextRoute !== 'bavan-lab') {
      setAmbienceScene('academy');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openLessons = (domain?: TissueDomain, lessonId?: LessonSectionId) => {
    setLessonTarget({ domain, id: lessonId });
    navigate('learning');
  };

  const openLab = (labId?: LabId) => {
    setLabTarget(labId);
    navigate('labs');
  };

  const openBavanLab = (labId?: LabId) => {
    playSfx('door');
    setBavanStationTarget(mapLabIdToStation(labId));
    setMobileMenuOpen(false);
    setRoute('bavan-lab');
  };

  const isToolsGroup =
    route === 'overview' ||
    route === 'labs' ||
    route === 'microscope' ||
    route === 'diagrams' ||
    route === 'activities' ||
    route === 'revision';

  const isImmersiveRoute =
    route === 'identity' ||
    route === 'assistant' ||
    route === 'welcome' ||
    route === 'bavan-lab';

  return (
    <div className="min-h-screen flex flex-col bg-[#050811] text-slate-100">
      {/* Three-Zone Top Bar (Hidden during full-screen onboarding & BAVAN LAB 3D world) */}
      {!isImmersiveRoute && (
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050811]/95">
          <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-6">
            {/* Zone 1: Single text wordmark */}
            <button
              type="button"
              onClick={() => navigate('chapters')}
              className="text-base sm:text-xl font-bold tracking-tight text-white font-display whitespace-nowrap shrink-0 cursor-pointer min-h-[44px] inline-flex items-center"
            >
              BAVAN BIOVERSE
            </button>

            {/* Zone 2: 5 concise single-line navigation links */}
            <nav className="hidden md:flex items-center gap-5 text-sm font-medium text-slate-300">
              <button
                type="button"
                onClick={() => navigate('chapters')}
                className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  route === 'chapters' || route === 'subjects' || route === 'topics'
                    ? 'text-emerald-400 underline underline-offset-8'
                    : ''
                }`}
              >
                Journey
              </button>
              <button
                type="button"
                onClick={() => openLessons(undefined, state.lastOpenedTopic)}
                className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  route === 'learning' ? 'text-emerald-400 underline underline-offset-8' : ''
                }`}
              >
                Lessons
              </button>
              <button
                type="button"
                onClick={() => openBavanLab()}
                className="hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer text-cyan-300 font-semibold"
              >
                BAVAN LAB
              </button>
              <button
                type="button"
                onClick={() => navigate('overview')}
                className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isToolsGroup ? 'text-emerald-400 underline underline-offset-8' : ''
                }`}
              >
                Lab Tools
              </button>
              <button
                type="button"
                onClick={() => navigate('exam')}
                className={`hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  route === 'exam' ? 'text-emerald-400 underline underline-offset-8' : ''
                }`}
              >
                Exam Arena
              </button>
            </nav>

            {/* Zone 3: Audio/Mentor trigger + Primary Search action + Mobile Menu */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  toggleMute();
                }}
                title={settings.muted ? 'Unmute Audio' : 'Mute Audio'}
                aria-label={settings.muted ? 'Unmute Audio' : 'Mute Audio'}
                className="min-w-[44px] min-h-[44px] p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-200 hover:border-cyan-400/50 cursor-pointer inline-flex items-center justify-center"
              >
                {settings.muted ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : (
                  <Volume2 className="w-4 h-4 text-cyan-400" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setSoundModalOpen(true);
                }}
                title="Sound, Motion & Mentor Settings"
                aria-label="Sound, Motion & Mentor Settings"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 min-h-[44px] rounded-lg text-xs font-medium bg-slate-900 border border-white/10 text-slate-200 hover:border-cyan-400/50 cursor-pointer whitespace-nowrap"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-emerald-400" />
                <span>{assistant.name}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  setSearchOpen(true);
                }}
                aria-label="Search and Glossary"
                className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 min-h-[44px] rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Search className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                <span className="hidden sm:inline">Search &amp; Glossary</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                className="md:hidden min-w-[44px] min-h-[44px] p-2 rounded-lg bg-slate-900 border border-white/10 text-slate-200 cursor-pointer inline-flex items-center justify-center"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-white/10 bg-[#070b16] px-4 py-3 grid grid-cols-2 gap-2">
              {[
                { id: 'chapters' as AppRoute, label: 'Chapter Journey' },
                { id: 'topics' as AppRoute, label: 'Topic Explorer (21)' },
                { id: 'learning' as AppRoute, label: 'AI Lessons (1–21)' },
                { id: 'bavan-lab' as AppRoute, label: 'BAVAN LAB (10 Stations)' },
                { id: 'overview' as AppRoute, label: 'Lab Dashboard' },
                { id: 'labs' as AppRoute, label: '3D Labs Hub (7)' },
                { id: 'microscope' as AppRoute, label: 'Microscope' },
                { id: 'diagrams' as AppRoute, label: 'Diagrams (1.1–1.22)' },
                { id: 'activities' as AppRoute, label: 'Activities & Tasks' },
                { id: 'revision' as AppRoute, label: 'Smart Revision' },
                { id: 'exam' as AppRoute, label: 'Exam Arena' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    item.id === 'bavan-lab' ? openBavanLab() : navigate(item.id)
                  }
                  className={`p-2.5 rounded-lg text-xs font-medium text-left border cursor-pointer ${
                    route === item.id
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                      : 'bg-slate-900 border-white/10 text-slate-200'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setSoundModalOpen(true);
                }}
                className="p-2.5 rounded-lg text-xs font-medium text-left border bg-slate-900 border-white/10 text-cyan-300 cursor-pointer"
              >
                Mentor &amp; Audio ({assistant.name})
              </button>
            </div>
          )}
        </header>
      )}

      {/* Main Content Container */}
      <main
        className={
          isImmersiveRoute
            ? 'flex-1 w-full'
            : 'flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 pt-5 pb-24 md:py-8'
        }
      >
        {/* Workspace Sub-Navigation for Lab Tools */}
        {isToolsGroup && (
          <div className="mb-6 flex flex-wrap items-center gap-1.5 p-1 bg-slate-900/90 border border-white/10 rounded-xl w-fit">
            {TOOL_SUBTABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => navigate(t.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  route === t.id
                    ? 'bg-cyan-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={state.reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={state.reducedMotion ? {} : { opacity: 0, y: -4 }}
            transition={{ duration: 0.16 }}
          >
            {route === 'identity' && (
              <IdentityScreen
                onEnter={() => {
                  if (state.selectedAssistant && state.onboardingCompleted) {
                    setRoute('chapters');
                  } else if (state.selectedAssistant) {
                    setRoute('welcome');
                  } else {
                    setRoute('assistant');
                  }
                }}
              />
            )}

            {route === 'assistant' && (
              <AssistantSelectView
                onSelectComplete={() => setRoute('welcome')}
              />
            )}

            {route === 'welcome' && (
              <CinematicWelcomeView
                onContinue={() => setRoute('subjects')}
              />
            )}

            {route === 'subjects' && (
              <SubjectSelectView
                onSelectSubject={() => setRoute('chapters')}
              />
            )}

            {route === 'chapters' && (
              <ChapterSelectView
                onStartFromBeginning={() => openLessons(undefined, ALL_LESSONS[0].id)}
                onSelectSpecificTopic={() => navigate('topics')}
                onResumeTopic={(lessonId) => openLessons(undefined, lessonId)}
                onEnterBavanLab={() => openBavanLab()}
                onOpenExamArena={() => navigate('exam')}
                onOpenOverview={() => navigate('overview')}
              />
            )}

            {route === 'topics' && (
              <TopicSelectView
                onSelectTopic={(lessonId) => openLessons(undefined, lessonId)}
                onBackToChapters={() => navigate('chapters')}
              />
            )}

            {route === 'learning' && (
              <LessonsView
                key={`${lessonTarget.domain ?? 'all'}-${lessonTarget.id ?? 'first'}`}
                initialDomain={lessonTarget.domain}
                initialLessonId={lessonTarget.id}
                onOpenLab={(labId) => openLab(labId)}
                onOpenBavanLab={(labId) => openBavanLab(labId)}
              />
            )}

            {route === 'bavan-lab' && (
              <BavanLabWorld
                initialStationId={bavanStationTarget}
                onExitWorld={() => navigate('chapters')}
              />
            )}

            {route === 'overview' && (
              <HomeView
                onStartLearning={(domain) => openLessons(domain)}
                onExplore3D={() => openLab()}
                onOpenBavanLab={() => openBavanLab()}
                onOpenExamArena={() => navigate('exam')}
                onOpenMicroscope={() => navigate('microscope')}
                onOpenDiagrams={() => navigate('diagrams')}
                onOpenActivities={() => navigate('activities')}
                onOpenRevision={() => navigate('revision')}
              />
            )}

            {route === 'labs' && (
              <LabsHubView key={labTarget ?? 'default'} initialLabId={labTarget} />
            )}
            {route === 'microscope' && <MicroscopeView />}
            {route === 'diagrams' && <DiagramsView />}
            {route === 'activities' && <ActivitiesView />}
            {route === 'revision' && (
              <RevisionView onJumpToLesson={(id) => openLessons(undefined, id)} />
            )}
            {route === 'exam' && (
              <ExamArenaView onJumpToLesson={(id) => openLessons(undefined, id)} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Clean Laboratory Footer */}
      {!isImmersiveRoute && (
        <footer className="border-t border-white/10 bg-[#040710] pt-5 pb-24 md:pb-5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <div className="text-center sm:text-left">
              BAVAN BIOVERSE · Grade 11 Science Part I · Chapter 01: Living Tissues (Sri Lankan Syllabus)
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => navigate('subjects')}
                className="hover:text-white cursor-pointer py-1"
              >
                Subjects
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hover:text-white cursor-pointer py-1"
              >
                Glossary
              </button>
              <button
                type="button"
                onClick={() => navigate('diagrams')}
                className="hover:text-white cursor-pointer py-1"
              >
                Figures 1.1–1.22
              </button>
              <button
                type="button"
                onClick={() => {
                  stopSpeech();
                  resetProgress();
                  setRoute('identity');
                }}
                className="text-slate-500 hover:text-rose-300 cursor-pointer py-1"
              >
                Reset Local Progress
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Fixed Thumb-Zone Bottom Navigation Bar (Mobile Only) */}
      {!isImmersiveRoute && (
        <nav
          aria-label="Mobile quick navigation"
          className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#070b16]/95 border-t border-white/12 pb-safe"
        >
          <div className="grid grid-cols-4 h-14">
            <button
              type="button"
              onClick={() => navigate('chapters')}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer ${
                route === 'chapters' || route === 'topics' || route === 'subjects'
                  ? 'text-emerald-400'
                  : 'text-slate-400'
              }`}
            >
              <Compass className="w-5 h-5" />
              <span>Journey</span>
            </button>
            <button
              type="button"
              onClick={() => openLessons(undefined, state.lastOpenedTopic)}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer ${
                route === 'learning' ? 'text-emerald-400' : 'text-slate-400'
              }`}
            >
              <BookOpen className="w-5 h-5" />
              <span>Lessons</span>
            </button>
            <button
              type="button"
              onClick={() => openBavanLab()}
              className="flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold text-cyan-300 cursor-pointer"
            >
              <FlaskConical className="w-5 h-5" />
              <span>BAVAN LAB</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('exam')}
              className={`flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold cursor-pointer ${
                route === 'exam' ? 'text-emerald-400' : 'text-slate-400'
              }`}
            >
              <Award className="w-5 h-5" />
              <span>Exam</span>
            </button>
          </div>
        </nav>
      )}

      <SearchGlossaryModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onJumpToLesson={(id) => openLessons(undefined, id)}
        onJumpToDiagrams={() => navigate('diagrams')}
      />

      <SoundSettingsModal
        open={soundModalOpen}
        onClose={() => setSoundModalOpen(false)}
        onSwitchAssistant={() => navigate('assistant')}
        onSwitchIdentity={() => navigate('identity')}
      />
    </div>
  );
};

export default function App() {
  return (
    <ProgressProvider>
      <AudioSystemProvider>
        <AppShell />
      </AudioSystemProvider>
    </ProgressProvider>
  );
}
