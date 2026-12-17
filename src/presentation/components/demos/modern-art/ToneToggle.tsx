'use client';

import { useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import { getServerSnapshot, getSnapshot, saveTone, subscribe } from './toneStorage';

const ICON_PROPS = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

function SunIcon() {
  return (
    <svg {...ICON_PROPS}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg {...ICON_PROPS}>
      <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
    </svg>
  );
}

/**
 * 展覽館的暗／亮切換，放在導覽列語系切換鈕旁邊。
 * 暗色時顯示太陽（按下變亮），亮色時顯示月亮（按下變暗）。
 */
export default function ToneToggle() {
  const t = useTranslations('modernArt');
  const tone = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const next = tone === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={() => saveTone(next)}
      aria-label={next === 'light' ? t('toneToLight') : t('toneToDark')}
      title={next === 'light' ? t('toneToLight') : t('toneToDark')}
      className="flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-accent"
    >
      {tone === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
