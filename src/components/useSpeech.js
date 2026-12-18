import { useCallback } from 'react';

// 브라우저 내장 음성(TTS)으로 영어 문장을 읽어준다.
// 밸리걸(Valley Girl) 느낌: 미국 여성 목소리 + 높은 톤 + 살짝 빠른 말투.
// 내장 TTS는 억양 자체를 바꿀 수 없어서 목소리·높낮이·속도로 흉내만 낸다.
export const speechSupported =
  typeof window !== 'undefined' && 'speechSynthesis' in window;

const VALLEY_GIRL = { pitch: 1.5, rate: 1.1 };

// 브라우저/OS마다 있는 미국 여성 목소리 이름 (앞쪽일수록 우선)
const PREFERRED_VOICES = [
  'Samantha',
  'Ava',
  'Allison',
  'Susan',
  'Google US English',
  'Microsoft Jenny',
  'Microsoft Aria',
  'Microsoft Zira',
];

function pickVoice() {
  const voices = window.speechSynthesis.getVoices();
  const us = voices.filter((v) => v.lang.replace('_', '-').startsWith('en-US'));
  for (const name of PREFERRED_VOICES) {
    const found = us.find((v) => v.name.includes(name));
    if (found) return found;
  }
  return us.find((v) => /female|woman/i.test(v.name)) ?? us[0] ?? null;
}

// 목소리 목록은 늦게 로드될 수 있어서 미리 한 번 불러 둔다.
if (speechSupported) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', () =>
    window.speechSynthesis.getVoices()
  );
}

export function useSpeech() {
  return useCallback((text) => {
    if (!speechSupported) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text.replace(/___/g, 'blank'));
    utter.lang = 'en-US';
    const voice = pickVoice();
    if (voice) utter.voice = voice;
    utter.pitch = VALLEY_GIRL.pitch;
    utter.rate = VALLEY_GIRL.rate;
    window.speechSynthesis.speak(utter);
  }, []);
}
