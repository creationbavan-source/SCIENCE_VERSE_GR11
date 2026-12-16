import React from 'react';
import {
  Award,
  BookOpen,
  Box,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Microscope,
  Play,
  Sparkles,
  Target,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BADGE_DEFINITIONS } from '../../data/examAndRevisionData';
import { getAssistantById } from '../../data/assistants';
import { useProgress } from '../../store/useProgressStore';
import { HeroLabCanvas } from '../three/HeroLabCanvas';
import { TissueDomain } from '../../types/curriculum';

interface HomeViewProps {
  onStartLearning: (domain?: TissueDomain) => void;
  onExplore3D: () => void;
  onOpenExamArena: () => void;
  onOpenMicroscope: () => void;
  onOpenDiagrams: () => void;
  onOpenActivities: () => void;
  onOpenRevision: () => void;
  onOpenBavanLab?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onStartLearning,
  onExplore3D,
  onOpenExamArena,
  onOpenMicroscope,
  onOpenDiagrams,
  onOpenActivities,
  onOpenRevision,
  onOpenBavanLab,
}) => {
  const {
    state,
    level,
    levelTitle,
    nextLevelXp,
    chapterMasteryPercent,
    examReadinessScore,
    completeDailyChallengeItem,
  } = useProgress();
  const assistant = getAssistantById(state.selectedAssistant);

  const progressTrend = [
    { stage: 'Plant 1–5', score: Math.min(100, state.completedLessons.filter((id) => ['tissue-definition', 'plant-classification', 'meristematic-tissues', 'permanent-tissues', 'parenchyma'].includes(id)).length * 20) },
    { stage: 'Plant 6–10', score: Math.min(100, state.completedLessons.filter((id) => ['collenchyma', 'sclerenchyma', 'xylem', 'phloem', 'xylem-vs-phloem'].includes(id)).length * 20) },
    { stage: 'Animal 11–15', score: Math.min(100, state.completedLessons.filter((id) => ['animal-overview', 'epithelial-tissue', 'connective-tissue', 'blood-tissue', 'muscle-overview'].includes(id)).length * 20) },
    { stage: 'Animal 16–21', score: Math.min(100, Math.round((state.completedLessons.filter((id) => ['smooth-muscle', 'skeletal-muscle', 'cardiac-muscle', 'muscle-comparison', 'nervous-tissue', 'neuron-types'].includes(id)).length / 6) * 100)) },
  ];

  const dailyTasks = [
    {
      id: 'dc-lesson',
      label: 'Pass 1 Lesson Checkpoint',
      done: state.completedLessons.length >= 1,
      xp: 30,
      action: () => onStartLearning(),
    },
    {
      id: 'dc-scope',
      label: 'Identify 1 Microscope Slide',
      done: state.microscopeSolvedIds.length >= 1,
      xp: 30,
      action: onOpenMicroscope,
    },
    {
      id: 'dc-exam',
      label: 'Answer 2 Exam Questions',
      done: state.examAnsweredIds.length >= 2,
      xp: 40,
      action: onOpenExamArena,
    },
  ];

  return (
    <div className="space-y-12">
      {/* HERO LABORATORY STAGE */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
          <div className="text-xs font-medium text-emerald-400 tracking-wide">
            Grade 11 Science Part I · Sri Lankan Syllabus · Pages 1–19
          </div>

          <div className="space-y-3">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              BAVAN BIOVERSE
            </h1>
            <h2 className="text-xl sm:text-2xl font-semibold text-cyan-300">
              Chapter 01: Living Tissues{state.studentName ? ` · Welcome, ${state.studentName}` : ''}
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Step inside an interactive 3D biological research universe with {assistant.name} as your personal guide, built strictly around the Sri Lankan Grade 11 Science textbook. Inspect plant stems, growing meristems, vascular transport, blood cells, muscle contractions, and myelinated neurons in spatial 3D.
            </p>
          </div>

          {/* Primary Action Trio */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onStartLearning()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Play className="w-4 h-4" />
              Start Learning
            </button>
            <button
              type="button"
              onClick={onOpenBavanLab ?? onExplore3D}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-cyan-500/15 border border-cyan-400/40 text-cyan-200 hover:bg-cyan-500/25 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Box className="w-4 h-4" />
              Enter BAVAN LAB
            </button>
            <button
              type="button"
              onClick={onOpenExamArena}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold bg-slate-900 border border-white/15 text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Award className="w-4 h-4 text-violet-400" />
              Exam Arena
            </button>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#0a1020] border border-white/10 max-w-md">
            <img
              src={assistant.avatar}
              alt={assistant.name}
              referrerPolicy="no-referrer"
              className="w-11 h-11 rounded-lg object-cover object-top border border-white/20 shrink-0"
            />
            <div className="min-w-0">
              <div className="text-xs font-bold text-white truncate">
                AI Guide: {assistant.name} · {assistant.codename}
              </div>
              <div className="text-[11px] text-slate-400 truncate">
                BAVAN LAB {(state.completedBavanLabStations ?? []).length}/10 Stations · 3D Hub {state.completedLabs.length}/7
              </div>
            </div>
          </div>
        </div>

        {/* Animated 3D Laboratory Viewport */}
        <div className="lg:col-span-6 h-[340px] sm:h-[400px] lg:h-[430px] rounded-2xl border border-white/10 bg-[#050811] overflow-hidden relative">
          <HeroLabCanvas />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between px-3 py-2 rounded-lg bg-[#050811]/85 border border-white/10 text-xs text-slate-300 pointer-events-none">
            <span>Interactive 3D Tissue Chamber · Drag to Rotate</span>
            <span className="font-mono-num text-emerald-400">21 Lessons · 10 BAVAN LAB Stations</span>
          </div>
        </div>
      </section>

      {/* FULL-WIDTH PROGRESS & GAMIFICATION STRIP */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-[#0a1020] border border-white/10 space-y-1">
          <div className="text-xs text-slate-400">Chapter Mastery</div>
          <div className="text-2xl font-bold font-mono-num text-emerald-400">
            {chapterMasteryPercent}%
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden mt-2">
            <div
              className="h-full bg-emerald-400 transition-all"
              style={{ width: `${chapterMasteryPercent}%` }}
            />
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0a1020] border border-white/10 space-y-1">
          <div className="text-xs text-slate-400">Exam Readiness Score</div>
          <div className="text-2xl font-bold font-mono-num text-cyan-400">
            {examReadinessScore}%
          </div>
          <div className="text-xs text-slate-400">
            Lessons {state.completedLessons.length}/21 · BAVAN LAB {(state.completedBavanLabStations ?? []).length}/10
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0a1020] border border-white/10 space-y-1">
          <div className="text-xs text-slate-400">Student XP & Level</div>
          <div className="text-2xl font-bold font-mono-num text-violet-300">
            {state.xp} XP
          </div>
          <div className="text-xs text-slate-300">
            Level {level} · {levelTitle} (Next: {nextLevelXp})
          </div>
        </div>

        <div className="p-4 rounded-xl bg-[#0a1020] border border-white/10 space-y-1">
          <div className="text-xs text-slate-400">Achievement Badges</div>
          <div className="text-2xl font-bold font-mono-num text-amber-300">
            {state.earnedBadges.length}/{BADGE_DEFINITIONS.length}
          </div>
          <div className="text-xs text-slate-400">
            Earned by completing checkpoints & labs
          </div>
        </div>
      </section>

      {/* TWO MAIN LEARNING PATHS: PLANT TISSUES & ANIMAL TISSUES */}
      <section className="space-y-4">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            Two Core Learning Paths
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Master every concept from pages 1–19 without omitting any tissue feature, diagram, or example.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Plant Tissues Path */}
          <div className="rounded-2xl bg-[#0a1020] border border-white/10 overflow-hidden flex flex-col">
            <img
              src="/src/assets/images/plant_histology_banner_1797398618345.jpg"
              alt="Plant Tissues cross-section"
              referrerPolicy="no-referrer"
              className="w-full h-44 object-cover"
            />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs text-emerald-400 font-medium">
                  Path 01 · Lessons 1–10 · Figures 1.1–1.13
                </div>
                <h4 className="text-xl font-bold text-white">Plant Tissues</h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Tissue definition, Meristematic tissues (all 6 features, Apical, Intercalary, Lateral/Cambium), Simple permanent tissues (Parenchyma, Collenchyma, Sclerenchyma), and Complex vascular tissues (Xylem & Phloem).
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartLearning('plant')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Enter Plant Tissues Path
              </button>
            </div>
          </div>

          {/* Animal Tissues Path */}
          <div className="rounded-2xl bg-[#0a1020] border border-white/10 overflow-hidden flex flex-col">
            <img
              src="/src/assets/images/animal_histology_banner_1797398619690.jpg"
              alt="Animal Tissues histological illustration"
              referrerPolicy="no-referrer"
              className="w-full h-44 object-cover"
            />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="text-xs text-cyan-400 font-medium">
                  Path 02 · Lessons 11–21 · Figures 1.14–1.22
                </div>
                <h4 className="text-xl font-bold text-white">Animal Tissues</h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Epithelial tissue (basement membrane & 5 functions), Connective & Blood tissue (plasma, RBC, WBC, platelets), Muscle tissues (Smooth, Skeletal, Cardiac & intercalated discs), and Nervous tissue (Neurons & Ganglion).
                </p>
              </div>
              <button
                type="button"
                onClick={() => onStartLearning('animal')}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-cyan-500 text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                Enter Animal Tissues Path
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* LAB WORKBENCH MODULES + ANALYTICS & DAILY CHALLENGES */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Progress Chart + Daily Challenge */}
        <div className="lg:col-span-7 bg-[#0a1020] border border-white/10 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="text-base font-bold text-white">Curriculum Progress Map</h4>
              <p className="text-xs text-slate-400">Verified checkpoint completion across Chapter 01</p>
            </div>
            <span className="text-xs font-mono-num text-emerald-400">
              {state.completedLessons.length}/21 Lessons
            </span>
          </div>

          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressTrend}>
                <XAxis dataKey="stage" stroke="#94a3b8" fontSize={11} />
                <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#070b16',
                    borderColor: '#334155',
                    fontSize: '12px',
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.2}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Daily Challenges */}
          <div className="pt-3 border-t border-white/10 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-300">
              <Target className="w-4 h-4" />
              Today&apos;s Lab Challenges
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {dailyTasks.map((dt) => {
                const claimed = state.dailyChallenge.completedIds.includes(dt.id);
                return (
                  <div
                    key={dt.id}
                    className="p-3 rounded-xl bg-slate-900/70 border border-white/10 flex flex-col justify-between gap-2"
                  >
                    <div className="text-xs font-medium text-slate-200">{dt.label}</div>
                    {claimed ? (
                      <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Claimed +{dt.xp} XP
                      </span>
                    ) : dt.done ? (
                      <button
                        type="button"
                        onClick={() => completeDailyChallengeItem(dt.id, dt.xp)}
                        className="px-2.5 py-1 rounded text-[11px] font-semibold bg-emerald-500 text-slate-950 cursor-pointer"
                      >
                        Claim +{dt.xp} XP
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={dt.action}
                        className="px-2.5 py-1 rounded text-[11px] font-medium bg-slate-800 text-cyan-300 hover:bg-slate-700 cursor-pointer"
                      >
                        Start (+{dt.xp} XP)
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Direct Tool Launchers */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
          <button
            type="button"
            onClick={onOpenMicroscope}
            className="text-left p-4 rounded-xl bg-[#0a1020] border border-white/10 hover:border-cyan-400/50 transition-colors flex items-start gap-3.5 cursor-pointer"
          >
            <Microscope className="w-6 h-6 text-cyan-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">Virtual Optical Microscope</div>
              <div className="text-xs text-slate-400 mt-0.5">
                Inspect slides at 40×–400×, adjust focus & identify textbook specimens.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenDiagrams}
            className="text-left p-4 rounded-xl bg-[#0a1020] border border-white/10 hover:border-emerald-400/50 transition-colors flex items-start gap-3.5 cursor-pointer"
          >
            <Compass className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                Textbook Diagram Library (Fig 1.1–1.22)
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                Interactive vector diagrams with show/hide labels & exam questions.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenActivities}
            className="text-left p-4 rounded-xl bg-[#0a1020] border border-white/10 hover:border-amber-400/50 transition-colors flex items-start gap-3.5 cursor-pointer"
          >
            <ClipboardCheck className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                Activities (1.1–1.3) & Assignments (1.1–1.2)
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                Lab preparation checklists, observations & comparison rubrics.
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={onOpenRevision}
            className="text-left p-4 rounded-xl bg-[#0a1020] border border-white/10 hover:border-violet-400/50 transition-colors flex items-start gap-3.5 cursor-pointer"
          >
            <Sparkles className="w-6 h-6 text-violet-400 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-white">
                Smart Revision & Mistake Notebook
              </div>
              <div className="text-xs text-slate-400 mt-0.5">
                Spaced flashcards, difference tables & weak-topic analytics.
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* ACHIEVEMENT BADGES ROW */}
      <section className="space-y-3">
        <h3 className="text-lg font-bold text-white">Laboratory Achievements</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {BADGE_DEFINITIONS.map((b) => {
            const earned = state.earnedBadges.includes(b.id);
            return (
              <div
                key={b.id}
                className={`p-3 rounded-xl border text-left space-y-1 ${
                  earned
                    ? 'bg-emerald-500/15 border-emerald-400/50'
                    : 'bg-[#0a1020] border-white/10 opacity-60'
                }`}
              >
                <div className="text-xs font-semibold text-white">{b.title}</div>
                <div className="text-[11px] text-slate-400 leading-snug">{b.description}</div>
                <div className="text-[11px] font-mono-num text-amber-300">
                  {earned ? `Unlocked · +${b.xpBonus} XP` : `+${b.xpBonus} XP`}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
