'use client';

import { useSyncExternalStore } from 'react';
import { useTranslations } from 'next-intl';
import type { Category } from './data';
import type { CategoryMode } from './timeline';
import { SERIF } from './ThemeFrame';
import { getServerSnapshot, getSnapshot, saveTone, subscribe, type Tone } from './toneStorage';

type Props = {
  categories: Category<string>[];
  activeId: string;
  mode: CategoryMode;
  onModeChange: (mode: CategoryMode) => void;
  onJump: (categoryId: string) => void;
};

export const CATEGORY_BAR_ID = 'modern-art-category-bar';

/** 兩個選項的文字切換，選中的加底線，不用膠囊按鈕。 */
function TextSwitch<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (id: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="flex shrink-0 items-center gap-1 text-sm">
      {options.map((option, i) => (
        <span key={option.id} className="flex items-center gap-1">
          {i > 0 && <span aria-hidden className="text-[var(--ma-line)]">/</span>}
          <button
            type="button"
            aria-pressed={value === option.id}
            onClick={() => onChange(option.id)}
            className={`min-h-9 whitespace-nowrap px-1 underline-offset-[6px] transition-colors ${
              value === option.id
                ? 'text-[var(--ma-fg)] underline decoration-1'
                : 'text-[var(--ma-muted)] hover:text-[var(--ma-fg)]'
            }`}
          >
            {option.label}
          </button>
        </span>
      ))}
    </div>
  );
}

function Switches({ mode, onModeChange }: Pick<Props, 'mode' | 'onModeChange'>) {
  const t = useTranslations('modernArt');
  const tone = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <>
      <TextSwitch<CategoryMode>
        label={t('modeLabel')}
        value={mode}
        options={[
          { id: 'theme', label: t('modeTheme') },
          { id: 'movement', label: t('modeMovement') },
        ]}
        onChange={onModeChange}
      />
      <TextSwitch<Tone>
        label={t('toneLabel')}
        value={tone}
        options={[
          { id: 'dark', label: t('toneDark') },
          { id: 'light', label: t('toneLight') },
        ]}
        onChange={saveTone}
      />
    </>
  );
}

/** 桌機：sticky 側邊欄。 */
export function CategoryRail({ categories, activeId, mode, onModeChange, onJump }: Props) {
  const t = useTranslations('modernArt');

  return (
    <aside
      aria-label={t('railLabel')}
      className="sticky top-12 hidden max-h-[calc(100vh-4rem)] self-start overflow-y-auto py-12 lg:block"
    >
      <div className="mb-6 flex flex-col gap-1 border-b border-[var(--ma-line)] pb-4">
        <Switches mode={mode} onModeChange={onModeChange} />
      </div>
      <ol>
        {categories.map((category) => {
          const active = category.id === activeId;
          return (
            <li key={category.id}>
              <button
                type="button"
                onClick={() => onJump(category.id)}
                className={`flex w-full items-baseline gap-3 py-1.5 text-left transition-colors ${
                  active ? 'text-[var(--ma-fg)]' : 'text-[var(--ma-muted)] hover:text-[var(--ma-fg)]'
                }`}
              >
                <span
                  aria-hidden
                  className="h-px w-4 shrink-0 translate-y-[-0.3em] transition-all"
                  style={{ background: active ? category.color : 'var(--ma-line)', width: active ? 24 : 12 }}
                />
                <span className="text-[15px] leading-snug" style={SERIF}>
                  {category.nameZh}
                </span>
              </button>
              {active && (
                <p className="mb-3 ml-9 mt-1 text-[13px] leading-relaxed text-[var(--ma-muted)]">
                  <span className="mb-1 block italic">{category.nameEn}</span>
                  {category.description}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </aside>
  );
}

/** 手機與平板：頂部橫向列，切換在最左，目前分類以底線標示。 */
export function CategoryBar({ categories, activeId, mode, onModeChange, onJump }: Props) {
  const t = useTranslations('modernArt');

  return (
    <nav
      id={CATEGORY_BAR_ID}
      aria-label={t('railLabel')}
      className="sticky top-8 z-40 flex items-center gap-4 overflow-x-auto border-b border-[var(--ma-line)] bg-[var(--ma-bg)] px-6 py-1 lg:hidden"
    >
      {/* 往左推進 nav 的 padding 區，讓捲動中的分類不會從切換列左側露出來 */}
      <div className="sticky -left-6 z-10 -ml-6 flex shrink-0 gap-3 border-r border-[var(--ma-line)] bg-[var(--ma-bg)] pl-6 pr-3">
        <Switches mode={mode} onModeChange={onModeChange} />
      </div>
      {categories.map((category) => {
        const active = category.id === activeId;
        return (
          <button
            key={category.id}
            type="button"
            data-active={active}
            onClick={() => onJump(category.id)}
            className={`min-h-9 shrink-0 whitespace-nowrap border-b text-sm transition-colors ${
              active ? 'text-[var(--ma-fg)]' : 'border-transparent text-[var(--ma-muted)]'
            }`}
            style={{ ...SERIF, borderBottomColor: active ? category.color : 'transparent' }}
          >
            {category.nameZh}
          </button>
        );
      })}
    </nav>
  );
}
