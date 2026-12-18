import { useState } from 'react';
import './App.css';
import { lessons } from './data/lessons';
import Sentence from './components/Sentence';
import Quiz from './components/Quiz';

function App() {
  const [currentId, setCurrentId] = useState(lessons[0].id);
  const [hideKo, setHideKo] = useState(false);
  const index = lessons.findIndex((l) => l.id === currentId);
  const lesson = lessons[index];

  const go = (i) => {
    setCurrentId(lessons[i].id);
    window.scrollTo?.({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="app">
      <header className="topbar">
        <h1>회화로 배우는 영어 문법</h1>
        <label className="toggle">
          <input
            type="checkbox"
            checked={hideKo}
            onChange={(e) => setHideKo(e.target.checked)}
          />
          해석 가리기
        </label>
      </header>

      <div className="layout">
        <nav className="sidebar" aria-label="문법 목록">
          {lessons.map((l, i) => (
            <button
              key={l.id}
              type="button"
              className={`nav-item${l.id === currentId ? ' active' : ''}`}
              onClick={() => go(i)}
            >
              <span className="nav-num">{i + 1}</span>
              {l.title}
            </button>
          ))}
        </nav>

        {/* key로 레슨이 바뀌면 퀴즈·해석 상태를 초기화 */}
        <main className="content" key={lesson.id}>
          <p className="lesson-num">Lesson {index + 1}</p>
          <h2>{lesson.title}</h2>
          <p className="summary">{lesson.summary}</p>

          <section className="explain">
            <p>{lesson.explanation}</p>
            <p className="pattern">{lesson.pattern}</p>
          </section>

          <section>
            <div className="section-head">
              <h3>회화 예문</h3>
            </div>
            <div className="examples">
              {lesson.examples.map((ex) => (
                <Sentence key={ex.en} en={ex.en} ko={ex.ko} hideKo={hideKo} />
              ))}
            </div>
          </section>

          <Quiz items={lesson.quiz} hideKo={hideKo} />

          <div className="pager">
            <button type="button" disabled={index === 0} onClick={() => go(index - 1)}>
              ← 이전
            </button>
            <button
              type="button"
              disabled={index === lessons.length - 1}
              onClick={() => go(index + 1)}
            >
              다음 →
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
