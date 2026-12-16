import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { ASSISTANTS, AssistantProfile } from '../../data/assistants';
import { useAudioSystem } from '../../store/useAudioSystem';
import { useProgress } from '../../store/useProgressStore';

interface AssistantSelectViewProps {
  onSelectComplete: () => void;
}

export const AssistantSelectView: React.FC<AssistantSelectViewProps> = ({
  onSelectComplete,
}) => {
  const { state, setSelectedAssistant } = useProgress();
  const { unlockAudio, playSfx, speak } = useAudioSystem();
  const [confirmingId, setConfirmingId] = useState<string | null>(null);

  const handleChoose = (assistant: AssistantProfile) => {
    unlockAudio();
    playSfx('achievement');
    setConfirmingId(assistant.id);
    setSelectedAssistant(assistant.id);

    const welcomeLine = assistant.lines.welcome(state.studentName || 'Explorer');
    speak(welcomeLine, assistant.id);

    window.setTimeout(() => {
      onSelectComplete();
    }, state.reducedMotion ? 180 : 750);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6 sm:space-y-8 py-6 sm:py-8">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          Welcome, {state.studentName || 'Explorer'}
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
          CHOOSE YOUR PERSONAL ASSISTANT
        </h1>
        <p className="text-xs sm:text-sm text-slate-300">
          Select your anime science companion. Your mentor will narrate lessons, guide 3D laboratory experiments, and coach you through exams.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {ASSISTANTS.map((assistant, idx) => {
          const isPicked = confirmingId === assistant.id;
          const isSaved = state.selectedAssistant === assistant.id;

          return (
            <motion.button
              key={assistant.id}
              type="button"
              onClick={() => handleChoose(assistant)}
              initial={state.reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={
                isPicked && !state.reducedMotion
                  ? { scale: 1.03, y: -4 }
                  : { opacity: 1, y: 0, scale: 1 }
              }
              whileHover={state.reducedMotion ? {} : { y: -8, scale: 1.02 }}
              whileTap={state.reducedMotion ? {} : { scale: 0.98 }}
              transition={{ duration: 0.28, delay: idx * 0.05 }}
              className={`group relative rounded-2xl overflow-hidden border text-left flex flex-row sm:flex-col justify-between bg-[#0a1020] cursor-pointer transition-colors ${
                isPicked || isSaved
                  ? 'border-emerald-400 ring-2 ring-emerald-400/40'
                  : 'border-white/15 hover:border-cyan-400/70'
              }`}
            >
              {/* Artwork */}
              <div className="relative w-28 sm:w-full shrink-0 min-h-[144px] sm:h-72 overflow-hidden bg-slate-950">
                <img
                  src={assistant.avatar}
                  alt={assistant.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1020] via-transparent to-black/20" />
                <div className="absolute top-2 right-2 sm:top-3 sm:right-3">
                  {isPicked || isSaved ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-lg bg-emerald-500 text-slate-950 text-[10px] sm:text-[11px] font-bold">
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      Selected
                    </span>
                  ) : null}
                </div>
                <div className="absolute bottom-2 left-2.5 right-2 sm:bottom-3 sm:left-3 sm:right-3">
                  <div
                    className="hidden sm:block text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: assistant.accentHex }}
                  >
                    {assistant.badgeText}
                  </div>
                  <div className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                    {assistant.name}
                  </div>
                </div>
              </div>

              {/* Personality & Greeting */}
              <div className="p-3.5 sm:p-4 space-y-2 flex-1 flex flex-col justify-between bg-[#0a1020] min-w-0">
                <div className="space-y-1">
                  <div
                    className="sm:hidden text-[10px] font-semibold tracking-wider uppercase"
                    style={{ color: assistant.accentHex }}
                  >
                    {assistant.badgeText}
                  </div>
                  <div className="text-xs font-medium text-slate-200">
                    {assistant.personality}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-400 leading-relaxed line-clamp-3 sm:line-clamp-none">
                    &ldquo;{assistant.greeting}&rdquo;
                  </p>
                </div>

                <div
                  className="pt-2 border-t border-white/10 text-xs font-semibold flex items-center justify-between min-h-[28px]"
                  style={{ color: assistant.accentHex }}
                >
                  <span>Select {assistant.name}</span>
                  <span>→</span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
