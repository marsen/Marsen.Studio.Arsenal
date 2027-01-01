import type { ContentLocale } from '../types';
import { en } from './en';
import type { DanceProfileContent } from './types';
import { zh } from './zh';

export const CONTENT: Record<ContentLocale, DanceProfileContent> = { en, zh };
