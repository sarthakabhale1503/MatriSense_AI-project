import { Volume2, VolumeX, Pause, Play } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import { t } from '../translations/translations';
import { Language } from '../context/AppContext';
import { Mother } from '../data/mockData';

interface RiskVoiceGuidanceProps {
  mother: Mother;
  language: Language;
}

type SpeechStatus = 'idle' | 'speaking' | 'paused';

const LANG_PRIORITY: Record<Language, string[]> = {
  hi: ['hi-IN', 'hi'],
  mr: ['mr-IN', 'mr', 'hi-IN', 'hi'],
  en: ['en-IN', 'en-US', 'en-GB', 'en'],
};

export function selectBestVoice(
  voices: SpeechSynthesisVoice[],
  language: Language
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefs = LANG_PRIORITY[language] || LANG_PRIORITY.en;

  // Prefer localService voices first (Windows/macOS native voices) for reliable audible output
  const localVoices = voices.filter((v) => v.localService);
  const pools = localVoices.length ? [localVoices, voices] : [voices];

  for (const pool of pools) {
    for (const tag of prefs) {
      const exact = pool.find((v) => v.lang.toLowerCase() === tag.toLowerCase());
      if (exact) return exact;
      const prefix = tag.split('-')[0].toLowerCase();
      const partial = pool.find((v) => v.lang.toLowerCase().startsWith(prefix));
      if (partial) return partial;
    }
  }

  // If requested language has no voice (e.g. hi/mr on an English-only OS), fall back to a local English/default voice
  return (
    localVoices.find((v) => v.lang.toLowerCase().startsWith('en')) ||
    localVoices[0] ||
    voices.find((v) => v.default) ||
    voices[0] ||
    null
  );
}

function splitIntoChunks(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?।])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length ? parts : [text.trim()];
}

export function RiskVoiceGuidance({ mother, language }: RiskVoiceGuidanceProps) {
  const [status, setStatus] = useState<SpeechStatus>('idle');
  const [isSupported, setIsSupported] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [error, setError] = useState<string | null>(null);

  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const startTimerRef = useRef<number | null>(null);
  const watchdogRef = useRef<number | null>(null);
  const queueRef = useRef<string[]>([]);
  const activeSessionRef = useRef<number>(0);

  const clearTimers = useCallback(() => {
    if (startTimerRef.current !== null) {
      window.clearTimeout(startTimerRef.current);
      startTimerRef.current = null;
    }
    if (watchdogRef.current !== null) {
      window.clearTimeout(watchdogRef.current);
      watchdogRef.current = null;
    }
  }, []);

  const stopSpeech = useCallback(() => {
    activeSessionRef.current += 1;
    clearTimers();
    queueRef.current = [];
    utteranceRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setStatus('idle');
  }, [clearTimers]);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !('speechSynthesis' in window) ||
      typeof SpeechSynthesisUtterance === 'undefined'
    ) {
      setIsSupported(false);
      return;
    }

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      if (available.length > 0) {
        setVoices(available);
      }
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      stopSpeech();
    };
  }, [stopSpeech]);

  useEffect(() => {
    stopSpeech();
    setError(null);
  }, [mother.id, mother.riskLevel, language, stopSpeech]);

  const getVoiceMessage = () => {
    const isPostnatal = mother.isPostnatal;
    const riskLevel = mother.riskLevel;

    let baseMessage = '';
    if (isPostnatal) {
      switch (riskLevel) {
        case 'medium':
          baseMessage = t('voicePostnatalMediumRiskMessage', language);
          break;
        case 'high':
          baseMessage = t('voicePostnatalHighRiskMessage', language);
          break;
        default:
          baseMessage = t('voicePostnatalLowRiskMessage', language);
      }
    } else {
      switch (riskLevel) {
        case 'medium':
          baseMessage = t('voiceMediumRiskMessage', language);
          break;
        case 'high':
          baseMessage = t('voiceHighRiskMessage', language);
          break;
        default:
          baseMessage = t('voiceLowRiskMessage', language);
      }
    }

    if (language === 'en' && !isPostnatal && mother.pregnancyWeek > 0) {
      const latest = mother.healthRecords?.[0];
      const vitalsNote = latest
        ? ` Your latest recorded blood pressure is ${latest.bp} and hemoglobin is ${latest.hemoglobin} grams per deciliter.`
        : '';
      return `You are currently in week ${mother.pregnancyWeek} of pregnancy. ${baseMessage}${vitalsNote}`;
    }

    return baseMessage;
  };

  const speakNextChunk = useCallback(
    (sessionId: number, selectedVoice: SpeechSynthesisVoice | null, fallbackLang: string) => {
      if (sessionId !== activeSessionRef.current) return;

      const nextText = queueRef.current.shift();
      if (!nextText) {
        utteranceRef.current = null;
        clearTimers();
        setStatus('idle');
        return;
      }

      const utterance = new SpeechSynthesisUtterance(nextText);
      utterance.lang = selectedVoice?.lang || fallbackLang;
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }
      utterance.rate = 0.95;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      utterance.onstart = () => {
        if (sessionId !== activeSessionRef.current) return;
        if (watchdogRef.current !== null) {
          window.clearTimeout(watchdogRef.current);
          watchdogRef.current = null;
        }
        setStatus('speaking');
      };

      utterance.onpause = () => {
        if (sessionId !== activeSessionRef.current) return;
        setStatus('paused');
      };

      utterance.onresume = () => {
        if (sessionId !== activeSessionRef.current) return;
        setStatus('speaking');
      };

      utterance.onend = () => {
        if (sessionId !== activeSessionRef.current) return;
        if (queueRef.current.length > 0) {
          speakNextChunk(sessionId, selectedVoice, fallbackLang);
        } else {
          utteranceRef.current = null;
          clearTimers();
          setStatus('idle');
        }
      };

      utterance.onerror = (event) => {
        if (sessionId !== activeSessionRef.current) return;
        utteranceRef.current = null;
        queueRef.current = [];
        clearTimers();
        setStatus('idle');
        if (event.error !== 'interrupted' && event.error !== 'canceled') {
          setError(`Unable to play voice guidance (${event.error || 'speech error'}).`);
        }
      };

      utteranceRef.current = utterance;

      // Clear any stuck paused queue before speaking
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      window.speechSynthesis.speak(utterance);

      // Watchdog: never stay stuck in a false speaking state if onstart never fires
      watchdogRef.current = window.setTimeout(() => {
        if (sessionId !== activeSessionRef.current) return;
        if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
          stopSpeech();
          setError('Browser did not start audio playback. Please check your device volume and browser speech settings.');
        }
      }, 2500);
    },
    [clearTimers, stopSpeech]
  );

  const handleSpeak = () => {
    if (!isSupported) {
      setError('Text-to-speech is not supported in this browser.');
      return;
    }

    setError(null);

    const message = getVoiceMessage();
    if (!message || !message.trim()) {
      setError('No guidance text is available to read.');
      return;
    }

    const availableVoices = voices.length ? voices : window.speechSynthesis.getVoices();
    if (!availableVoices.length) {
      setError('No speech voices are available on this browser or device.');
      return;
    }

    const selectedVoice = selectBestVoice(availableVoices, language);
    const defaultLang =
      language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-US';

    const wasActive = window.speechSynthesis.speaking || window.speechSynthesis.pending;
    stopSpeech();

    const sessionId = activeSessionRef.current;
    queueRef.current = splitIntoChunks(message);

    if (wasActive) {
      startTimerRef.current = window.setTimeout(() => {
        startTimerRef.current = null;
        speakNextChunk(sessionId, selectedVoice, defaultLang);
      }, 60);
    } else {
      // Speak synchronously inside the click handler to preserve user-gesture activation
      speakNextChunk(sessionId, selectedVoice, defaultLang);
    }
  };

  const handlePauseResume = () => {
    if (!isSupported) return;
    if (status === 'speaking') {
      window.speechSynthesis.pause();
      setStatus('paused');
    } else if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('speaking');
    }
  };

  if (!isSupported) {
    return (
      <div className="mt-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-800">
        Voice guidance is not supported in this browser.
      </div>
    );
  }

  return (
    <div className="mt-4">
      {status === 'idle' ? (
        <button
          type="button"
          onClick={handleSpeak}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg"
        >
          <Volume2 className="w-5 h-5" />
          <span style={{ fontWeight: 600 }}>🔊 Play Voice Guidance</span>
        </button>
      ) : (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handlePauseResume}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all bg-blue-600 hover:bg-blue-700 text-white"
          >
            {status === 'paused' ? (
              <>
                <Play className="w-5 h-5" />
                <span style={{ fontWeight: 600 }}>Resume</span>
              </>
            ) : (
              <>
                <Pause className="w-5 h-5" />
                <span style={{ fontWeight: 600 }}>Pause</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={stopSpeech}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg transition-all bg-green-600 hover:bg-green-700 text-white"
          >
            <VolumeX className="w-5 h-5" />
            <span style={{ fontWeight: 600 }}>Stop Voice Guidance</span>
          </button>
        </div>
      )}
      {error && (
        <p className="mt-2 text-xs text-red-600 text-center" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
