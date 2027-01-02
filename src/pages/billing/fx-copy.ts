const terms = {
  rates: ['汇率', 'Exchange rates', '為替レート', '환율'],
  title: [
    '显示币种与汇率',
    'Display currency and exchange rates',
    '表示通貨と為替レート',
    '표시 통화 및 환율'
  ],
  active: ['当前版本', 'Current version', '適用中のバージョン', '현재 버전'],
  effective: ['生效时间', 'Effective from', '適用開始日時', '적용 시작 시각'],
  locked: [
    '按每笔费用结算时的汇率汇总，已结算金额不受调汇影响。',
    'Totals use each charge’s settlement rate. New rates never reprice settled charges.',
    '各明細の決済時のレートで集計します。レートを変更しても決済済みの金額は変わりません。',
    '각 항목의 정산 시점 환율로 합산합니다. 환율을 변경해도 이미 정산된 금액은 바뀌지 않습니다.'
  ],
  missing: [
    '部分历史费用没有结算汇率，按原币列示。',
    'Historical charges without a settlement rate stay in the original currency.',
    '決済時のレートがない過去の明細は元の通貨で表示します。',
    '정산 환율이 없는 과거 내역은 원래 통화로 표시합니다.'
  ],
  partial: [
    '请按原币种查看',
    'View by original currency',
    '元の通貨別に表示',
    '원래 통화별로 보기'
  ],
  settlement: ['结算币种', 'Settlement currency', '決済通貨', '정산 통화'],
  source: ['原币金额', 'Original amount', '元の通貨での金額', '원래 통화 금액'],
  posted: ['结算汇率', 'Settlement rate', '決済時のレート', '정산 환율'],
  preview: ['参考汇率', 'Indicative rate', '参考レート', '참고 환율'],
  current: ['当前汇率', 'Current rates', '現在のレート', '현재 환율'],
  reference: [
    '界面语言决定显示币种。费率、套餐和试算按当前汇率换算，实际结算与预算占用沿用合同币种。',
    'The interface language selects the display currency. Prices, plans and previews use current rates. Settlement and budget usage stay in the contract currency.',
    '表示通貨は画面の言語に連動します。単価、プラン料金、試算には現在のレートを使い、決済と予算の消化額は契約通貨で管理します。',
    '화면 언어에 따라 표시 통화가 달라집니다. 단가, 요금제 및 예상 비용에는 현재 환율을 적용하며, 실제 정산과 예산 사용액은 계약 통화로 관리합니다.'
  ],
  unavailable: [
    '无法获取汇率，暂按原币显示',
    'Rates are unavailable. Showing original currencies.',
    'レートを取得できないため、元の通貨で表示しています。',
    '환율을 불러올 수 없어 원래 통화로 표시합니다.'
  ],
  heading: [
    '每 1 单位外币折合人民币（元）',
    'CNY per unit of foreign currency',
    '外貨 1 単位あたりの人民元（CNY）',
    '외화 1단위당 위안화(CNY) 금액'
  ],
  note: [
    '调整原因或来源',
    'Reason or source',
    '変更理由または出典',
    '변경 사유 또는 출처'
  ],
  required: [
    '请填写调整原因或来源',
    'Enter a reason or source',
    '変更理由または出典を入力してください',
    '변경 사유 또는 출처를 입력하세요'
  ],
  invalid: [
    '填写 0.000001 至 1000000 之间的数值，最多 12 位小数。',
    'Enter a rate from 0.000001 to 1000000 with up to 12 decimal places.',
    '0.000001～1000000 の値を小数点以下 12 桁以内で入力してください。',
    '0.000001~1000000 사이의 값을 소수점 이하 12자리까지 입력하세요.'
  ],
  unchanged: [
    '请至少调整一项汇率',
    'Change at least one rate',
    '少なくとも 1 つのレートを変更してください',
    '환율을 하나 이상 변경하세요'
  ],
  conflict: [
    '已有新版本。请重新加载最新汇率再核对，当前输入暂时保留。',
    'A newer version is available. Reload and review the latest rates. Your edits are still here.',
    '新しいバージョンが公開されました。入力内容は保持されています。最新のレートを読み込んで再確認してください。',
    '새 버전이 게시되었습니다. 입력값은 유지됩니다. 최신 환율을 다시 불러와 확인하세요.'
  ],
  publish: [
    '发布新汇率',
    'Publish rates',
    '新しいレートを公開',
    '새 환율 게시'
  ],
  confirm: [
    '发布后立即对全平台生效。仅影响此后结算的新费用，不重算旧账。',
    'The new rates apply across the platform immediately, only to charges settled after publication.',
    '公開後、すべての組織で直ちに有効になります。適用対象は公開後に決済する明細のみです。',
    '게시 즉시 플랫폼 전체에 적용됩니다. 게시 이후 정산하는 비용에만 적용되며 이전 내역은 변경되지 않습니다.'
  ],
  success: [
    '新汇率已生效',
    'The new rates are in effect',
    '新しいレートを適用しました',
    '새 환율이 적용되었습니다'
  ],
  history: ['版本记录', 'Version history', '変更履歴', '버전 기록'],
  publisher: ['发布人', 'Published by', '公開者', '게시자'],
  bootstrap: ['初始参考值', 'Initial reference', '初期参考値', '초기 참고값'],
  system: ['系统', 'System', 'システム', '시스템'],
  back: ['返回修改', 'Back to edit', '編集に戻る', '수정으로 돌아가기'],
  check: ['核对变更', 'Review changes', '変更内容を確認', '변경 사항 검토'],
  retry: ['重新加载', 'Reload', '再読み込み', '다시 불러오기'],
  close: ['关闭', 'Close', '閉じる', '닫기'],
  unable: [
    '未能保存更改，请重试。',
    'Unable to save changes. Try again.',
    '変更を保存できませんでした。もう一度お試しください。',
    '변경 사항을 저장할 수 없습니다. 다시 시도하세요.'
  ],
  failed: [
    '未能加载汇率记录',
    'Unable to load exchange rates',
    'レート履歴を取得できませんでした',
    '환율 기록을 불러올 수 없습니다'
  ],
  precision: [
    '换算后超出试算精度，已保留原币种。',
    'This conversion exceeds preview precision. Original currency retained.',
    '試算の精度を超えるため、元の通貨を維持します。',
    '환산값이 계산 정밀도 범위를 벗어나 원래 통화를 유지합니다.'
  ],
  incompleteMeters: [
    '部分历史费用缺少汇率，请选择一种原币查看费用分布。',
    'Some historical charges have no exchange rate. Select one original currency to see the breakdown.',
    '過去の料金の一部に為替レートがありません。内訳を表示するには、元の通貨を 1 つ選択してください。',
    '일부 과거 요금에 적용된 환율이 없습니다. 요금 내역을 보려면 원래 통화를 하나 선택하세요.'
  ],
  spend: ['已结算', 'Settled', '決済済み', '정산 완료'],
  limit: ['预算参考值', 'Indicative budget', '予算の参考額', '예산 환산액'],
  budget: [
    '用量占比按原币计算',
    'Budget use is calculated in the contract currency',
    '消化率は契約通貨で計算',
    '예산 사용률은 계약 통화 기준'
  ],
  chargedAt: ['结算时间', 'Settled at', '決済日時', '정산 시각']
} as const;
export const fxCopy = (locale: string) => {
  const index = locale.startsWith('en')
    ? 1
    : locale.startsWith('ja')
      ? 2
      : locale.startsWith('ko')
        ? 3
        : 0;
  return (key: keyof typeof terms) => terms[key][index];
};
