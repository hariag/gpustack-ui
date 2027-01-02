export function alertLabels(locale: string) {
  const language = locale.split(/[-_]/)[0];
  const t = (en: string, zh: string, ja: string) =>
    (({ zh, ja }) as Record<string, string>)[language] ?? en;
  const values: Record<string, string> = {
    firing: t('Active', '告警中', '発生中'),
    acknowledged: t('Acknowledged', '已确认', '確認済み'),
    resolved: t('Resolved', '已恢复', '解決済み'),
    info: t('Info', '提示', '情報'),
    warning: t('Warning', '警告', '警告'),
    critical: t('Critical', '严重', '重大'),
    quota_threshold: t('Quota threshold', '配额阈值', 'クォータしきい値'),
    budget_threshold: t('Budget threshold', '预算阈值', '予算しきい値'),
    rate_limit_spike: t('Rate limit spike', '限流激增', '制限回数の急増'),
    worker_offline: t('Node offline', '节点离线', 'ノードのオフライン'),
    gpu_unhealthy: t('GPU health', 'GPU 异常', 'GPU 異常'),
    instance_crash_loop: t(
      'Repeated crashes',
      '实例反复崩溃',
      'インスタンスの連続障害'
    ),
    host_threshold: t('Host threshold', '主机资源阈值', 'ホストしきい値'),
    webhook: 'Webhook',
    smtp: t('Email (SMTP)', '邮件（SMTP）', 'メール（SMTP）'),
    slack: 'Slack',
    dingtalk: t('DingTalk', '钉钉', 'DingTalk'),
    feishu: t('Feishu', '飞书', 'Feishu'),
    wecom: t('WeCom', '企业微信', 'WeCom')
  };
  const value = (raw: string) =>
    Object.hasOwn(values, raw) ? values[raw] : raw?.replaceAll('_', ' ') || '—';
  return {
    value,
    options: (keys: string[]) =>
      keys.map((key) => ({ value: key, label: value(key) })),
    events: t(
      'No alert events yet',
      '暂无告警事件',
      'アラートイベントはありません'
    ),
    eventsHelp: t(
      'New events appear here when an enabled rule is triggered.',
      '启用的规则触发后，事件会显示在这里。',
      '有効なルールが発動するとここに表示されます。'
    ),
    filtered: t(
      'No matching alerts',
      '没有符合条件的告警',
      '該当するアラートはありません'
    ),
    clear: t('Clear filters', '清除筛选', '絞り込みを解除'),
    rules: t('No alert rules yet', '尚未创建告警规则', 'ルールがありません'),
    rulesHelp: t(
      'Choose what to monitor and when to send a notification.',
      '设置监控条件和告警级别，选择接收通知的渠道。',
      '監視条件、重要度と通知先を設定します。'
    ),
    viewRules: t('View rules', '查看告警规则', 'ルールを確認'),
    channels: t(
      'No notification channels yet',
      '尚未配置通知渠道',
      '通知先がありません'
    ),
    channelsHelp: t(
      'Add email, a chat service or a webhook to receive notifications.',
      '添加邮件、即时通讯或 Webhook 渠道接收告警通知。',
      'メール、チャットまたは Webhook を設定して通知を受信します。'
    ),
    test: t('Test channel', '测试渠道', '通知先をテスト'),
    minute: t(' min', ' 分钟', ' 分'),
    loadFailed: t(
      'Unable to load data',
      '数据加载失败',
      '読み込みに失敗しました'
    )
  };
}
