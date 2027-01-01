'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Intro from './Intro';
import QuestionStep from './QuestionStep';
import { getServerSnapshot, getSnapshot, saveState, subscribe } from './quizStorage';
import ResultView from './ResultView';

export default function DanceProfile() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // 換階段或換題時回到頁首，手機上才不會停在上一題的底部
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [state.phase, state.index]);

  if (state.phase === 'quiz') return <QuestionStep key={state.index} state={state} onChange={saveState} />;
  if (state.phase === 'result') return <ResultView state={state} onChange={saveState} />;
  return <Intro state={state} onChange={saveState} />;
}
