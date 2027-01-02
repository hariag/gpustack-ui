const labels: Record<string, [zh: string, en: string, ja: string, ko: string]> =
  {
    meter_type: ['计费项', 'Meter type', '課金項目', '과금 항목'],
    day: ['日期', 'Date', '日付', '날짜'],
    model: ['模型', 'Model', 'モデル', '모델'],
    organization: ['组织', 'Organization', '組織', '조직'],
    platform: ['平台', 'Platform', 'プラットフォーム', '플랫폼'],
    user: ['用户', 'User', 'ユーザー', '사용자'],
    api_key: ['API 密钥', 'API key', 'API キー', 'API 키'],
    cost_center: ['成本中心', 'Cost center', 'コストセンター', '비용 센터'],
    token_prompt: [
      '未命中输入词元',
      'Uncached input tokens',
      'キャッシュミスした入力トークン',
      '캐시 미적중 입력 토큰'
    ],
    token_completion: [
      '输出词元',
      'Output tokens',
      '出力トークン',
      '출력 토큰'
    ],
    token_cached_prompt: [
      '缓存输入词元',
      'Cached input tokens',
      'キャッシュヒットした入力トークン',
      '캐시 적중 입력 토큰'
    ],
    media_image: ['图像张数', 'Images delivered', '画像枚数', '이미지 수'],
    media_video_second: [
      '视频时长',
      'Video duration',
      '動画の長さ',
      '동영상 길이'
    ],
    media_audio_second: [
      '音频时长',
      'Audio duration',
      '音声の長さ',
      '오디오 길이'
    ],
    media_tts_char: [
      '语音合成字符',
      'Speech synthesis characters',
      '音声合成の文字数',
      '음성 합성 문자 수'
    ],
    gpu_instance_sku: ['GPU 卡时', 'GPU card hours', 'GPU 時間', 'GPU 시간'],
    machine_uptime: [
      '整机租用',
      'Machine rental',
      'マシンのレンタル',
      '머신 임대'
    ],
    model_request: [
      '成功请求',
      'Successful requests',
      '成功したリクエスト',
      '성공한 요청'
    ],
    monthly_fee: ['包月固定费', 'Monthly fee', '月額基本料金', '월 기본 요금'],
    monthly: ['包月', 'Monthly', '月額プラン', '월정액'],
    standard: ['统一价', 'Flat', '一律料金', '단일 요금'],
    peak: ['忙时', 'Peak', 'ピーク時間帯', '피크 시간대'],
    off_peak: ['闲时', 'Off-peak', 'オフピーク時間帯', '비피크 시간대'],
    storage_sku: [
      '存储资源',
      'Storage',
      'ストレージリソース',
      '스토리지 리소스'
    ],
    session: ['会话访问', 'Session access', 'セッションアクセス', '세션 접근'],
    unassigned: ['未分配', 'Unassigned', '未割り当て', '할당되지 않음'],
    unknown: [
      '未知用户',
      'Unknown user',
      '不明なユーザー',
      '알 수 없는 사용자'
    ],
    allCurrencies: ['全部币种', 'All currencies', 'すべての通貨', '모든 통화'],
    currentMonth: ['本月', 'This month', '今月', '이번 달'],
    lastMonth: ['上月', 'Last month', '先月', '지난달'],
    last30: ['近 30 天', 'Last 30 days', '過去 30 日間', '최근 30일'],
    start: ['开始日期', 'Start date', '開始日', '시작일'],
    end: ['结束日期', 'End date', '終了日', '종료일'],
    breakdownLink: [
      '查看费用明细',
      'View line items',
      '料金明細を表示',
      '요금 상세 보기'
    ],
    breakdownAll: [
      '查看所有币种明细',
      'View all currencies',
      'すべての通貨の明細を表示',
      '모든 통화의 상세 내역 보기'
    ],
    byCurrency: [
      '各币种费用',
      'Spend by currency',
      '通貨別の料金',
      '통화별 요금'
    ],
    rateLink: [
      '查看计费单价',
      'View pricing rates',
      '課金単価を表示',
      '과금 단가 보기'
    ],
    periodAmount: [
      '本期费用',
      'Period spend',
      '対象期間の料金',
      '해당 기간 요금'
    ],
    multi: [
      '各币种独立结算，未折算合计',
      'Currencies shown separately without conversion',
      '通貨別に精算されるため、換算した合計は表示していません',
      '통화별로 정산하며 환산 합계는 표시하지 않습니다.'
    ],
    groups: ['报表分组', 'Group by', '集計基準', '그룹화 기준'],
    report: ['费用报表', 'Cost report', '料金レポート', '요금 보고서'],
    amount: ['费用金额', 'Amount', '金額', '금액'],
    distribute: ['费用构成', 'Spend by meter', '料金の内訳', '요금 구성'],
    distribution: ['环形图', 'Donut chart', 'ドーナツグラフ', '도넛 차트'],
    compare: ['条形图', 'Bar chart', '棒グラフ', '막대 차트'],
    noCharges: [
      '暂无计费记录',
      'No billable activity',
      '課金記録はありません',
      '과금 기록이 없습니다.'
    ],
    noChargesHint: [
      '用量按生效的计费单价结算后，费用会按计费项展示。',
      'Costs appear here once usage is billed at the applicable rates.',
      '適用単価で使用量を精算すると、課金項目ごとに料金が表示されます。',
      '적용 단가에 따라 사용량이 정산되면 과금 항목별 요금이 표시됩니다.'
    ],
    noReport: [
      '所选时段暂无费用明细',
      'No line items for this period',
      '選択した期間に料金明細はありません',
      '선택한 기간에 요금 상세 내역이 없습니다.'
    ],
    noReportHint: [
      '可切换账期或币种，查看其他费用记录。',
      'Try another date range or currency.',
      '請求期間または通貨を変更して、他の明細を確認してください。',
      '청구 기간이나 통화를 변경해 다른 내역을 확인하세요.'
    ],
    noCurrencies: [
      '暂无已入账费用',
      'No posted charges',
      '計上済みの料金はありません',
      '반영된 요금이 없습니다.'
    ],
    loadError: [
      '暂时无法加载账单',
      'Billing data is unavailable',
      '現在、請求データを読み込めません',
      '지금은 청구 데이터를 불러올 수 없습니다.'
    ],
    retry: ['重新加载', 'Retry', '再読み込み', '다시 불러오기'],
    export: ['导出', 'Export', 'エクスポート', '내보내기'],
    refresh: ['刷新', 'Refresh', '更新', '새로 고침'],
    scope: ['适用范围', 'Scope', '適用範囲', '적용 범위'],
    scopeId: ['范围 ID', 'Scope ID', '範囲 ID', '범위 ID'],
    target: ['计费对象', 'Target', '課金対象', '과금 대상'],
    resource: ['资源名称', 'Resource', 'リソース名', '리소스 이름'],
    quantity: ['用量', 'Quantity', '使用量', '사용량'],
    price: ['单价', 'Unit price', '単価', '단가'],
    scale: ['计价基数', 'Unit scale', '単価の基準量', '단가 기준 수량'],
    period: ['账期', 'Period', '請求期間', '청구 기간'],
    effective: ['生效日期', 'Effective from', '適用開始日', '적용 시작일'],
    principal: ['所属组织', 'Organization', '所属組織', '소속 조직'],
    draft: ['草稿', 'Draft', '下書き', '초안'],
    issued: ['已签发', 'Issued', '発行済み', '발행됨'],
    issue: ['签发账单', 'Issue invoice', '請求書を発行', '청구서 발행'],
    recalculate: ['重新计算', 'Recalculate', '再計算', '다시 계산'],
    enabled: ['启用', 'Enabled', '有効', '활성화'],
    wildcard: ['全部对象', 'All targets', 'すべての対象', '모든 대상'],
    targetHint: [
      '* 或模型、实例名称',
      '* or a model or instance name',
      '* またはモデル名、インスタンス名',
      '* 또는 모델이나 인스턴스 이름'
    ],
    limit: ['月度预算', 'Monthly limit', '月間予算', '월 예산'],
    spendLimit: [
      '已用费用 / 预算上限',
      'Spend / limit',
      '利用額 / 予算上限',
      '사용 금액 / 예산 한도'
    ],
    warn: [
      '预警阈值 (%)',
      'Warning (%)',
      '警告のしきい値（%）',
      '경고 임계값(%)'
    ],
    critical: [
      '严重阈值 (%)',
      'Critical (%)',
      '重大アラートのしきい値（%）',
      '심각 임계값(%)'
    ],
    code: ['编码', 'Code', 'コード', '코드'],
    name: ['名称', 'Name', '名前', '이름'],
    desc: ['描述', 'Description', '説明', '설명'],
    ref: ['关联对象', 'Target', '関連付ける対象', '연결 대상'],
    refHint: [
      'ID 或模型名称',
      'ID or model name',
      'ID またはモデル名',
      'ID 또는 모델 이름'
    ],
    rateEmpty: [
      '暂无计费单价',
      'No pricing rates',
      '課金単価は未設定です',
      '과금 단가가 없습니다.'
    ],
    rateHint: [
      '为计费项设置价格和生效日期，系统将据此计算费用。',
      'Define rates and effective dates for billable usage.',
      '課金項目の単価と適用開始日を設定すると、その内容に基づいて料金を計算します。',
      '과금 항목의 단가와 적용 시작일을 설정하면 해당 기준에 따라 요금이 계산됩니다.'
    ],
    invoicesEmpty: [
      '暂无月度账单',
      'No monthly invoices',
      '月次請求書はありません',
      '월별 청구서가 없습니다.'
    ],
    invoicesHint: [
      '选择组织、账期和币种，即可生成草稿账单。',
      'Choose an organization, period and currency to generate a draft.',
      '組織、請求期間、通貨を選択すると、請求書の下書きを作成できます。',
      '조직, 청구 기간, 통화를 선택하면 청구서 초안을 만들 수 있습니다.'
    ],
    detailsHint: [
      '请调整日期范围或计费项后重试。',
      'Try a different date range or meter type.',
      '期間または課金項目を変更してから、もう一度お試しください。',
      '기간이나 과금 항목을 변경한 후 다시 시도하세요.'
    ]
  };

export function billingLabel(locale: string) {
  const language =
    ({ zh: 0, en: 1, ja: 2, ko: 3 } as const)[
      locale.split(/[-_]/)[0] as 'zh' | 'en' | 'ja' | 'ko'
    ] ?? 0;
  return (key: string) =>
    labels[key]?.[language] ?? key?.replaceAll('_', ' ') ?? '—';
}

// Keep user-defined names intact. Only translate reserved values in their own dimension.
export function reportLabel(dimension: string, value: string, locale: string) {
  const label = billingLabel(locale);
  if (dimension === 'meter_type') return label(value);
  if (
    (dimension === 'organization' && value === 'platform') ||
    (dimension === 'user' && value === 'unknown') ||
    (dimension === 'api_key' && value === 'session') ||
    (dimension === 'cost_center' && value === 'unassigned')
  )
    return label(value);
  return value || '—';
}
