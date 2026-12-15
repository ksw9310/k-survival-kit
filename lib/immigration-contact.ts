import type { Lang } from './i18n';

export const immigrationContactSource =
  'https://www.immigration.go.kr/immigration_eng/1862/subview.do';

export const immigrationHours = {
  en: 'Weekdays 09:00–22:00 (except public holidays)',
  zh: '工作日09:00–22:00（法定节假日除外）',
  ru: 'Будни 09:00–22:00 (кроме государственных праздников)',
  ja: '平日09:00〜22:00（祝日を除く）',
  vi: 'Ngày làm việc 09:00–22:00 (trừ ngày lễ)',
} satisfies Record<Lang, string>;

export const immigrationEvening = {
  en: 'After 18:00, Korean, English and Chinese only.',
  zh: '18:00后仅提供韩语、英语和中文服务。',
  ru: 'После 18:00 — только корейский, английский и китайский.',
  ja: '18:00以降は韓国語・英語・中国語のみ。',
  vi: 'Sau 18:00 chỉ hỗ trợ tiếng Hàn, tiếng Anh và tiếng Trung.',
} satisfies Record<Lang, string>;
