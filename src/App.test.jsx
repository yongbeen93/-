import { describe, expect, test } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { lessons } from './data/lessons';

// 문장 끝(. ! ?) 개수로 영어 문장 수를 센다.
const countSentences = (text) =>
  text.replace(/___/g, 'x').split(/(?<=[.!?])\s+/).filter((s) => s.trim()).length;

describe('lesson data rules', () => {
  const all = lessons.flatMap((l) => [
    ...l.examples.map((e) => ({ en: e.en, ko: e.ko })),
    ...l.quiz.map((q) => ({ en: q.q, ko: q.ko })),
  ]);

  test.each(all)('"$en" is at most 2 sentences and has a translation', ({ en, ko }) => {
    expect(countSentences(en)).toBeLessThanOrEqual(2);
    expect(ko.trim().length).toBeGreaterThan(0);
  });

  test('each lesson has 3-5 examples and quiz answers are valid options', () => {
    for (const l of lessons) {
      expect(l.examples.length).toBeGreaterThanOrEqual(3);
      expect(l.examples.length).toBeLessThanOrEqual(5);
      for (const q of l.quiz) expect(q.options).toContain(q.answer);
    }
  });
});

test('renders first lesson and grades a quiz answer', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 2 }).textContent).toBe(lessons[0].title);

  const first = lessons[0].quiz[0];
  fireEvent.click(screen.getAllByRole('button', { name: first.answer })[0]);
  expect(screen.getByText(/1 \/ 3 정답/)).toBeDefined();
});

test('hide translation toggle hides Korean text', () => {
  render(<App />);
  const ko = lessons[0].examples[0].ko;
  expect(screen.getByText(ko)).toBeDefined();
  fireEvent.click(screen.getByLabelText('해석 가리기'));
  expect(screen.queryByText(ko)).toBeNull();
});
