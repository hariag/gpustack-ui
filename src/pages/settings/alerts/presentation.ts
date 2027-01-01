export function alertLabels(locale: string) {
  const language = locale.split(/[-_]/)[0];
  const t = (en: string, zh: string, ja: string, ru: string, tr: string) =>
    (({ zh, ja, ru, tr }) as Record<string, string>)[language] ?? en;
  const values: Record<string, string> = {
    firing: t('Active', '告警中', '発生中', 'Активна', 'Etkin'),
    acknowledged: t(
      'Acknowledged',
      '已确认',
      '確認済み',
      'Подтверждена',
      'Onaylandı'
    ),
    resolved: t('Resolved', '已恢复', '解決済み', 'Устранена', 'Çözüldü'),
    info: t('Info', '提示', '情報', 'Информация', 'Bilgi'),
    warning: t('Warning', '警告', '警告', 'Предупреждение', 'Uyarı'),
    critical: t('Critical', '严重', '重大', 'Критическая', 'Kritik'),
    quota_threshold: t(
      'Quota threshold',
      '配额阈值',
      'クォータしきい値',
      'Порог квоты',
      'Kota eşiği'
    ),
    budget_threshold: t(
      'Budget threshold',
      '预算阈值',
      '予算しきい値',
      'Порог бюджета',
      'Bütçe eşiği'
    ),
    rate_limit_spike: t(
      'Rate limit spike',
      '限流激增',
      '制限回数の急増',
      'Всплеск ограничений',
      'Ani sınır artışı'
    ),
    worker_offline: t(
      'Node offline',
      '节点离线',
      'ノードのオフライン',
      'Узел не в сети',
      'Çevrimdışı düğüm'
    ),
    gpu_unhealthy: t(
      'GPU health',
      'GPU 异常',
      'GPU 異常',
      'Сбой GPU',
      'GPU sorunu'
    ),
    instance_crash_loop: t(
      'Repeated crashes',
      '实例反复崩溃',
      'インスタンスの連続障害',
      'Повторные сбои',
      'Tekrarlayan çökmeler'
    ),
    host_threshold: t(
      'Host threshold',
      '主机资源阈值',
      'ホストしきい値',
      'Порог ресурсов узла',
      'Sunucu eşiği'
    ),
    webhook: 'Webhook',
    smtp: t(
      'Email (SMTP)',
      '邮件（SMTP）',
      'メール（SMTP）',
      'Почта (SMTP)',
      'E-posta (SMTP)'
    ),
    slack: 'Slack',
    dingtalk: t('DingTalk', '钉钉', 'DingTalk', 'DingTalk', 'DingTalk'),
    feishu: t('Feishu', '飞书', 'Feishu', 'Feishu', 'Feishu'),
    wecom: t('WeCom', '企业微信', 'WeCom', 'WeCom', 'WeCom')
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
      'アラートイベントはありません',
      'Событий пока нет',
      'Henüz uyarı olayı yok'
    ),
    eventsHelp: t(
      'New events appear here when an enabled rule is triggered.',
      '启用的规则触发后，事件会显示在这里。',
      '有効なルールが発動するとここに表示されます。',
      'Здесь появятся события при срабатывании правил.',
      'Etkin bir kural tetiklendiğinde olaylar burada görünür.'
    ),
    filtered: t(
      'No matching alerts',
      '没有符合条件的告警',
      '該当するアラートはありません',
      'Нет подходящих событий',
      'Eşleşen uyarı yok'
    ),
    clear: t(
      'Clear filters',
      '清除筛选',
      '絞り込みを解除',
      'Сбросить фильтры',
      'Filtreleri temizle'
    ),
    rules: t(
      'No alert rules yet',
      '尚未创建告警规则',
      'ルールがありません',
      'Нет правил',
      'Henüz kural yok'
    ),
    rulesHelp: t(
      'Choose what to monitor and when to send a notification.',
      '设置监控条件和告警级别，选择接收通知的渠道。',
      '監視条件、重要度と通知先を設定します。',
      'Укажите условия, уровень и каналы уведомлений.',
      'Koşul, önem derecesi ve bildirim kanallarını belirleyin.'
    ),
    viewRules: t(
      'View rules',
      '查看告警规则',
      'ルールを確認',
      'Посмотреть правила',
      'Kuralları gör'
    ),
    channels: t(
      'No notification channels yet',
      '尚未配置通知渠道',
      '通知先がありません',
      'Нет каналов уведомлений',
      'Henüz bildirim kanalı yok'
    ),
    channelsHelp: t(
      'Add email, a chat service or a webhook to receive notifications.',
      '添加邮件、即时通讯或 Webhook 渠道接收告警通知。',
      'メール、チャットまたは Webhook を設定して通知を受信します。',
      'Добавьте почту, мессенджер или Webhook для уведомлений.',
      'Bildirimler için e-posta, sohbet veya Webhook ekleyin.'
    ),
    test: t(
      'Test channel',
      '测试渠道',
      '通知先をテスト',
      'Проверить канал',
      'Kanalı test et'
    ),
    minute: t(' min', ' 分钟', ' 分', ' мин', ' dk'),
    loadFailed: t(
      'Unable to load data',
      '数据加载失败',
      '読み込みに失敗しました',
      'Ошибка загрузки',
      'Veriler yüklenemedi'
    )
  };
}
