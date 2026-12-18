import { useState } from 'react';
import { speechSupported, useSpeech } from './useSpeech';

// 영어 문장 + 바로 아래 해석. hideKo가 켜져 있으면 해석을 눌러서 볼 수 있다.
export default function Sentence({ en, ko, hideKo, speakText }) {
  const speak = useSpeech();
  const [revealed, setRevealed] = useState(false);
  const hidden = hideKo && !revealed;

  return (
    <div className="sentence">
      <div className="sentence-en">
        <span>{en}</span>
        {speechSupported && (
          <button
            type="button"
            className="icon-btn"
            onClick={() => speak(speakText ?? en)}
            aria-label={`발음 듣기: ${en}`}
            title="발음 듣기"
          >
            🔊
          </button>
        )}
      </div>
      <button
        type="button"
        className={`sentence-ko${hidden ? ' is-hidden' : ''}`}
        onClick={() => setRevealed((r) => !r)}
        disabled={!hideKo}
        aria-label={hidden ? '해석 보기' : undefined}
      >
        {hidden ? '눌러서 해석 보기' : ko}
      </button>
    </div>
  );
}
