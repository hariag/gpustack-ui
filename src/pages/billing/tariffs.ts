import type {
  BillingKind,
  BillingPlan,
  BillingValue,
  ContractItem,
  PeakWindow,
  PricingRateItem,
  TrialEvent,
  TrialRequest
} from '@/services/enterprise/apis';
import type { TenantScope } from '@/tenant/scope-store';
import dayjs, { type Dayjs } from 'dayjs';
import { displayAmount } from './billing-utils';

export const MACHINE = 'machine_uptime';
export const CARD = 'gpu_instance_sku';
export const REQUEST = 'model_request';
export const IMAGE = 'media_image';
export const STORAGE = 'storage_sku';
export const TOKENS = [
  'token_prompt',
  'token_cached_prompt',
  'token_completion'
];
export const METER_TYPES = [
  MACHINE,
  CARD,
  REQUEST,
  IMAGE,
  ...TOKENS,
  'media_video_second',
  'media_audio_second',
  'media_tts_char',
  STORAGE
];
export const SCENARIOS = [
  'machine',
  'cards',
  'requests',
  'images',
  'tokens',
  'peak',
  'plan'
] as const;
export type Scenario = (typeof SCENARIOS)[number];
export type Translate = (
  cn: string,
  en: string,
  ja: string,
  ko: string
) => string;
export const lang =
  (locale: string): Translate =>
  (cn, en, ja, ko) => {
    switch (locale.split(/[-_]/)[0]) {
      case 'ja':
        return ja;
      case 'ko':
        return ko;
      case 'en':
        return en;
      default:
        return cn;
    }
  };

export const rightsFor = (admin: boolean, scope: TenantScope) => ({
  write: admin && scope.kind !== 'personal',
  manage:
    scope.kind !== 'personal' &&
    (admin || (scope.kind === 'organization' && scope.role === 'owner')),
  org: scope.kind === 'organization' ? scope.id : undefined
});

// DatePicker edits wall-clock values. Use a fixed +08:00 offset even on overseas workstations.
export const beijing = (value?: string | number | Date): Dayjs => {
  const date = dayjs(value);
  const offset = 8 * 60 - date.utcOffset();
  return date.add(offset, 'minute');
};
export const atBeijing = (d: Dayjs) =>
  d.format('YYYY-MM-DDTHH:mm:ss') + '+08:00';
export const periodNow = () => beijing().format('YYYY-MM');
export function quantity(value: BillingValue) {
  return displayAmount(value)
    .replace(/\.00$/, '')
    .replace(/(\.\d*[1-9])0+$/, '$1');
}
export function kindOf(meter: string): BillingKind {
  if (meter === MACHINE || meter === CARD) return 'compute';
  return meter === STORAGE ? 'storage' : 'model';
}
export function scales(meter: string, l: Translate): [number, string][] {
  if (meter === CARD || meter === MACHINE) {
    const card = meter === CARD;
    return [
      [
        3600,
        card
          ? l('卡时', 'card hour', 'GPU 時間', 'GPU 시간')
          : l('台时', 'machine hour', '台・時間', '대·시간')
      ],
      [
        86400,
        card
          ? l('卡天', 'card day', 'GPU 日', 'GPU·일')
          : l('台天', 'machine day', '台・日', '대·일')
      ],
      [
        1,
        card
          ? l('卡秒', 'card second', 'GPU 秒', 'GPU·초')
          : l('台秒', 'machine second', '台・秒', '대·초')
      ]
    ];
  }
  if (TOKENS.includes(meter))
    return [
      [1000000, l('百万 Token', '1M tokens', '100 万トークン', '100만 토큰')],
      [1000, l('千 Token', '1K tokens', '1,000 トークン', '1,000토큰')],
      [1, 'Token']
    ];
  if (meter === STORAGE)
    return [
      [1024 * 3600, l('GiB·时', 'GiB-hour', 'GiB·時間', 'GiB·시간')],
      [1024 * 86400, l('GiB·天', 'GiB-day', 'GiB·日', 'GiB·일')],
      [1, l('MiB·秒', 'MiB-second', 'MiB·秒', 'MiB·초')]
    ];
  if (meter === REQUEST)
    return [
      [1, l('次', 'request', '回', '건')],
      [1000, l('千次', '1K requests', '1,000 回', '1,000건')]
    ];
  if (meter === IMAGE)
    return [
      [1, l('张', 'image', '枚', '장')],
      [100, l('百张', '100 images', '100 枚', '100장')]
    ];
  if (meter === 'media_tts_char')
    return [
      [1, l('字符', 'character', '文字', '자')],
      [1000, l('千字符', '1K characters', '1,000 文字', '1,000자')],
      [10000, l('万字符', '10K characters', '1 万文字', '1만 자')]
    ];
  if (meter === 'monthly_fee') return [[1, l('月', 'month', '月', '월')]];
  return [
    [1, l('秒', 'second', '秒', '초')],
    [60, l('分钟', 'minute', '分', '분')],
    [3600, l('小时', 'hour', '時間', '시간')]
  ];
}
export const baseScale = (m: string) => scales(m, lang('en'))[0][0];
export function unit(meter: string, scale: BillingValue, l: Translate) {
  const choices = scales(meter, l);
  return (
    choices.find(([s]) => s === Number(scale))?.[1] ??
    quantity(scale) + ' ' + choices.find(([s]) => s === 1)?.[1]
  );
}
export function makeTerm(
  meter: string,
  price?: BillingValue,
  target = '*'
): ContractItem {
  return {
    meter_type: meter,
    unit_scale: baseScale(meter),
    unit_price: price ?? '',
    target_key: target,
    included_units: 0,
    peak: null
  };
}
// Show a raw count below scaled allowances. Keep exact decimal digits in
// the same formatter used for invoices, even for very large token quotas.
export function includedQuantity(item: ContractItem, l: Translate): string {
  const scale = Number(item.unit_scale);
  const power = Math.log10(scale);
  const units = String(item.included_units ?? '');
  if (
    kindOf(item.meter_type) !== 'model' ||
    !Number.isInteger(power) ||
    power < 1 ||
    power > 12 ||
    !/^\d+(?:\.\d+)?$/.test(units)
  )
    return '';
  return quantity(units + 'e' + power) + ' ' + unit(item.meter_type, 1, l);
}

export function getPeak(unit_price: BillingValue = ''): PeakWindow {
  return { start_hour: 9, end_hour: 18, weekdays: [1, 2, 3, 4, 5], unit_price };
}
export const timeString = (h: number) => String(h).padStart(2, '0') + ':00';
export const weekNames = (l: Translate) =>
  l(
    '周一 周二 周三 周四 周五 周六 周日',
    'Mon Tue Wed Thu Fri Sat Sun',
    '月 火 水 木 金 土 日',
    '월 화 수 목 금 토 일'
  ).split(' ');
export function windowText(p: PeakWindow, l: Translate) {
  const week = weekNames(l);
  const days = [...p.weekdays].sort().join('');
  const label =
    days === '1234567'
      ? l('每天', 'Daily', '毎日', '매일')
      : days === '12345'
        ? l('周一至周五', 'Mon–Fri', '月～金', '월~금')
        : [...days].map((n) => week[Number(n) - 1]).join(' ');
  return (
    label +
    ' ' +
    timeString(p.start_hour) +
    ' – ' +
    (p.start_hour > p.end_hour
      ? l('次日 ', 'next day ', '翌日 ', '다음 날 ')
      : '') +
    timeString(p.end_hour)
  );
}
export function cleanTerm(item: ContractItem, plan = false): ContractItem {
  const p = item.peak;
  return {
    meter_type: item.meter_type,
    target_key: item.target_key.trim(),
    unit_price: item.unit_price,
    unit_scale: item.unit_scale,
    ...(plan ? { included_units: item.included_units ?? 0 } : {}),
    peak: p
      ? {
          start_hour: p.start_hour,
          end_hour: p.end_hour,
          weekdays: p.weekdays,
          unit_price: p.unit_price
        }
      : null
  };
}
export function priceError(items: ContractItem[], plan: boolean, l: Translate) {
  const modes = new Map<string, string>();
  const seen = new Set<string>();
  if (!items.length)
    return l(
      '请至少添加一个计费项',
      'Add a price',
      '課金項目を 1 つ以上追加してください',
      '과금 항목을 하나 이상 추가하세요.'
    );
  for (const item of items) {
    const { meter_type: meter, peak } = item;
    const kind = kindOf(meter);
    const key = JSON.stringify([kind, item.target_key.trim()]);
    const mode =
      kind === 'model' ? (meter === REQUEST ? 'calls' : 'volume') : meter;
    if (seen.has(key + meter))
      return l(
        '同一对象的计费项不能重复',
        'Duplicate meter for the same target',
        '同じ対象で課金項目を重複して指定できません',
        '같은 대상에 동일한 과금 항목을 중복으로 지정할 수 없습니다.'
      );
    if (modes.has(key) && modes.get(key) !== mode)
      return l(
        '同一对象的按次和按量互斥，整机和卡时互斥。',
        'Select one mode per target. Requests or volume, machine or card hours.',
        '同じ対象にリクエスト単位と使用量単位の課金は併用できません。マシン単位と GPU 時間単位の課金も併用できません。',
        '같은 대상에 요청 건수와 사용량 기반 과금을 함께 적용할 수 없습니다. 머신 단위와 GPU 시간 단위도 함께 적용할 수 없습니다.'
      );
    if (peak && peak.start_hour === peak.end_hour)
      return l(
        '忙时起止时间不能相同',
        'Start and end hours must differ',
        'ピーク時間帯の開始時刻と終了時刻は異なる値にしてください',
        '피크 시간대의 시작과 종료 시간은 달라야 합니다.'
      );
    modes.set(key, mode);
    seen.add(key + meter);
  }
  if (plan && !items.some((it) => Number(it.included_units) > 0))
    return l(
      '请为套餐设置至少一项月度额度',
      'Set at least one monthly allowance',
      'プランに月間の利用枠を 1 つ以上設定してください',
      '요금제의 월 기본 제공량을 하나 이상 설정하세요.'
    );
  return '';
}
export const defaultAt = '2027-01-04T17:30:00+08:00';
export function makeEvent(
  item: ContractItem,
  items: ContractItem[],
  at = defaultAt
): TrialEvent {
  const { meter_type: meter, target_key } = item;
  const kind = kindOf(meter);
  const result: TrialEvent = { kind, target_key, at };
  if (kind === 'compute') return { ...result, cards: 4, seconds: 5400 };
  if (kind === 'storage') return { ...result, mib: 10240, seconds: 3600 };
  result.successful = true;
  const matching = items.filter(
    (it) =>
      (it.target_key === target_key || it.target_key === '*') &&
      kindOf(it.meter_type) === 'model'
  );
  const fields = matching.map((it) => it.meter_type);
  if (fields.includes(REQUEST)) result.requests = 1;
  if (fields.includes(IMAGE)) result.images = 3;
  if (fields.some((m) => TOKENS.includes(m)))
    Object.assign(result, {
      input_tokens: 1000,
      cached_tokens: 400,
      output_tokens: 500
    });
  if (fields.includes('media_video_second')) result.video_seconds = 8;
  if (fields.includes('media_audio_second')) result.audio_seconds = 60;
  if (fields.includes('media_tts_char')) result.tts_characters = 500;
  return result;
}
export function demoScenario(key: Scenario): TrialRequest {
  // Public CNY examples checked 2027-01-01. TrialTab links to the price cards.
  // Simulate the two afternoon requests only, not a provider's holiday calendar.
  const flash = (withPeak: boolean) =>
    TOKENS.map((meter, i) => ({
      ...makeTerm(meter, ['1', '0.02', '4'][i]),
      peak: withPeak
        ? { ...getPeak(['2', '0.04', '8'][i]), start_hour: 14 }
        : null
    }));
  const search = { ...makeTerm(REQUEST, 5), unit_scale: 1000 };
  const definitions: Record<Scenario, ContractItem[]> = {
    // 32 vCPU at 0.06 + 128 GiB at 0.03 + four A10 at 6.90 per hour.
    machine: [makeTerm(MACHINE, '33.36')],
    cards: [makeTerm(CARD, '6.90')],
    requests: [search],
    images: [makeTerm(IMAGE, '0.10')],
    tokens: flash(false),
    peak: flash(true),
    // Contract allowances use the selected price unit, not raw request counts.
    plan: [{ ...search, included_units: 10 }]
  };
  const items = definitions[key];
  const event = makeEvent(items[0], items);
  const events: TrialEvent[] = [event];
  if (key === 'requests' || key === 'images') {
    event.images = 3;
    event.requests = 1;
    events.push({
      ...event,
      at: '2027-01-04T17:35:00+08:00',
      successful: false
    });
  }
  if (key === 'tokens' || key === 'peak') {
    // A long document with a shared prefix. Input includes cached tokens.
    Object.assign(event, {
      input_tokens: 100000,
      cached_tokens: 80000,
      output_tokens: 4000
    });
    const evening = '2027-01-04T18:30:00+08:00';
    if (key === 'peak') events.push({ ...event, at: evening });
    else event.at = evening;
  }
  if (key === 'plan') event.requests = 14000;
  return {
    items,
    events,
    currency: 'CNY',
    monthly_fee: key === 'plan' ? 39 : null
  };
}
export function fromOffer(offer: PricingRateItem | BillingPlan): TrialRequest {
  const plan = 'items' in offer;
  const items = plan
    ? offer.items.map((it) => cleanTerm(it, true))
    : [cleanTerm(offer)];
  const unique = new Map<string, ContractItem>();
  for (const term of items) {
    unique.set(
      JSON.stringify([kindOf(term.meter_type), term.target_key]),
      term
    );
  }
  return {
    items,
    currency: offer.currency,
    monthly_fee: plan ? offer.monthly_fee : null,
    events: [...unique.values()].map((it) =>
      makeEvent(it, items, atBeijing(beijing()))
    )
  };
}
