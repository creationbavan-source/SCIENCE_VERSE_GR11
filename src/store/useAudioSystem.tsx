import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { getAssistantById } from '../data/assistants';
import { AssistantId } from '../types/curriculum';

export type SfxKind = 'click' | 'select' | 'door' | 'experiment' | 'achievement' | 'wrong';
export type AmbienceScene = 'academy' | 'lab';

interface AudioSettings {
  musicVolume: number;
  voiceVolume: number;
  sfxVolume: number;
  muted: boolean;
  subtitlesEnabled: boolean;
  musicEnabled: boolean;
}

const AUDIO_STORAGE_KEY = 'bavan_bioverse_audio_v1';

const DEFAULT_AUDIO_SETTINGS: AudioSettings = {
  musicVolume: 0.25,
  voiceVolume: 0.9,
  sfxVolume: 0.55,
  muted: false,
  subtitlesEnabled: true,
  musicEnabled: true,
};

interface AudioContextValue {
  settings: AudioSettings;
  audioUnlocked: boolean;
  ambienceScene: AmbienceScene;
  isSpeaking: boolean;
  isPaused: boolean;
  currentSubtitle: string;
  lastSpokenText: string;
  speechProgress: number;
  unlockAudio: () => void;
  setAmbienceScene: (scene: AmbienceScene) => void;
  setMusicVolume: (val: number) => void;
  setVoiceVolume: (val: number) => void;
  setSfxVolume: (val: number) => void;
  toggleMute: () => void;
  toggleSubtitles: () => void;
  toggleMusic: () => void;
  playSfx: (kind: SfxKind) => void;
  speak: (text: string, assistantId?: AssistantId | null, onFinish?: () => void) => void;
  pauseSpeech: () => void;
  resumeSpeech: () => void;
  stopSpeech: () => void;
  replaySpeech: (assistantId?: AssistantId | null) => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

function splitIntoSentences(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];
  const parts = cleaned.match(/[^.!?]+[.!?]*/g) ?? [cleaned];
  return parts.map((p) => p.trim()).filter(Boolean);
}

export const AudioSystemProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<AudioSettings>(() => {
    try {
      const raw = localStorage.getItem(AUDIO_STORAGE_KEY);
      if (!raw) return DEFAULT_AUDIO_SETTINGS;
      return { ...DEFAULT_AUDIO_SETTINGS, ...(JSON.parse(raw) as Partial<AudioSettings>) };
    } catch {
      return DEFAULT_AUDIO_SETTINGS;
    }
  });

  const [audioUnlocked, setAudioUnlocked] = useState(false);
  const [ambienceScene, setAmbienceSceneState] = useState<AmbienceScene>('academy');
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentSubtitle, setCurrentSubtitle] = useState('');
  const [lastSpokenText, setLastSpokenText] = useState('');
  const [speechProgress, setSpeechProgress] = useState(0);

  const webAudioRef = useRef<AudioContext | null>(null);
  const musicGainRef = useRef<GainNode | null>(null);
  const sfxGainRef = useRef<GainNode | null>(null);
  const musicTimerRef = useRef<number | null>(null);
  const ambienceSceneRef = useRef<AmbienceScene>('academy');
  const stepIndexRef = useRef(0);

  const queueRef = useRef<string[]>([]);
  const activeSentenceIdxRef = useRef(0);
  const activeAssistantRef = useRef<AssistantId>('gojo');
  const onFinishRef = useRef<(() => void) | undefined>(undefined);
  const speechSessionRef = useRef(0);
  const fallbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(AUDIO_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  // Sync Web Audio gains with current settings
  useEffect(() => {
    const ctx = webAudioRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;
    if (musicGainRef.current) {
      const targetMusic =
        settings.muted || !settings.musicEnabled ? 0 : settings.musicVolume * 0.16;
      musicGainRef.current.gain.setTargetAtTime(targetMusic, now, 0.15);
    }
    if (sfxGainRef.current) {
      const targetSfx = settings.muted ? 0 : settings.sfxVolume * 0.45;
      sfxGainRef.current.gain.setTargetAtTime(targetSfx, now, 0.05);
    }
  }, [settings]);

  const startMusicScheduler = useCallback(() => {
    if (musicTimerRef.current !== null) return;

    const academyScale = [261.63, 329.63, 392.0, 493.88, 523.25, 392.0, 329.63, 440.0];
    const labScale = [196.0, 246.94, 293.66, 369.99, 392.0, 293.66, 220.0, 329.63];

    const tickNote = () => {
      const ctx = webAudioRef.current;
      const gain = musicGainRef.current;
      if (!ctx || !gain || ctx.state !== 'running') return;

      const scale = ambienceSceneRef.current === 'lab' ? labScale : academyScale;
      const idx = stepIndexRef.current % scale.length;
      stepIndexRef.current += 1;
      const freq = scale[idx];

      const osc = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = ambienceSceneRef.current === 'lab' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(ambienceSceneRef.current === 'lab' ? 620 : 950, ctx.currentTime);

      const now = ctx.currentTime;
      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(0.32, now + 0.35);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

      osc.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(gain);

      osc.start(now);
      osc.stop(now + 1.9);
    };

    musicTimerRef.current = window.setInterval(tickNote, 1300);
  }, []);

  const ensureAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!webAudioRef.current) {
      const AudioClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioClass) return null;
      const ctx = new AudioClass();
      const mGain = ctx.createGain();
      const sGain = ctx.createGain();
      mGain.gain.value =
        settings.muted || !settings.musicEnabled ? 0 : settings.musicVolume * 0.16;
      sGain.gain.value = settings.muted ? 0 : settings.sfxVolume * 0.45;
      mGain.connect(ctx.destination);
      sGain.connect(ctx.destination);
      webAudioRef.current = ctx;
      musicGainRef.current = mGain;
      sfxGainRef.current = sGain;
    }
    if (webAudioRef.current.state === 'suspended') {
      webAudioRef.current.resume().catch(() => {});
    }
    startMusicScheduler();
    return webAudioRef.current;
  }, [settings.musicEnabled, settings.musicVolume, settings.muted, settings.sfxVolume, startMusicScheduler]);

  const unlockAudio = useCallback(() => {
    setAudioUnlocked(true);
    ensureAudioContext();
  }, [ensureAudioContext]);

  const setAmbienceScene = useCallback((scene: AmbienceScene) => {
    ambienceSceneRef.current = scene;
    setAmbienceSceneState(scene);
  }, []);

  const playSfx = useCallback(
    (kind: SfxKind) => {
      if (settings.muted || settings.sfxVolume <= 0) return;
      const ctx = ensureAudioContext();
      const dest = sfxGainRef.current;
      if (!ctx || !dest) return;
      setAudioUnlocked(true);

      const now = ctx.currentTime;

      const playTone = (
        freqStart: number,
        freqEnd: number,
        duration: number,
        type: OscillatorType = 'sine',
        delay = 0,
        vol = 0.25
      ) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freqStart, now + delay);
        if (freqEnd !== freqStart) {
          osc.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), now + delay + duration);
        }
        g.gain.setValueAtTime(0.0001, now + delay);
        g.gain.linearRampToValueAtTime(vol, now + delay + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + delay + duration);
        osc.connect(g);
        g.connect(dest);
        osc.start(now + delay);
        osc.stop(now + delay + duration + 0.02);
      };

      switch (kind) {
        case 'click':
          playTone(620, 880, 0.09, 'sine', 0, 0.18);
          break;
        case 'select':
          playTone(440, 660, 0.14, 'triangle', 0, 0.22);
          playTone(660, 880, 0.18, 'sine', 0.07, 0.2);
          break;
        case 'door':
          playTone(130, 65, 0.65, 'sawtooth', 0, 0.16);
          playTone(220, 440, 0.5, 'triangle', 0.12, 0.18);
          break;
        case 'experiment':
          playTone(392, 587.33, 0.2, 'triangle', 0, 0.2);
          playTone(587.33, 783.99, 0.26, 'sine', 0.1, 0.2);
          break;
        case 'achievement':
          playTone(523.25, 523.25, 0.14, 'triangle', 0, 0.24);
          playTone(659.25, 659.25, 0.14, 'triangle', 0.1, 0.24);
          playTone(783.99, 783.99, 0.16, 'triangle', 0.2, 0.25);
          playTone(1046.5, 1046.5, 0.35, 'sine', 0.3, 0.28);
          break;
        case 'wrong':
          playTone(260, 170, 0.24, 'sawtooth', 0, 0.15);
          break;
      }
    },
    [ensureAudioContext, settings.muted, settings.sfxVolume]
  );

  const clearFallbackTimer = () => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const stopSpeech = useCallback(() => {
    speechSessionRef.current += 1;
    clearFallbackTimer();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    queueRef.current = [];
    setIsSpeaking(false);
    setIsPaused(false);
    setSpeechProgress(0);
  }, []);

  const speakNextSentence = useCallback(
    (sessionId: number) => {
      if (sessionId !== speechSessionRef.current) return;
      const sentences = queueRef.current;
      const idx = activeSentenceIdxRef.current;

      if (idx >= sentences.length) {
        setIsSpeaking(false);
        setIsPaused(false);
        setSpeechProgress(100);
        onFinishRef.current?.();
        return;
      }

      const sentence = sentences[idx];
      setCurrentSubtitle(sentence);
      setSpeechProgress(Math.round(((idx + 1) / sentences.length) * 100));

      const assistant = getAssistantById(activeAssistantRef.current);
      const canUseSpeech =
        typeof window !== 'undefined' &&
        'speechSynthesis' in window &&
        !settings.muted &&
        settings.voiceVolume > 0;

      if (!canUseSpeech) {
        setIsSpeaking(true);
        const estimatedMs = Math.min(4500, Math.max(1400, sentence.length * 48));
        clearFallbackTimer();
        fallbackTimerRef.current = window.setTimeout(() => {
          if (sessionId !== speechSessionRef.current) return;
          activeSentenceIdxRef.current += 1;
          speakNextSentence(sessionId);
        }, estimatedMs);
        return;
      }

      const utter = new SpeechSynthesisUtterance(sentence);
      utter.pitch = assistant.voiceProfile.pitch;
      utter.rate = assistant.voiceProfile.rate;
      utter.volume = Math.max(0, Math.min(1, settings.voiceVolume));

      const voices = window.speechSynthesis.getVoices();
      const englishVoice =
        voices.find((v) => v.lang.startsWith('en') && /natural|google|samantha|daniel|aria/i.test(v.name)) ??
        voices.find((v) => v.lang.startsWith('en'));
      if (englishVoice) {
        utter.voice = englishVoice;
      }

      utter.onstart = () => {
        if (sessionId !== speechSessionRef.current) return;
        setIsSpeaking(true);
        setIsPaused(false);
      };

      utter.onend = () => {
        if (sessionId !== speechSessionRef.current) return;
        activeSentenceIdxRef.current += 1;
        speakNextSentence(sessionId);
      };

      utter.onerror = () => {
        if (sessionId !== speechSessionRef.current) return;
        activeSentenceIdxRef.current += 1;
        speakNextSentence(sessionId);
      };

      try {
        window.speechSynthesis.speak(utter);
      } catch {
        setIsSpeaking(false);
      }
    },
    [settings.muted, settings.voiceVolume]
  );

  const speak = useCallback(
    (text: string, assistantId?: AssistantId | null, onFinish?: () => void) => {
      ensureAudioContext();
      setAudioUnlocked(true);
      stopSpeech();

      const sentences = splitIntoSentences(text);
      if (sentences.length === 0) return;

      activeAssistantRef.current = assistantId ?? 'gojo';
      queueRef.current = sentences;
      activeSentenceIdxRef.current = 0;
      onFinishRef.current = onFinish;
      setLastSpokenText(text);
      setCurrentSubtitle(sentences[0]);
      setIsSpeaking(true);
      setIsPaused(false);

      const session = speechSessionRef.current;
      speakNextSentence(session);
    },
    [ensureAudioContext, speakNextSentence, stopSpeech]
  );

  const pauseSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.pause();
    }
    clearFallbackTimer();
    setIsPaused(true);
    setIsSpeaking(false);
  }, []);

  const resumeSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.resume();
    }
    setIsPaused(false);
    setIsSpeaking(true);
  }, []);

  const replaySpeech = useCallback(
    (assistantId?: AssistantId | null) => {
      if (!lastSpokenText) return;
      speak(lastSpokenText, assistantId ?? activeAssistantRef.current);
    },
    [lastSpokenText, speak]
  );

  useEffect(() => {
    return () => {
      stopSpeech();
      if (musicTimerRef.current !== null) {
        window.clearInterval(musicTimerRef.current);
      }
      if (webAudioRef.current) {
        webAudioRef.current.close().catch(() => {});
      }
    };
  }, [stopSpeech]);

  return (
    <AudioCtx.Provider
      value={{
        settings,
        audioUnlocked,
        ambienceScene,
        isSpeaking,
        isPaused,
        currentSubtitle,
        lastSpokenText,
        speechProgress,
        unlockAudio,
        setAmbienceScene,
        setMusicVolume: (val) => setSettings((s) => ({ ...s, musicVolume: val })),
        setVoiceVolume: (val) => setSettings((s) => ({ ...s, voiceVolume: val })),
        setSfxVolume: (val) => setSettings((s) => ({ ...s, sfxVolume: val })),
        toggleMute: () => {
          setSettings((s) => {
            const nextMuted = !s.muted;
            if (nextMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
              window.speechSynthesis.cancel();
            }
            return { ...s, muted: nextMuted };
          });
        },
        toggleSubtitles: () =>
          setSettings((s) => ({ ...s, subtitlesEnabled: !s.subtitlesEnabled })),
        toggleMusic: () => setSettings((s) => ({ ...s, musicEnabled: !s.musicEnabled })),
        playSfx,
        speak,
        pauseSpeech,
        resumeSpeech,
        stopSpeech,
        replaySpeech,
      }}
    >
      {children}
    </AudioCtx.Provider>
  );
};

export function useAudioSystem(): AudioContextValue {
  const ctx = useContext(AudioCtx);
  if (!ctx) throw new Error('useAudioSystem must be used inside AudioSystemProvider');
  return ctx;
}
