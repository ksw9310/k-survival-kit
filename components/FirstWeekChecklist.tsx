'use client';

import { useSyncExternalStore } from 'react';
import Link from 'next/link';
import type { Lang } from '@/lib/i18n';
import { firstWeekAnchor } from '@/lib/first-week';
import { immigrationContactSource, immigrationEvening, immigrationHours } from '@/lib/immigration-contact';

type L = Lang;

type CheckItem = {
  id: string;
  emoji: string;
  title: Record<L, string>;
  note: Record<L, string>;
  urgent: boolean;
};

type UI = {
  badge: string;
  heading: string;
  subheading: string;
  completed: (done: number, total: number) => string;
  allDone: string;
  urgent: string;
  reset: string;
};

const UI_STRINGS: Record<L, UI> = {
  en: {
    badge: 'Interactive Checklist',
    heading: 'First Week in Korea',
    subheading: 'Tick each item off as you complete it. Start with the urgent ones first.',
    completed: (done, total) => `${done} / ${total} completed`,
    allDone: "🎉 You're all set! Welcome to Korea.",
    urgent: 'Urgent',
    reset: 'Reset all',
  },
  zh: {
    badge: '互动清单',
    heading: '在韩第一周',
    subheading: '完成每项后打勾。优先处理紧急事项。',
    completed: (done, total) => `${done} / ${total} 已完成`,
    allDone: '🎉 全部完成！欢迎来到韩国。',
    urgent: '紧急',
    reset: '重置全部',
  },
  ru: {
    badge: 'Интерактивный чеклист',
    heading: 'Первая неделя в Корее',
    subheading: 'Отмечайте пункты по мере выполнения. Начните с срочных.',
    completed: (done, total) => `${done} / ${total} выполнено`,
    allDone: '🎉 Всё готово! Добро пожаловать в Корею.',
    urgent: 'Срочно',
    reset: 'Сбросить всё',
  },
  ja: {
    badge: 'インタラクティブチェックリスト',
    heading: '韓国での最初の1週間',
    subheading: '完了したら各項目にチェックを入れてください。緊急のものから始めましょう。',
    completed: (done, total) => `${done} / ${total} 完了`,
    allDone: '🎉 準備完了！韓国へようこそ。',
    urgent: '緊急',
    reset: 'すべてリセット',
  },
  vi: {
    badge: 'Danh sách tương tác',
    heading: 'Tuần đầu tiên tại Hàn Quốc',
    subheading: 'Đánh dấu từng mục khi hoàn thành. Bắt đầu với những việc khẩn cấp trước.',
    completed: (done, total) => `${done} / ${total} đã hoàn thành`,
    allDone: '🎉 Xong hết rồi! Chào mừng đến Hàn Quốc.',
    urgent: 'Khẩn cấp',
    reset: 'Đặt lại tất cả',
  },
};

const checkItems: CheckItem[] = [
  {
    id: 'sim',
    emoji: '📱',
    urgent: true,
    title: {
      en: 'Get a SIM card or eSIM',
      zh: '购买SIM卡或eSIM',
      ru: 'Купить SIM-карту или eSIM',
      ja: 'SIMカード・eSIMを入手する',
      vi: 'Mua SIM hoặc eSIM',
    },
    note: {
      en: 'Available at the airport (Incheon Terminal 1 & 2). You need this for almost everything.',
      zh: '仁川机场1、2号航站楼均有售。几乎所有事情都需要它。',
      ru: 'Доступно в аэропорту Инчхон (терминалы 1 и 2). Нужна почти для всего.',
      ja: '仁川空港（第1・第2ターミナル）で購入可能。ほぼすべてに必要。',
      vi: 'Có sẵn tại sân bay (Nhà ga 1 & 2 Incheon). Bạn cần thứ này cho hầu hết mọi việc.',
    },
  },
  {
    id: 'tmoney',
    emoji: '🚇',
    urgent: true,
    title: {
      en: 'Buy a T-money card',
      zh: '购买T-money交通卡',
      ru: 'Купить карту T-money',
      ja: 'T-moneyカードを買う',
      vi: 'Mua thẻ T-money',
    },
    note: {
      en: 'Tap-to-pay transit card for subway and bus. Buy at any convenience store (CU, GS25, 7-Eleven).',
      zh: '地铁和公交刷卡支付。可在任意便利店购买（CU、GS25、7-Eleven）。',
      ru: 'Карта для оплаты метро и автобуса. Купить в любом удобном магазине (CU, GS25, 7-Eleven).',
      ja: '地下鉄・バスで使えるタッチ決済カード。コンビニ（CU・GS25・7-Eleven）で購入可。',
      vi: 'Thẻ thanh toán chạm cho tàu điện ngầm và xe buýt. Mua tại bất kỳ cửa hàng tiện lợi nào (CU, GS25, 7-Eleven).',
    },
  },
  {
    id: 'arc',
    emoji: '🪪',
    urgent: true,
    title: {
      en: 'Register for your ARC card',
      zh: '申请外国人登录证(ARC)',
      ru: 'Зарегистрировать карту ARC',
      ja: '外国人登録証（ARC）を申請する',
      vi: 'Đăng ký thẻ ARC',
    },
    note: {
      en: 'Must apply within 90 days of arrival at the Immigration Office. Book an appointment early.',
      zh: '须在抵达后90天内前往出入境管理局申请。请提前预约。',
      ru: 'Необходимо подать заявление в течение 90 дней после прибытия. Запишитесь заранее.',
      ja: '入国から90日以内に出入国在留管理局で申請が必要。早めに予約を。',
      vi: 'Phải nộp đơn trong vòng 90 ngày kể từ khi đến tại Văn phòng Xuất nhập cảnh. Đặt lịch hẹn sớm.',
    },
  },
  {
    id: 'bank',
    emoji: '🏦',
    urgent: false,
    title: {
      en: 'Open a Korean bank account',
      zh: '开设韩国银行账户',
      ru: 'Открыть корейский банковский счёт',
      ja: '韓国の銀行口座を開設する',
      vi: 'Mở tài khoản ngân hàng Hàn Quốc',
    },
    note: {
      en: 'Bring your passport + ARC card. Kakao Bank or IBK are easiest for foreigners.',
      zh: '携带护照和ARC卡前往。Kakao Bank或IBK银行对外国人最为友好。',
      ru: 'Возьмите паспорт и карту ARC. Kakao Bank или IBK — проще всего для иностранцев.',
      ja: 'パスポートとARCカードを持参。Kakao BankまたはIBKが外国人に最も使いやすい。',
      vi: 'Mang hộ chiếu + thẻ ARC. Kakao Bank hoặc IBK dễ mở nhất cho người nước ngoài.',
    },
  },
  {
    id: 'insurance',
    emoji: '🏥',
    urgent: false,
    title: {
      en: 'Enroll in National Health Insurance (NHIS)',
      zh: '加入国民健康保险(NHIS)',
      ru: 'Оформить государственную медицинскую страховку (NHIS)',
      ja: '国民健康保険（NHIS）に加入する',
      vi: 'Đăng ký Bảo hiểm Y tế Quốc gia (NHIS)',
    },
    note: {
      en: 'Automatic after 6 months, or apply early at your local district office (구청).',
      zh: '6个月后自动加入，或提前前往区政府（구청）申请。',
      ru: 'Автоматически через 6 месяцев, или подайте заявление раньше в местном районном офисе (구청).',
      ja: '6ヶ月後に自動加入、または区役所（구청）で早めに申請可。',
      vi: 'Tự động sau 6 tháng, hoặc nộp đơn sớm tại văn phòng quận địa phương (구청).',
    },
  },
  {
    id: 'school',
    emoji: '🎓',
    urgent: false,
    title: {
      en: 'Complete university registration',
      zh: '完成大学注册',
      ru: 'Завершить регистрацию в университете',
      ja: '大学の登録を完了する',
      vi: 'Hoàn tất đăng ký trường đại học',
    },
    note: {
      en: 'Confirm enrollment, get your student ID, and pick up your Certificate of Enrollment.',
      zh: '确认入学、领取学生证及在读证明。',
      ru: 'Подтвердить зачисление, получить студенческий билет и справку о зачислении.',
      ja: '在籍確認・学生証の受け取り・在学証明書の取得。',
      vi: 'Xác nhận đăng ký, lấy thẻ sinh viên và Giấy xác nhận đăng ký.',
    },
  },
  {
    id: 'delivery',
    emoji: '🛵',
    urgent: false,
    title: {
      en: 'Set up a delivery app',
      zh: '安装外卖App',
      ru: 'Установить приложение доставки еды',
      ja: 'デリバリーアプリを設定する',
      vi: 'Cài ứng dụng giao đồ ăn',
    },
    note: {
      en: 'Baemin or Coupang Eats. Requires a Korean phone number and bank account.',
      zh: 'Baemin或Coupang Eats。需要韩国手机号和银行账户。',
      ru: 'Baemin или Coupang Eats. Нужен корейский номер телефона и банковский счёт.',
      ja: 'BaeminまたはCoupang Eats。韓国の電話番号と銀行口座が必要。',
      vi: 'Baemin hoặc Coupang Eats. Cần số điện thoại và tài khoản ngân hàng Hàn Quốc.',
    },
  },
  {
    id: 'emergency',
    emoji: '🚨',
    urgent: false,
    title: {
      en: 'Save emergency numbers',
      zh: '保存紧急联系电话',
      ru: 'Сохранить экстренные номера',
      ja: '緊急電話番号を保存する',
      vi: 'Lưu số điện thoại khẩn cấp',
    },
    note: {
      en: `119 (ambulance/fire), 112 (police). 1345 (immigration): ${immigrationHours.en}. ${immigrationEvening.en}`,
      zh: `119（急救/消防）、112（警察）。1345（出入境咨询）：${immigrationHours.zh}。${immigrationEvening.zh}`,
      ru: `119 (скорая/пожарные), 112 (полиция). 1345 (миграция): ${immigrationHours.ru}. ${immigrationEvening.ru}`,
      ja: `119（救急・消防）、112（警察）。1345（出入国案内）：${immigrationHours.ja}。${immigrationEvening.ja}`,
      vi: `119 (cấp cứu/cứu hỏa), 112 (cảnh sát). 1345 (xuất nhập cảnh): ${immigrationHours.vi}. ${immigrationEvening.vi}`,
    },
  },
];

const STORAGE_KEY = 'ksk:first-week:v1';
const CHANGE_EVENT = 'ksk:first-week:change';
const EMPTY = '[]';
const itemIds = new Set(checkItems.map(({ id }) => id));
let fallbackSnapshot: string | null = null;

function getSnapshot() {
  if (fallbackSnapshot !== null) return fallbackSnapshot;
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY;
  } catch {
    return EMPTY;
  }
}

function subscribe(notify: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY || event.key === null) notify();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(CHANGE_EVENT, notify);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(CHANGE_EVENT, notify);
  };
}

function parseProgress(snapshot: string): Set<string> {
  try {
    const value: unknown = JSON.parse(snapshot);
    if (Array.isArray(value)) {
      return new Set(value.filter((id): id is string => typeof id === 'string' && itemIds.has(id)));
    }
  } catch {
    // A malformed or outdated value should not prevent users from checking items.
  }
  return new Set();
}

function saveProgress(next: Set<string>) {
  const serialized = JSON.stringify([...next]);
  try {
    window.localStorage.setItem(STORAGE_KEY, serialized);
    fallbackSnapshot = null;
  } catch {
    // Still allow progress in this tab if the browser does not permit storage.
    fallbackSnapshot = serialized;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const guidePaths: Partial<Record<string, string>> = {
  sim: 'how-to-get-sim-card-in-korea',
  tmoney: 'transport',
  arc: 'arc-card-korea-guide',
  bank: 'best-bank-account-for-foreigners-korea',
  insurance: 'health',
  delivery: 'korea-delivery-apps-guide',
  emergency: 'emergency-contacts',
};

const guideLabels: Record<L, string> = {
  en: 'Read guide', zh: '查看指南', ru: 'Открыть инструкцию', ja: 'ガイドを読む', vi: 'Xem hướng dẫn',
};

const sourceLabels: Record<L, string> = {
  en: 'Official 1345 hours', zh: '1345 官方服务时间', ru: 'Официальный график 1345', ja: '1345の公式受付時間', vi: 'Giờ làm việc chính thức của 1345',
};

const phraseLabels: Record<L, string> = {
  en: 'Show this in Korean', zh: '出示这句韩语', ru: 'Показать фразу на корейском', ja: '韓国語で見せる', vi: 'Hiển thị câu tiếng Hàn',
};

const phrases: Partial<Record<string, string>> = {
  sim: '선불 유심을 사고 싶어요.',
  tmoney: '티머니 카드 한 장 주세요.',
  bank: '은행 계좌를 만들려면 어떤 서류가 필요해요?',
};

export default function FirstWeekChecklist({ lang = 'en' }: { lang?: L }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => EMPTY);
  const checked = parseProgress(snapshot);
  const ui = UI_STRINGS[lang];

  const toggle = (id: string) => {
    const next = parseProgress(getSnapshot());
    if (next.has(id)) next.delete(id);
    else next.add(id);
    saveProgress(next);
  };

  const reset = () => saveProgress(new Set());

  const done = checked.size;
  const total = checkItems.length;
  const pct = Math.round((done / total) * 100);

  return (
    <section id={firstWeekAnchor} aria-labelledby="first-week-heading" className="scroll-mt-20 bg-slate-50 px-6 py-10 sm:py-14">
      <div className="mx-auto max-w-3xl">
        {/* Header */}
        <div className="mb-8">
          <span className="inline-flex items-center rounded-full bg-rose-100 px-3 py-1 text-sm font-semibold text-rose-600">
            {ui.badge}
          </span>
          <h2 id="first-week-heading" className="mt-3 text-2xl font-bold text-slate-900 sm:text-3xl">
            {ui.heading}
          </h2>
          <p className="mt-2 text-slate-500">{ui.subheading}</p>
        </div>

        {/* Progress bar */}
        <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-3 flex items-center justify-between">
            <span aria-live="polite" className="text-sm font-semibold text-slate-700">
              {ui.completed(done, total)}
            </span>
            <span className="text-sm font-bold text-rose-500">{pct}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-rose-500 to-pink-400 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          {done === total && (
            <p className="mt-3 text-center text-sm font-semibold text-emerald-600">
              {ui.allDone}
            </p>
          )}
        </div>

        {/* Checklist items */}
        <div className="space-y-3">
          {checkItems.map((item) => {
            const isChecked = checked.has(item.id);
            const guide = guidePaths[item.id];
            const phrase = phrases[item.id];
            return (
              <div key={item.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <button
                  type="button"
                  aria-pressed={isChecked}
                  onClick={() => toggle(item.id)}
                  className={`group w-full p-5 text-left transition-colors focus-visible:outline focus-visible:-outline-offset-2 focus-visible:outline-rose-600 ${
                    isChecked ? 'bg-emerald-50' : 'bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                        isChecked
                          ? 'border-emerald-500 bg-emerald-500 text-white'
                          : 'border-slate-300 group-hover:border-rose-400'
                      }`}
                    >
                      {isChecked && (
                        <svg className="h-3.5 w-3.5" viewBox="0 0 14 14" fill="none">
                          <path
                            d="M2 7l4 4 6-6"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xl">{item.emoji}</span>
                        <span
                          className={`font-bold ${
                            isChecked ? 'text-emerald-700 line-through' : 'text-slate-900'
                          }`}
                        >
                          {item.title[lang]}
                        </span>
                        {item.urgent && !isChecked && (
                          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-xs font-semibold text-rose-600">
                            {ui.urgent}
                          </span>
                        )}
                      </div>
                      <p
                        className={`mt-1 text-sm leading-6 ${
                          isChecked ? 'text-emerald-600' : 'text-slate-500'
                        }`}
                      >
                        {item.note[lang]}
                      </p>
                    </div>
                  </div>
                </button>
                {(guide || phrase) && (
                  <div className="space-y-2 px-5 pb-4 text-sm">
                    <div className="flex flex-wrap gap-x-5 gap-y-2">
                      {guide && (
                        <Link className="font-semibold text-rose-700 underline underline-offset-4" href={`/${lang}/${guide}`}>
                          {guideLabels[lang]} <span className="sr-only">: {item.title[lang]}</span>
                        </Link>
                      )}
                      {item.id === 'emergency' && (
                        <a className="text-slate-600 underline underline-offset-4" href={immigrationContactSource}>
                          {sourceLabels[lang]}
                        </a>
                      )}
                    </div>
                    {phrase && (
                      <details className="rounded-lg bg-slate-50 p-3">
                        <summary className="cursor-pointer font-medium text-slate-700">{phraseLabels[lang]}</summary>
                        <p lang="ko" className="mt-2 text-2xl font-bold leading-relaxed text-slate-900">{phrase}</p>
                      </details>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Reset */}
        {done > 0 && (
          <div className="mt-6 text-center">
            <button
              onClick={reset}
              className="text-sm text-slate-400 underline underline-offset-2 hover:text-slate-600"
            >
              {ui.reset}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
