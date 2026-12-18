import { useState } from 'react';
import Sentence from './Sentence';

export default function Quiz({ items, hideKo }) {
  const [picked, setPicked] = useState({});
  const answered = Object.keys(picked).length;
  const correct = items.filter((item, i) => picked[i] === item.answer).length;

  return (
    <section className="quiz">
      <div className="section-head">
        <h3>퀴즈</h3>
        <span className="score">
          {correct} / {items.length} 정답
        </span>
      </div>

      <ol className="quiz-list">
        {items.map((item, i) => {
          const choice = picked[i];
          const done = choice !== undefined;
          const filled = done ? item.q.replace('___', item.answer) : item.q;
          return (
            <li key={item.q} className="quiz-item">
              <Sentence
                en={filled}
                ko={item.ko}
                hideKo={hideKo}
                speakText={done ? filled : item.q}
              />
              <div className="options">
                {item.options.map((opt) => {
                  let cls = 'option';
                  if (done && opt === item.answer) cls += ' correct';
                  else if (done && opt === choice) cls += ' wrong';
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      disabled={done}
                      onClick={() => setPicked((p) => ({ ...p, [i]: opt }))}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {done && (
                <p className={`feedback ${choice === item.answer ? 'ok' : 'no'}`}>
                  {choice === item.answer ? '정답! ' : `아쉬워요. 정답은 "${item.answer}". `}
                  {item.tip}
                </p>
              )}
            </li>
          );
        })}
      </ol>

      {answered > 0 && (
        <button type="button" className="reset-btn" onClick={() => setPicked({})}>
          다시 풀기
        </button>
      )}
    </section>
  );
}
