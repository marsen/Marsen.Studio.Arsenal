'use client';

import { useTranslations } from 'next-intl';
import type { ArchetypeText } from './content/types';

const SECTIONS = ['traits', 'strengths', 'blindSpots', 'practice'] as const;

export default function ArchetypeDetails({ text }: { text: ArchetypeText }) {
  const t = useTranslations('danceProfile');

  return (
    <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
      {SECTIONS.map((section) => (
        <section key={section}>
          <h4 className="font-display text-xl font-bold tracking-tight">{t(section)}</h4>
          <ul className="mt-3 space-y-3 text-[15px] leading-relaxed text-foreground/80">
            {text[section].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
