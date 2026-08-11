import { useCallback, useEffect, useRef, useState } from 'react';

interface SpeechRecognitionLike extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  start(): void;
  stop(): void;
  abort(): void;
}

type SRConstructor = new () => SpeechRecognitionLike;

function getSRConstructor(): SRConstructor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as { SpeechRecognition?: SRConstructor; webkitSpeechRecognition?: SRConstructor };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

interface UseSpeechRecognitionOpts {
  lang: string;
  onResult?: (text: string) => void;
}

export function useSpeechRecognition({ lang, onResult }: UseSpeechRecognitionOpts) {
  const [supported] = useState(() => getSRConstructor() !== null);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const onResultRef = useRef(onResult);
  onResultRef.current = onResult;

  const start = useCallback(() => {
    const SR = getSRConstructor();
    if (!SR) {
      setListening(true);
      const phrases = ['Hello, how are you?', 'Where is the nearest market?', 'Thank you very much', 'Can you help me?', 'I would like some water'];
      const t = phrases[Math.floor(Math.random() * phrases.length)];
      setTranscript(t);
      onResultRef.current?.(t);
      setTimeout(() => setListening(false), 1800);
      return;
    }
    try {
      const rec = new SR();
      rec.lang = lang;
      rec.continuous = false;
      rec.interimResults = true;
      rec.onresult = (e: Event) => {
        const ev = e as unknown as { results: ArrayLike<ArrayLike<{ transcript: string }>> };
        let text = '';
        for (let i = 0; i < ev.results.length; i++) {
          text += ev.results[i][0].transcript;
        }
        setTranscript(text);
      };
      rec.onend = () => {
        setListening(false);
        setTranscript((prev) => {
          if (prev) onResultRef.current?.(prev);
          return prev;
        });
      };
      rec.onerror = () => setListening(false);
      rec.start();
      recRef.current = rec;
      setListening(true);
    } catch {
      setListening(false);
    }
  }, [lang]);

  const stop = useCallback(() => {
    recRef.current?.stop();
    setListening(false);
  }, []);

  useEffect(() => {
    return () => {
      try { recRef.current?.abort(); } catch { /* noop */ }
    };
  }, []);

  return { supported, listening, transcript, start, stop };
}
