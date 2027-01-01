import { INITIAL_STATE, parseState, type QuizState } from './quizState';

/** 題目換掉時要換版本，舊題目的答案才不會套到新題目上。 */
const STORAGE_KEY = 'arsenal.dance-profile.v3';

const listeners = new Set<() => void>();
let snapshot: QuizState = INITIAL_STATE;
let loaded = false;

/** 訂閱作答狀態；切換語言會重新掛載頁面，狀態放在元件外才不會遺失。 */
export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getSnapshot(): QuizState {
  if (!loaded) {
    try {
      snapshot = parseState(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      snapshot = INITIAL_STATE;
    }
    loaded = true;
  }
  return snapshot;
}

/** SSR 時一律顯示介紹頁。 */
export function getServerSnapshot(): QuizState {
  return INITIAL_STATE;
}

export function saveState(state: QuizState): void {
  snapshot = state;
  loaded = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // 無痕模式或儲存空間被封鎖時，只在本次瀏覽生效
  }
  listeners.forEach((listener) => listener());
}
