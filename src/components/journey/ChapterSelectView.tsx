import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BookOpen,
  Compass,
  FlaskConical,
  Layers,
  Play,
} from 'lucide-react';
import { getAssistantById } from '../../data/assistants';
import { useAudioSystem } from '../../store/useAudioSystem';
import { ALL_LESSONS, useProgress } from '../../store/useProgressStore';
import { LessonSectionId } from '../../types/curriculum';
import { AssistantCompanion } from '../assistant/AssistantCompanion';

interface ChapterSelectViewProps {
  onStartFromBeginning: () => void;
  onSelectSpecificTopic: () => void;
  onResumeTopic: (lessonId: LessonSectionId) => void;
  onEnterBavanLab: () => void;
  onOpenExamArena: () => void;
  onOpenOverview: () => void;
}

export const ChapterSelectView: React.FC<ChapterSelectViewProps> = ({
  onStartFromBeginning,
  onSelectSpecificTopic,
  onResumeTopic,
  onEnterBavanLab,
  onOpenExamArena,
  onOpenOverview,
}) => {
  const { state, chapterMasteryPercent, setLearningMode } = useProgress();
  const { playSfx, speak } = useAudioSystem();

  const assistant = getAssistantById(state.selectedAssistant);
  const lastLesson =
    ALL_LESSONS.find((l) => l.id === state.lastOpenedTopic) ?? ALL_LESSONS[0];
  const hasProgress =
    state.completedLessons.length > 0 || state.lastOpenedTopic !== 'tissue-definition';

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      <AssistantCompanion
        message={assistant.lines.chapterPrompt}
        speechLabel="Hear Guide"
        onSpeakClick={() => speak(assistant.lines.chapterPrompt, assistant.id)}
      />

      {/* Cinematic 3D Holographic Chapter Card */}
      <motion.div
        initial={state.reducedMotion ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={state.reducedMotion ? {} : { rotateX: 1.5, rotateY: -1.5 }}
        transition={{ duration: 0.35 }}
        className="rounded-3xl bg-[#0a1020] border border-cyan-400/35 overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-2xl"
      >
        <div className="lg:col-span-5 relative min-h-[220px]">
          <img
            src="/src/assets/images/plant_histology_banner_1797398618345.jpg"
            alt="Chapter 01 Living Tissues"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0a1020]/30 to-[#0a1020]" />
          <div className="absolute top-4 left-4 px-3 py-1 rounded-lg bg-[#050811]/85 border border-white/15 text-xs font-semibold text-emerald-300">
            Printed Pages 1–19
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-2">
            <div className="text-xs font-semibold tracking-widest uppercase text-cyan-400">
              GRADE 11 SCIENCE · PART I
            </div>
            <h1 className="text-2xl sm:text-4xl font-bold text-white">
              CHAPTER 01 — LIVING TISSUES
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              Complete Sri Lankan syllabus coverage: plant meristems, parenchyma, collenchyma, sclerenchyma, xylem, phloem, epithelial, connective, blood, smooth/skeletal/cardiac muscles, nervous tissue, all 22 figures, activities, and full 100-mark exam training.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-1">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
              <div className="text-[11px] text-slate-400">Mastery</div>
              <div className="text-lg font-bold font-mono-num text-emerald-400">
                {chapterMasteryPercent}%
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
              <div className="text-[11px] text-slate-400">Lessons</div>
              <div className="text-lg font-bold font-mono-num text-cyan-300">
                {state.completedLessons.length}/21
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
              <div className="text-[11px] text-slate-400">BAVAN LAB</div>
              <div className="text-lg font-bold font-mono-num text-amber-300">
                {(state.completedBavanLabStations ?? []).length}/10
              </div>
            </div>
          </div>

          {hasProgress && (
            <button
              type="button"
              onClick={() => {
                playSfx('select');
                onResumeTopic(lastLesson.id);
              }}
              className="w-full inline-flex items-center justify-between px-4 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-cyan-500/15 border border-cyan-400/50 text-cyan-100 hover:bg-cyan-500/25 transition-colors cursor-pointer"
            >
              <span className="truncate">
                Resume Where You Stopped: Lesson {lastLesson.number} · {lastLesson.title}
              </span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          )}
        </div>
      </motion.div>

      {/* Two Required Choices: A & B */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <motion.button
          type="button"
          whileHover={state.reducedMotion ? {} : { y: -4 }}
          onClick={() => {
            playSfx('select');
            setLearningMode('sequential');
            speak(
              `Great! Let's begin from Lesson 1: ${ALL_LESSONS[0].title}, covering every concept in order.`,
              assistant.id
            );
            onStartFromBeginning();
          }}
          className="text-left p-6 rounded-2xl bg-[#0a1020] border border-emerald-400/45 hover:border-emerald-300 transition-colors space-y-3 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider uppercase text-emerald-400">
              Choice A · Guided Order
            </span>
            <Play className="w-5 h-5 text-emerald-400" />
          </div>
          <h3 className="text-xl font-bold text-white">START FROM THE BEGINNING</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Follow the complete textbook sequence step-by-step from Definition of Tissue (Lesson 1) all the way through Types of Neurons (Lesson 21) with your assistant.
          </p>
          <div className="pt-1 text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
            Begin Lesson 01 <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </motion.button>

        <motion.button
          type="button"
          whileHover={state.reducedMotion ? {} : { y: -4 }}
          onClick={() => {
            playSfx('select');
            setLearningMode('topic');
            speak('Pick any plant or animal tissue topic card to dive straight in!', assistant.id);
            onSelectSpecificTopic();
          }}
          className="text-left p-6 rounded-2xl bg-[#0a1020] border border-cyan-400/45 hover:border-cyan-300 transition-colors space-y-3 cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold tracking-wider uppercase text-cyan-400">
              Choice B · Direct Explorer
            </span>
            <Layers className="w-5 h-5 text-cyan-400" />
          </div>
          <h3 className="text-xl font-bold text-white">SELECT A SPECIFIC TOPIC</h3>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Browse all 21 Plant &amp; Animal tissue topics as interactive 3D cards and jump straight into any concept with full textbook coverage.
          </p>
          <div className="pt-1 text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
            Browse All 21 Topics <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </motion.button>
      </div>

      {/* Direct World Launchers */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => {
            playSfx('door');
            onEnterBavanLab();
          }}
          className="text-left p-4 rounded-2xl bg-[#0a1020] border border-violet-400/35 hover:border-violet-300 transition-colors cursor-pointer flex items-start gap-3"
        >
          <FlaskConical className="w-6 h-6 text-violet-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold text-white">Enter BAVAN LAB (3D World)</div>
            <div className="text-xs text-slate-400 mt-0.5">
              Step through animated airlock doors into 10 interactive 3D experiment stations.
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            playSfx('click');
            onOpenExamArena();
          }}
          className="text-left p-4 rounded-2xl bg-[#0a1020] border border-amber-400/35 hover:border-amber-300 transition-colors cursor-pointer flex items-start gap-3"
        >
          <Award className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold text-white">Exam Arena &amp; 100-Mark Paper</div>
            <div className="text-xs text-slate-400 mt-0.5">
              Textbook exercises, timed 100-mark simulator, and Mistake Notebook.
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => {
            playSfx('click');
            onOpenOverview();
          }}
          className="text-left p-4 rounded-2xl bg-[#0a1020] border border-white/15 hover:border-emerald-400/40 transition-colors cursor-pointer flex items-start gap-3"
        >
          <Compass className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <div className="text-sm font-bold text-white">Lab Dashboard &amp; Analytics</div>
            <div className="text-xs text-slate-400 mt-0.5">
              View XP, achievement badges, diagrams, activities &amp; daily challenges.
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};
