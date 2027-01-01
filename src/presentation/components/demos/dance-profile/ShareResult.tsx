'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from './ui';

type Props = { title: string; text: string };

export default function ShareResult({ title, text }: Props) {
  const t = useTranslations('danceProfile');
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  // 結果頁只在瀏覽器端出現（SSR 一律是介紹頁），可以直接偵測
  const canShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      // 非 HTTPS 或權限被拒時沒有剪貼簿可用，改顯示文字讓使用者自己複製
      setStatus('failed');
    }
  };

  const share = async () => {
    try {
      await navigator.share({ title, text });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      await copy();
    }
  };

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <button type="button" onClick={copy} className={PRIMARY_BUTTON}>
          {t(status === 'copied' ? 'copied' : 'copy')}
        </button>
        {canShare && (
          <button type="button" onClick={share} className={SECONDARY_BUTTON}>
            {t('share')}
          </button>
        )}
      </div>
      <p role="status" className="mt-3 text-sm text-muted-foreground">
        {status === 'failed' ? t('copyFailed') : <span className="sr-only">{status === 'copied' ? t('copied') : ''}</span>}
      </p>
      {status === 'failed' && (
        <textarea
          readOnly
          value={text}
          rows={10}
          aria-label={title}
          onFocus={(event) => event.currentTarget.select()}
          className="mt-2 w-full rounded-2xl border border-border bg-background p-4 text-sm leading-relaxed"
        />
      )}
    </div>
  );
}
