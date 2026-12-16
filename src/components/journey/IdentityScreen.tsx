import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import { useAudioSystem } from '../../store/useAudioSystem';
import { useProgress } from '../../store/useProgressStore';
import { HeroLabCanvas } from '../three/HeroLabCanvas';

interface IdentityScreenProps {
  onEnter: () => void;
}

export const IdentityScreen: React.FC<IdentityScreenProps> = ({ onEnter }) => {
  const { state, setStudentName } = useProgress();
  const { unlockAudio, playSfx } = useAudioSystem();
  const [nameInput, setNameInput] = useState(state.studentName || '');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) {
      setErrorMsg('Please enter your name so your assistant can greet you.');
      return;
    }
    unlockAudio();
    playSfx('select');
    setStudentName(cleaned);
    onEnter();
  };

  return (
    <div className="relative min-h-[100dvh] flex items-center justify-center px-4 py-8 sm:py-12 overflow-hidden">
      {/* 3D Animated Background Layer */}
      <div className="absolute inset-0 opacity-45 pointer-events-none">
        <HeroLabCanvas />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-[#050811]/75 via-[#050811]/60 to-[#050811] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl rounded-3xl bg-[#070b16]/90 border border-white/15 p-6 sm:p-10 text-center space-y-6 sm:space-y-7 shadow-2xl"
      >
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-cyan-300">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            Grade 11 Science Universe
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white">
            BAVAN BIOVERSE
          </h1>
          <p className="text-base sm:text-lg text-emerald-300 font-medium">
            Every great mind begins with curiosity.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <label className="block space-y-2">
            <span className="block text-center text-sm sm:text-base font-medium text-slate-200">
              What should I call you?
            </span>
            <motion.div
              whileFocus={{ scale: 1.01 }}
              className="relative"
            >
              <input
                type="text"
                autoFocus
                maxLength={32}
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Enter your name..."
                className="w-full px-5 py-4 rounded-2xl bg-slate-950/90 border border-cyan-400/40 text-center text-base sm:text-lg font-medium text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-400 transition-colors"
              />
            </motion.div>
          </label>

          {errorMsg && (
            <p className="text-xs text-rose-300 text-center">{errorMsg}</p>
          )}

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl text-sm sm:text-base font-bold tracking-wide bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
          >
            ENTER
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-xs text-slate-400">
          Your name, mentor, lesson progress, and 3D lab discoveries save automatically on this device.
        </p>
      </motion.div>
    </div>
  );
};
