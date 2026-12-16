import React from 'react';
import {
  Captions,
  Music,
  SlidersHorizontal,
  Sparkles,
  UserCheck,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { getAssistantById } from '../../data/assistants';
import { useAudioSystem } from '../../store/useAudioSystem';
import { useProgress } from '../../store/useProgressStore';

interface SoundSettingsModalProps {
  open: boolean;
  onClose: () => void;
  onSwitchAssistant: () => void;
  onSwitchIdentity: () => void;
}

export const SoundSettingsModal: React.FC<SoundSettingsModalProps> = ({
  open,
  onClose,
  onSwitchAssistant,
  onSwitchIdentity,
}) => {
  const { state, setReducedMotion, setPerformanceMode } = useProgress();
  const {
    settings,
    setMusicVolume,
    setVoiceVolume,
    setSfxVolume,
    toggleMute,
    toggleMusic,
    toggleSubtitles,
    playSfx,
  } = useAudioSystem();

  if (!open) return null;

  const assistant = getAssistantById(state.selectedAssistant);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-4">
      <div className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-2xl bg-[#070b16] border border-white/15 p-5 sm:p-6 space-y-5 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-base font-bold text-white">
            <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
            Audio, Motion &amp; Mentor Settings
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="min-w-[44px] min-h-[44px] p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer inline-flex items-center justify-center"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Independent Volume Controls */}
        <div className="space-y-4">
          <label className="block space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-slate-200">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Music className="w-3.5 h-3.5 text-emerald-400" />
                Background Music Volume
              </span>
              <span className="font-mono-num text-emerald-300">
                {Math.round(settings.musicVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.musicVolume}
              onChange={(e) => setMusicVolume(Number(e.target.value))}
              className="w-full accent-emerald-400 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-slate-200">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Volume2 className="w-3.5 h-3.5 text-cyan-400" />
                Assistant Voice Volume
              </span>
              <span className="font-mono-num text-cyan-300">
                {Math.round(settings.voiceVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.voiceVolume}
              onChange={(e) => setVoiceVolume(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </label>

          <label className="block space-y-1.5 text-xs">
            <div className="flex items-center justify-between text-slate-200">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                Sound Effects (SFX) Volume
              </span>
              <span className="font-mono-num text-amber-300">
                {Math.round(settings.sfxVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.sfxVolume}
              onChange={(e) => setSfxVolume(Number(e.target.value))}
              className="w-full accent-amber-400 cursor-pointer"
            />
          </label>
        </div>

        {/* Toggle Grid */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => {
              playSfx('click');
              toggleMute();
            }}
            className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
              settings.muted
                ? 'bg-rose-500/15 border-rose-400/50 text-rose-200'
                : 'bg-slate-900 border-white/10 text-slate-200'
            }`}
          >
            {settings.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            {settings.muted ? 'All Sounds Muted' : 'Sound Active'}
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('click');
              toggleMusic();
            }}
            className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
              settings.musicEnabled
                ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                : 'bg-slate-900 border-white/10 text-slate-400'
            }`}
          >
            <Music className="w-4 h-4" />
            {settings.musicEnabled ? 'Music: On' : 'Music: Off'}
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('click');
              toggleSubtitles();
            }}
            className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
              settings.subtitlesEnabled
                ? 'bg-cyan-500/15 border-cyan-400/50 text-cyan-200'
                : 'bg-slate-900 border-white/10 text-slate-400'
            }`}
          >
            <Captions className="w-4 h-4" />
            {settings.subtitlesEnabled ? 'Subtitles: On' : 'Subtitles: Off'}
          </button>

          <button
            type="button"
            onClick={() => {
              playSfx('click');
              setReducedMotion(!state.reducedMotion);
            }}
            className={`p-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer ${
              state.reducedMotion
                ? 'bg-amber-500/15 border-amber-400/50 text-amber-200'
                : 'bg-slate-900 border-white/10 text-slate-200'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            {state.reducedMotion ? 'Reduced Motion: On' : 'Full Animations'}
          </button>
        </div>

        {/* 3D Performance Preference */}
        <div className="p-3 rounded-xl bg-slate-900/70 border border-white/10 flex items-center justify-between gap-2 text-xs">
          <span className="text-slate-300">3D Graphics Mode (Android Mobile Option)</span>
          <div className="flex gap-1">
            <button
              type="button"
              onClick={() => setPerformanceMode('auto')}
              className={`px-2.5 py-1 rounded cursor-pointer ${
                state.performanceMode !== '2d'
                  ? 'bg-emerald-500 text-slate-950 font-semibold'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              3D
            </button>
            <button
              type="button"
              onClick={() => setPerformanceMode('2d')}
              className={`px-2.5 py-1 rounded cursor-pointer ${
                state.performanceMode === '2d'
                  ? 'bg-cyan-500 text-slate-950 font-semibold'
                  : 'bg-slate-800 text-slate-300'
              }`}
            >
              2D Lite
            </button>
          </div>
        </div>

        {/* Student Profile & Assistant Switcher */}
        <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span>
              Student: <strong className="text-white">{state.studentName || 'Guest'}</strong> ·
              Mentor: <strong className="text-cyan-300">{assistant.name}</strong>
            </span>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onSwitchAssistant();
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/15 text-cyan-300 hover:bg-slate-800 cursor-pointer"
            >
              Switch Mentor
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onSwitchIdentity();
              }}
              className="px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/15 text-slate-300 hover:bg-slate-800 cursor-pointer"
            >
              Change Name
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
