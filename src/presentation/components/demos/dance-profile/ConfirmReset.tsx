'use client';

import { useTranslations } from 'next-intl';
import { PRIMARY_BUTTON, SECONDARY_BUTTON } from './ui';

type Props = { message: string; onConfirm: () => void; onCancel: () => void };

export default function ConfirmReset({ message, onConfirm, onCancel }: Props) {
  const t = useTranslations('danceProfile');

  return (
    <div role="alertdialog" aria-label={message} className="rounded-2xl border border-accent/40 bg-accent/5 p-5">
      <p className="text-sm font-medium text-foreground">{message}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" autoFocus onClick={onCancel} className={PRIMARY_BUTTON}>
          {t('confirmNo')}
        </button>
        <button type="button" onClick={onConfirm} className={SECONDARY_BUTTON}>
          {t('confirmYes')}
        </button>
      </div>
    </div>
  );
}
