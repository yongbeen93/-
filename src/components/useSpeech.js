import { useCallback } from 'react';

// 브라우저 내장 음성(TTS)으로 영어 문장을 읽어준다.
export const speechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window;

export function useSpeech() {
  return useCallback((text) => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text.replace(/___/g, 'blank'));
    utter.lang = 'en-US';
    utter.rate = 0.9;
    window.speechSynthesis.speak(utter);
  }, []);
}
