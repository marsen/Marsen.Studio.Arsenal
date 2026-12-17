'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useEffect, useSyncExternalStore } from 'react';
import { getServerSnapshot, getSnapshot, subscribe, type Tone } from './toneStorage';

/**
 * 展覽館自己的配色，只作用在這一頁，不動全站 token。
 * 暗色像關了燈的展廳；亮色用米白牆面、深褐字，避免純白刺眼。
 */
const TONES: Record<Tone, Record<string, string>> = {
  dark: {
    '--ma-bg': '#151412',
    '--ma-wall': '#1c1a17',
    '--ma-fg': '#e6e0d5',
    '--ma-muted': '#9b9387',
    '--ma-line': '#33302b',
  },
  light: {
    '--ma-bg': '#ece6dc',
    '--ma-wall': '#e4ddd1',
    '--ma-fg': '#2b2722',
    '--ma-muted': '#776e63',
    '--ma-line': '#d3c9ba',
  },
};

/** 中文標題用的襯線字：macOS 的宋體、Windows 的細明體，最後退回系統 serif。 */
export const SERIF: CSSProperties = {
  fontFamily: '"Songti TC", "Noto Serif TC", "PMingLiU", "Times New Roman", serif',
};

/** 站內導覽列與頁尾讀的是全站 token，在這一頁暫時換成展覽館的配色，離開時還原。 */
const SITE_TOKENS: Record<string, string> = {
  '--background': '--ma-bg',
  '--foreground': '--ma-fg',
  '--muted-foreground': '--ma-muted',
  '--border': '--ma-line',
};

export default function ThemeFrame({ children }: { children: ReactNode }) {
  const tone = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    const root = document.documentElement.style;
    for (const [token, source] of Object.entries(SITE_TOKENS)) root.setProperty(token, TONES[tone][source]);
    return () => {
      for (const token of Object.keys(SITE_TOKENS)) root.removeProperty(token);
    };
  }, [tone]);

  return (
    <div
      data-tone={tone}
      className="relative left-1/2 w-screen -translate-x-1/2 bg-[var(--ma-bg)] text-[var(--ma-fg)] transition-colors duration-300"
      style={TONES[tone] as CSSProperties}
    >
      {children}
    </div>
  );
}
