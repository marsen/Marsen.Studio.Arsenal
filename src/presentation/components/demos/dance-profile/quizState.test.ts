import { describe, expect, it } from 'vitest';
import { DEMO_STATE, hasOwnAnswers, INITIAL_STATE, parseState, toggleRank } from './quizState';

describe('toggleRank', () => {
  it('應該讓每個選項各自設定順位，可以同順位', () => {
    expect(toggleRank({ A: 1, B: 2 }, 'C', 2)).toEqual({ A: 1, B: 2, C: 2 });
    expect(toggleRank({ A: 1, B: 2 }, 'B', 1)).toEqual({ A: 1, B: 1 });
  });

  it('應該在再點一次同順位時取消', () => {
    expect(toggleRank({ A: 1, B: 2 }, 'B', 2)).toEqual({ A: 1 });
  });
});

describe('parseState', () => {
  it('應該完整還原存檔', () => {
    expect(parseState(JSON.stringify(DEMO_STATE))).toEqual(DEMO_STATE);
  });

  it('應該依模式檢查答案：單選只能一個，單選和複選沒有順位', () => {
    const restore = (mode: string) =>
      parseState(JSON.stringify({ phase: 'quiz', mode, answers: { 1: { A: 1 }, 2: { A: 1, C: 1 }, 3: { A: 2 } } })).answers;
    expect(Object.keys(restore('single'))).toEqual(['1']);
    expect(Object.keys(restore('multiple'))).toEqual(['1', '2']);
    expect(Object.keys(restore('ranking'))).toEqual(['1', '2', '3']);
  });

  it('應該在存檔損壞時回到初始狀態', () => {
    expect(parseState('{oops')).toEqual(INITIAL_STATE);
    expect(parseState('{"mode":"other","answers":{}}')).toEqual(INITIAL_STATE);
  });

  it('應該丟掉不合法的答案，且未完成時不得停在結果頁', () => {
    const state = parseState(
      JSON.stringify({ phase: 'result', mode: 'ranking', index: 99, answers: { 1: { A: 5 }, 2: { B: 1, C: 1 }, 3: ['A'] }, demo: false }),
    );
    expect(state).toMatchObject({ phase: 'quiz', index: 19, answers: { 2: { B: 1, C: 1 } } });
    expect(Object.keys(state.answers)).toEqual(['2']);
  });
});

describe('hasOwnAnswers', () => {
  it('應該只把使用者自己的作答算進去', () => {
    expect(hasOwnAnswers(DEMO_STATE)).toBe(false);
    expect(hasOwnAnswers({ ...INITIAL_STATE, answers: { 1: { A: 1 } } })).toBe(true);
  });
});
