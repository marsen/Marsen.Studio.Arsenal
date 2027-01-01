import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { buildPageMetadata } from '@/lib/metadata';
import DanceProfile from '@/presentation/components/demos/dance-profile';

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'danceProfile.meta' });

  return buildPageMetadata({
    locale,
    path: '/demos/dance-profile',
    title: t('title'),
    description: t('description'),
  });
}

export default function DanceProfilePage() {
  return <DanceProfile />;
}
