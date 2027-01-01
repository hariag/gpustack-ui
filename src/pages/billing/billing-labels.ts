const labels: Record<string, [string, string]> = {
  meter_type: ['计费项', 'Meter type'],
  day: ['日期', 'Date'],
  model: ['模型', 'Model'],
  organization: ['组织', 'Organization'],
  platform: ['平台', 'Platform'],
  user: ['用户', 'User'],
  api_key: ['API 密钥', 'API key'],
  cost_center: ['成本中心', 'Cost center'],
  token_prompt: ['未命中输入词元', 'Uncached input tokens'],
  token_completion: ['输出词元', 'Output tokens'],
  token_cached_prompt: ['缓存输入词元', 'Cached input tokens'],
  media_image: ['图像张数', 'Images delivered'],
  media_video_second: ['视频时长', 'Video duration'],
  media_audio_second: ['音频时长', 'Audio duration'],
  media_tts_char: ['语音合成字符', 'Speech synthesis characters'],
  gpu_instance_sku: ['GPU 卡时', 'GPU card hours'],
  machine_uptime: ['整机租用', 'Machine rental'],
  model_request: ['成功请求', 'Successful requests'],
  monthly_fee: ['包月固定费', 'Monthly fee'],
  monthly: ['包月', 'Monthly'],
  standard: ['统一价', 'Flat'],
  peak: ['忙时', 'Peak'],
  off_peak: ['闲时', 'Off-peak'],
  storage_sku: ['存储资源', 'Storage'],
  session: ['会话访问', 'Session access'],
  unassigned: ['未分配', 'Unassigned'],
  unknown: ['未知用户', 'Unknown user'],
  allCurrencies: ['全部币种', 'All currencies'],
  currentMonth: ['本月', 'This month'],
  lastMonth: ['上月', 'Last month'],
  last30: ['近 30 天', 'Last 30 days'],
  start: ['开始日期', 'Start date'],
  end: ['结束日期', 'End date'],
  breakdownLink: ['查看费用明细', 'View line items'],
  breakdownAll: ['查看所有币种明细', 'View all currencies'],
  byCurrency: ['各币种费用', 'Spend by currency'],
  rateLink: ['查看计费单价', 'View pricing rates'],
  periodAmount: ['本期费用', 'Period spend'],
  multi: [
    '各币种独立结算，未折算合计',
    'Currencies shown separately without conversion'
  ],
  groups: ['报表分组', 'Group by'],
  report: ['费用报表', 'Cost report'],
  amount: ['费用金额', 'Amount'],
  distribute: ['费用构成', 'Spend by meter'],
  distribution: ['环形图', 'Donut chart'],
  compare: ['条形图', 'Bar chart'],
  noCharges: ['暂无计费记录', 'No billable activity'],
  noChargesHint: [
    '用量按生效的计费单价结算后，费用会按计费项展示。',
    'Costs appear here once usage is billed at the applicable rates.'
  ],
  noReport: ['所选时段暂无费用明细', 'No line items for this period'],
  noReportHint: [
    '可切换账期或币种，查看其他费用记录。',
    'Try another date range or currency.'
  ],
  noCurrencies: ['暂无已入账费用', 'No posted charges'],
  loadError: ['暂时无法加载账单', 'Billing data is unavailable'],
  retry: ['重新加载', 'Retry'],
  export: ['导出', 'Export'],
  refresh: ['刷新', 'Refresh'],
  scope: ['适用范围', 'Scope'],
  scopeId: ['范围 ID', 'Scope ID'],
  target: ['计费对象', 'Target'],
  resource: ['资源名称', 'Resource'],
  quantity: ['用量', 'Quantity'],
  price: ['单价', 'Unit price'],
  scale: ['计价基数', 'Unit scale'],
  period: ['账期', 'Period'],
  effective: ['生效日期', 'Effective from'],
  principal: ['所属组织', 'Organization'],
  draft: ['草稿', 'Draft'],
  issued: ['已签发', 'Issued'],
  issue: ['签发账单', 'Issue invoice'],
  recalculate: ['重新计算', 'Recalculate'],
  enabled: ['启用', 'Enabled'],
  wildcard: ['全部对象', 'All targets'],
  targetHint: ['* 或模型、实例名称', '* or a model or instance name'],
  limit: ['月度预算', 'Monthly limit'],
  spendLimit: ['已用费用 / 预算上限', 'Spend / limit'],
  warn: ['预警阈值 (%)', 'Warning (%)'],
  critical: ['严重阈值 (%)', 'Critical (%)'],
  code: ['编码', 'Code'],
  name: ['名称', 'Name'],
  desc: ['描述', 'Description'],
  ref: ['关联对象', 'Target'],
  refHint: ['ID 或模型名称', 'ID or model name'],
  rateEmpty: ['暂无计费单价', 'No pricing rates'],
  rateHint: [
    '为计费项设置价格和生效日期，系统将据此计算费用。',
    'Define rates and effective dates for billable usage.'
  ],
  invoicesEmpty: ['暂无月度账单', 'No monthly invoices'],
  invoicesHint: [
    '选择组织、账期和币种，即可生成草稿账单。',
    'Choose an organization, period and currency to generate a draft.'
  ],
  detailsHint: [
    '请调整日期范围或计费项后重试。',
    'Try a different date range or meter type.'
  ]
};

export function billingLabel(locale: string) {
  const language = locale.startsWith('zh') ? 0 : 1;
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
