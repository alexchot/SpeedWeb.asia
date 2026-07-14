// All demos now link to real client websites (external URLs).
// This file is retained for type compatibility but no in-app demo configs remain.
// If you want to add a custom in-app demo in the future, add its config here.

import type { Lang } from '../i18n/content';

export interface DemoConfig {
  slug: string;
  brandEn: string;
  brandZh: string;
  heroImage: string;
  aboutImage: string;
  accent: 'brand' | 'teal' | 'gold';
  services: { en: string; zh: string }[];
  stats: { value: string; labelEn: string; labelZh: string }[];
  testimonial: { quoteEn: string; quoteZh: string; authorEn: string; authorZh: string };
}

export const DEMO_CONFIGS: Record<string, DemoConfig> = {};

export function getDemoConfig(slug: string): DemoConfig | undefined {
  return DEMO_CONFIGS[slug];
}

export function demoTitle(config: DemoConfig, lang: Lang) {
  return lang === 'zh' ? config.brandZh : config.brandEn;
}
