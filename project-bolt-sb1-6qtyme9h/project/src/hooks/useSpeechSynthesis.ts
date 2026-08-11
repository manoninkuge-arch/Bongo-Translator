import { useCallback, useEffect, useRef, useState } from 'react';

export function useSpeechSynthesis() {
  const [supported] = useState(() => typeof window !== 'undefined' && 'speechSynthesis' in window);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const utterRef = useRef<SpeechSynthesisUtterance | null>(null);

  const speak = useCallback((text: string, lang: string, id?: string) => {
    if (!supported || !text) {
      if (id) {
        setSpeakingId(id);
        setTimeout(() => setSpeakingId(null), Math.min(3000, Math.max(1200, text.length * 70)));
      }
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const base = lang.split('-')[0];
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.toLowerCase().startsWith(base.toLowerCase()));
    if (match) u.voice = match;
    u.lang = match ? match.lang : base;
    u.rate = 0.95;
    u.onstart = () => id && setSpeakingId(id);
    u.onend = () => id && setSpeakingId(null);
    u.onerror = () => id && setSpeakingId(null);
    utterRef.current = u;
    window.speechSynthesis.speak(u);
  }, [supported]);

  const stop = useCallback(() => {
    if (supported) window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, [supported]);

  useEffect(() => {
    return () => {
      if (supported) window.speechSynthesis.cancel();
    };
  }, [supported]);

  return { speak, stop, speakingId, supported };
}
