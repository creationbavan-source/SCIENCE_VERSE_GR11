import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Leaf, HeartPulse } from 'lucide-react';
import { getAssistantById } from '../../data/assistants';
import { ANIMAL_LESSONS } from '../../data/animalLessons';
import { PLANT_LESSONS } from '../../data/plantLessons';
import { useAudioSystem } from '../../store/useAudioSystem';
import { useProgress } from '../../store/useProgressStore';
import { Lesson, LessonSectionId } from '../../types/curriculum';
import { AssistantCompanion } from '../assistant/AssistantCompanion';

interface TopicSelectViewProps {
  onSelectTopic: (lessonId: LessonSectionId) => void;
  onBackToChapters: () => void;
}

export const TopicSelectView: React.FC<TopicSelectViewProps> = ({
  onSelectTopic,
  onBackToChapters,
}) => {
  const { state, setLearningMode } = useProgress();
  const { playSfx, speak } = useAudioSystem();
  const [selectedNotice, setSelectedNotice] = useState<string | null>(null);

  const assistant = getAssistantById(state.selectedAssistant);

  const handlePickTopic = (lesson: Lesson) => {
    playSfx('select');
    setLearningMode('topic');
    const line = assistant.lines.topicSelect(lesson.title);
    setSelectedNotice(line);
    speak(line, assistant.id);
    window.setTimeout(() => {
      onSelectTopic(lesson.id);
    }, state.reducedMotion ? 100 : 520);
  };

  const renderTopicGrid = (lessons: Lesson[], accentClass: string) => (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {lessons.map((lesson, idx) => {
        const isDone = state.completedLessons.includes(lesson.id);
        const isLast = state.lastOpenedTopic === lesson.id;
        return (
          <motion.button
            key={lesson.id}
            type="button"
            initial={state.reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.3) }}
            whileHover={state.reducedMotion ? {} : { y: -5, scale: 1.015 }}
            whileTap={state.reducedMotion ? {} : { scale: 0.985 }}
            onClick={() => handlePickTopic(lesson)}
            className={`text-left p-4 rounded-2xl border bg-[#0a1020] transition-colors flex flex-col justify-between gap-3 cursor-pointer ${
              isLast
                ? 'border-cyan-400/60'
                : isDone
                ? 'border-emerald-400/40'
                : 'border-white/10 hover:border-cyan-400/50'
            }`}
          >
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className={`font-mono-num font-semibold ${accentClass}`}>
                  Topic {String(lesson.number).padStart(2, '0')} · {lesson.textbookPages}
                </span>
                {isDone && (
                  <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Mastered
                  </span>
                )}
              </div>
              <h4 className="text-base font-bold text-white leading-snug">{lesson.title}</h4>
              <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                {lesson.summary}
              </p>
            </div>

            <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-cyan-300">
              <span>{isLast ? 'Resume Topic' : 'Study Topic'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </motion.button>
        );
      })}
    </div>
  );

  return (
    <div className="space-y-8 py-2">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div>
          <div className="text-xs text-cyan-400 font-semibold">
            Specific Topic Mode · Chapter 01: Living Tissues (All 21 Topics)
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
            Select Any Topic Card to Master
          </h2>
        </div>

        <button
          type="button"
          onClick={() => {
            playSfx('click');
            onBackToChapters();
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-medium bg-slate-900 border border-white/15 text-slate-200 hover:bg-slate-800 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Chapter Choices
        </button>
      </div>

      <AssistantCompanion
        compact
        message={
          selectedNotice ??
          'Choose any Plant Tissue or Animal Tissue card below, and I will launch your guided lesson immediately!'
        }
      />

      {/* Plant Tissues Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-bold text-emerald-300">
          <Leaf className="w-5 h-5" />
          PLANT TISSUES (Topics 01–10)
        </div>
        {renderTopicGrid(PLANT_LESSONS, 'text-emerald-400')}
      </section>

      {/* Animal Tissues Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-lg font-bold text-cyan-300">
          <HeartPulse className="w-5 h-5" />
          ANIMAL TISSUES (Topics 11–21)
        </div>
        {renderTopicGrid(ANIMAL_LESSONS, 'text-cyan-400')}
      </section>
    </div>
  );
};
