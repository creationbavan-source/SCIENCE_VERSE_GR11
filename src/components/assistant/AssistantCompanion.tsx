import React from 'react';
import { motion } from 'framer-motion';
import {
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

interface AssistantCompanionProps {
  message: string;
  compact?: boolean;
  onSpeakClick?: () => void;
  speechLabel?: string;
}

export const AssistantCompanion: React.FC<AssistantCompanionProps> = ({
  message,
  compact = false,
  onSpeakClick,
  speechLabel = 'Listen',
}) => {
  const { state } = useProgress();
  const {
    settings,
    isSpeaking,
    isPaused,
    currentSubtitle,
    lastSpokenText,
    speak,
    pauseSpeech,
    resumeSpeech,
    replaySpeech,
    toggleMute,
    toggleSubtitles,
    playSfx,
  } = useAudioSystem();

  const assistant = getAssistantById(state.selectedAssistant);
  const reduced = state.reducedMotion;

  const handlePlay = () => {
    playSfx('click');
    if (onSpeakClick) {
      onSpeakClick();
    } else {
      speak(message, assistant.id);
    }
  };

  return (
    <div
      className={`rounded-2xl bg-[#0a1020]/95 border border-white/15 overflow-hidden ${
        compact ? 'p-3.5' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        {/* Animated Assistant Avatar + Speaking Ring */}
        <div className="relative shrink-0 flex items-center gap-3">
          <motion.div
            animate={
              reduced
                ? {}
                : isSpeaking
                ? { scale: [1, 1.04, 1], y: [0, -3, 0] }
                : { y: [0, -2, 0] }
            }
            transition={{
              duration: isSpeaking ? 0.85 : 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className={`relative rounded-xl overflow-hidden border-2 ${
              compact ? 'w-16 h-20' : 'w-20 h-24 sm:w-24 sm:h-28'
            }`}
            style={{
              borderColor: isSpeaking ? assistant.accentHex : 'rgba(255,255,255,0.18)',
              boxShadow: isSpeaking ? `0 0 22px ${assistant.accentHex}55` : 'none',
            }}
          >
            <img
              src={assistant.avatar}
              alt={assistant.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div
              className="absolute bottom-1 left-1.5 right-1.5 text-[10px] font-bold tracking-wider text-white truncate"
            >
              {assistant.name}
            </div>
          </motion.div>

          {/* Synchronized Speaking Waveform Bars */}
          <div className="flex flex-col gap-1 sm:hidden">
            <span className="text-xs font-bold text-white">{assistant.name}</span>
            <span className="text-[11px] text-slate-400">{assistant.codename}</span>
            <div className="flex items-end gap-0.5 h-3.5 mt-0.5" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((bar) => (
                <motion.span
                  key={bar}
                  animate={
                    isSpeaking && !reduced
                      ? { height: ['4px', `${10 + ((bar * 3) % 8)}px`, '4px'] }
                      : { height: '4px' }
                  }
                  transition={{
                    duration: 0.45,
                    repeat: Infinity,
                    delay: bar * 0.08,
                  }}
                  className="w-1 rounded-full"
                  style={{ backgroundColor: assistant.accentHex }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Speech Message, Subtitles & Voice Controls */}
        <div className="flex-1 min-w-0 space-y-2.5">
          <div className="hidden sm:flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="text-sm font-bold text-white">{assistant.name}</span>
              <span className="text-xs text-slate-400 truncate">· {assistant.codename}</span>
              <div className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((bar) => (
                  <motion.span
                    key={bar}
                    animate={
                      isSpeaking && !reduced
                        ? { height: ['4px', `${10 + ((bar * 3) % 8)}px`, '4px'] }
                        : { height: '4px' }
                    }
                    transition={{
                      duration: 0.45,
                      repeat: Infinity,
                      delay: bar * 0.08,
                    }}
                    className="w-1 rounded-full"
                    style={{ backgroundColor: assistant.accentHex }}
                  />
                ))}
              </div>
            </div>
            <span className="text-[11px] text-slate-400 shrink-0">
              {isSpeaking ? 'Speaking' : isPaused ? 'Paused' : assistant.voiceProfile.voiceStyle}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">{message}</p>

          {settings.subtitlesEnabled && isSpeaking && currentSubtitle && (
            <div className="px-3 py-1.5 rounded-lg bg-slate-950/90 border border-white/10 text-xs text-cyan-200">
              {currentSubtitle}
            </div>
          )}

          {/* Voice & Subtitle Control Bar */}
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {!isSpeaking && !isPaused ? (
              <button
                type="button"
                onClick={handlePlay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" />
                {speechLabel}
              </button>
            ) : isPaused ? (
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  resumeSpeech();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" />
                Resume Voice
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  playSfx('click');
                  pauseSpeech();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-400 text-slate-950 hover:bg-amber-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Pause className="w-3.5 h-3.5" />
                Pause Voice
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                if (lastSpokenText) replaySpeech(assistant.id);
                else handlePlay();
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-white/15 text-slate-200 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Replay
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                toggleMute();
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-white/15 text-slate-200 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              {settings.muted ? <VolumeX className="w-3.5 h-3.5 text-rose-400" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-400" />}
              {settings.muted ? 'Muted' : 'Audio On'}
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                toggleSubtitles();
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-900 border border-white/15 text-slate-200 hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              {settings.subtitlesEnabled ? (
                <Captions className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <CaptionsOff className="w-3.5 h-3.5 text-slate-400" />
              )}
              {settings.subtitlesEnabled ? 'Subtitles: On' : 'Subtitles: Off'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
