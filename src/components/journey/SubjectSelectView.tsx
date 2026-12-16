import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Atom } from 'lucide-react';
import { getAssistantById } from '../../data/assistants';
import { SUBJECTS } from '../../data/subjects';
import { useAudioSystem } from '../../store/useAudioSystem';
import { useProgress } from '../../store/useProgressStore';
import { SubjectId } from '../../types/curriculum';
import { AssistantCompanion } from '../assistant/AssistantCompanion';

interface SubjectSelectViewProps {
  onSelectSubject: (subjectId: SubjectId) => void;
}

export const SubjectSelectView: React.FC<SubjectSelectViewProps> = ({ onSelectSubject }) => {
  const { state, setSelectedSubject } = useProgress();
  const { playSfx, speak } = useAudioSystem();
  const [enteringId, setEnteringId] = useState<SubjectId | null>(null);

  const assistant = getAssistantById(state.selectedAssistant);
  const studentName = state.studentName || 'Explorer';
  const promptLine = assistant.lines.subjectPrompt(studentName);
  const activeSubjects = SUBJECTS.filter((s) => s.active);

  const handleEnterSubject = (id: SubjectId) => {
    playSfx('select');
    setEnteringId(id);
    setSelectedSubject(id);
    speak(`Opening Grade 11 ${id} universe for you, ${studentName}.`, assistant.id);
    window.setTimeout(() => {
      onSelectSubject(id);
    }, state.reducedMotion ? 120 : 480);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 py-4">
      <AssistantCompanion
        message={promptLine}
        speechLabel="Hear Question"
        onSpeakClick={() => speak(promptLine, assistant.id)}
      />

      <div className="text-center space-y-2">
        <div className="text-xs font-semibold uppercase tracking-widest text-cyan-400">
          Subject Matrix
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white">
          Select Your Learning Domain
        </h2>
      </div>

      <div className="flex justify-center">
        {activeSubjects.map((sub) => {
          const isEntering = enteringId === sub.id;
          return (
            <motion.button
              key={sub.id}
              type="button"
              onClick={() => handleEnterSubject(sub.id)}
              whileHover={state.reducedMotion ? {} : { y: -6, scale: 1.015 }}
              whileTap={state.reducedMotion ? {} : { scale: 0.99 }}
              animate={isEntering && !state.reducedMotion ? { scale: 1.04 } : { scale: 1 }}
              className="w-full max-w-xl text-left rounded-3xl bg-[#0a1020] border border-emerald-400/40 hover:border-emerald-300 overflow-hidden transition-colors cursor-pointer shadow-2xl"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src="/src/assets/images/hero_biolab_environment_1797398618738.jpg"
                  alt="Science Universe"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1020] via-[#0a1020]/30 to-transparent" />
                <div className="absolute top-4 left-4 flex items-center gap-2 text-xs font-semibold text-emerald-300 bg-[#050811]/85 px-3 py-1.5 rounded-lg border border-emerald-400/30">
                  <Atom className="w-4 h-4" />
                  {sub.gradeLabel}
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs text-cyan-400 font-medium">{sub.syllabusTag}</div>
                    <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight mt-1">
                      {sub.title}
                    </h3>
                  </div>
                  <div className="text-right font-mono-num">
                    <div className="text-xs text-slate-400">Progress</div>
                    <div className="text-lg font-bold text-emerald-400">
                      {state.completedLessons.length}/21 Lessons
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed">{sub.description}</p>

                <div className="pt-2 flex items-center justify-between text-sm font-bold text-emerald-400">
                  <span>Enter Science Universe</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
