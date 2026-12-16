import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Captions,
  CaptionsOff,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { getAssistantById } from '../../data/assistants';
import { useAudioSystem } from '../../store/useAudioSystem';
import { useProgress } from '../../store/useProgressStore';
import { HeroLabCanvas } from '../three/HeroLabCanvas';

interface CinematicWelcomeViewProps {
  onContinue: () => void;
}

export const CinematicWelcomeView: React.FC<CinematicWelcomeViewProps> = ({ onContinue }) => {
  const { state, completeOnboarding } = useProgress();
  const {
    settings,
    isSpeaking,
    isPaused,
    currentSubtitle,
    speak,
    pauseSpeech,
    resumeSpeech,
    toggleMute,
    toggleSubtitles,
    playSfx,
    unlockAudio,
  } = useAudioSystem();

  const assistant = getAssistantById(state.selectedAssistant);
  const studentName = state.studentName || 'Explorer';
  const welcomeLine = assistant.lines.welcome(studentName);
  const reduced = state.reducedMotion;

  const handleContinue = () => {
    playSfx('select');
    completeOnboarding();
    onContinue();
  };

  const handleReplay = () => {
    unlockAudio();
    playSfx('click');
    speak(welcomeLine, assistant.id);
  };

  return (
    <div className="relative min-h-[100dvh] overflow-hidden bg-[#050811] flex items-center justify-center p-4 sm:p-10">
      {/* 3D Particle & Hologram Atmosphere */}
      <div className="absolute inset-0 opacity-55 pointer-events-none">
        <HeroLabCanvas />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/65 to-[#050811]/85 pointer-events-none" />

      <div className="relative z-10 max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-8 items-center">
        {/* Dramatic Assistant Entrance */}
        <motion.div
          initial={reduced ? false : { opacity: 0, x: -30, scale: 0.92 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-5 flex flex-col items-center"
        >
          <motion.div
            animate={
              reduced
                ? {}
                : isSpeaking
                ? { y: [0, -6, 0], scale: [1, 1.02, 1] }
                : { y: [0, -4, 0] }
            }
            transition={{ duration: isSpeaking ? 0.9 : 3.4, repeat: Infinity }}
            className="relative w-44 sm:w-64 md:w-72 aspect-[3/4] rounded-3xl overflow-hidden border-2 shadow-2xl"
            style={{
              borderColor: assistant.accentHex,
              boxShadow: `0 0 42px ${assistant.accentHex}40`,
            }}
          >
            <img
              src={assistant.avatar}
              alt={assistant.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
              <div>
                <div
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: assistant.accentHex }}
                >
                  {assistant.codename}
                </div>
                <div className="text-2xl font-bold text-white">{assistant.name}</div>
              </div>
              {/* Synchronized voice equalizer */}
              <div className="flex items-end gap-1 h-5">
                {[0, 1, 2, 3, 4].map((bar) => (
                  <motion.span
                    key={bar}
                    animate={
                      isSpeaking && !reduced
                        ? { height: ['5px', `${12 + ((bar * 4) % 10)}px`, '5px'] }
                        : { height: '5px' }
                    }
                    transition={{ duration: 0.4, repeat: Infinity, delay: bar * 0.08 }}
                    className="w-1.5 rounded-full"
                    style={{ backgroundColor: assistant.accentHex }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Speech Stage, Subtitles & Audio Controls */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
          className="md:col-span-7 space-y-6"
        >
          <div className="space-y-2">
            <div className="text-xs font-semibold tracking-wider uppercase text-emerald-400">
              Personal Mentor Synchronized · {assistant.personality}
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight">
              &ldquo;{welcomeLine}&rdquo;
            </h2>
          </div>

          {/* Animated Subtitle Display */}
          {settings.subtitlesEnabled && (
            <div className="p-4 rounded-2xl bg-[#0a1020]/90 border border-cyan-400/30 space-y-1">
              <div className="text-[11px] font-semibold text-cyan-300">
                Live Voice Subtitles · {assistant.voiceProfile.voiceStyle}
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {currentSubtitle || welcomeLine}
              </p>
            </div>
          )}

          {/* Voice Playback Controls */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReplay}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-white/15 text-white hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
              Replay Voice
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                if (isPaused) resumeSpeech();
                else if (isSpeaking) pauseSpeech();
                else handleReplay();
              }}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-white/15 text-white hover:bg-slate-800 cursor-pointer"
            >
              {isSpeaking ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-amber-400" /> Pause
                </>
              ) : isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-400" /> Resume
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-400" /> Play Voice
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                toggleMute();
              }}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-white/15 text-white hover:bg-slate-800 cursor-pointer"
            >
              {settings.muted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-rose-400" /> Unmute
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> Mute
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                toggleSubtitles();
              }}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-900 border border-white/15 text-white hover:bg-slate-800 cursor-pointer"
            >
              {settings.subtitlesEnabled ? (
                <>
                  <Captions className="w-3.5 h-3.5 text-cyan-400" /> Subtitles: On
                </>
              ) : (
                <>
                  <CaptionsOff className="w-3.5 h-3.5 text-slate-400" /> Subtitles: Off
                </>
              )}
            </button>
          </div>

          <div className="pt-1">
            <button
              type="button"
              onClick={handleContinue}
              className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-sm sm:text-base font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer"
            >
              Enter Subject Selection Room
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
