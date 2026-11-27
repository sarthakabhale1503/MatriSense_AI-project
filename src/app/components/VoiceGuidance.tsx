import { Volume2, VolumeX } from 'lucide-react';
import { useState, useEffect } from 'react';

interface VoiceGuidanceProps {
  text: string;
  language: 'en' | 'hi' | 'mr';
  autoPlay?: boolean;
}

export function VoiceGuidance({ text, language, autoPlay = false }: VoiceGuidanceProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(true);

  useEffect(() => {
    // Check if speech synthesis is supported
    if (!('speechSynthesis' in window)) {
      setIsSupported(false);
    }
  }, []);

  useEffect(() => {
    // Auto-play if enabled
    if (autoPlay && isSupported) {
      const timer = setTimeout(() => {
        handleSpeak();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [autoPlay, text, language]);

  const handleSpeak = () => {
    if (!isSupported) {
      alert('Text-to-speech is not supported in your browser');
      return;
    }

    // Stop any ongoing speech
    window.speechSynthesis.cancel();

    if (isSpeaking) {
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set language code
    switch (language) {
      case 'hi':
        utterance.lang = 'hi-IN';
        break;
      case 'mr':
        utterance.lang = 'mr-IN';
        break;
      default:
        utterance.lang = 'en-IN';
    }

    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    utterance.onstart = () => {
      setIsSpeaking(true);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
    };

    utterance.onerror = () => {
      setIsSpeaking(false);
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    setIsSpeaking(false);
  };

  if (!isSupported) {
    return null;
  }

  return (
    <button
      onClick={isSpeaking ? handleStop : handleSpeak}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
        isSpeaking 
          ? 'bg-green-500 text-white animate-pulse' 
          : 'bg-blue-500 text-white hover:bg-blue-600'
      }`}
      title={isSpeaking ? 'Stop voice guidance' : 'Play voice guidance'}
    >
      {isSpeaking ? (
        <>
          <VolumeX className="w-5 h-5" />
          <span className="text-sm" style={{ fontWeight: 600 }}>Stop</span>
        </>
      ) : (
        <>
          <Volume2 className="w-5 h-5" />
          <span className="text-sm" style={{ fontWeight: 600 }}>Play Voice</span>
        </>
      )}
    </button>
  );
}
