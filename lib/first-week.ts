import type { Lang } from './i18n';

export const firstWeekAnchor = 'first-week-checklist';

export const firstWeekLabels = {
  en: 'First 7 Days Checklist',
  zh: '抵韩后首周清单',
  ru: 'Чеклист на первые 7 дней',
  ja: '最初の7日間チェックリスト',
  vi: 'Checklist 7 ngày đầu',
} satisfies Record<Lang, string>;

export function firstWeekHref(lang: Lang) {
  return `/${lang}/getting-started#${firstWeekAnchor}`;
}
