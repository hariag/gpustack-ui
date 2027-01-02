export function alertLabels(locale: string) {
  const language = locale.split(/[-_]/)[0];
  const t = (en: string, zh: string, ja: string, ko: string) =>
    (({ zh, ja, ko }) as Record<string, string>)[language] ?? en;
  const values: Record<string, string> = {
    firing: t('Active', '告警中', '発生中', '경보 발생 중'),
    acknowledged: t('Acknowledged', '已确认', '確認済み', '확인됨'),
    resolved: t('Resolved', '已恢复', '復旧済み', '복구됨'),
    info: t('Info', '提示', '情報', '정보'),
    warning: t('Warning', '警告', '警告', '경고'),
    critical: t('Critical', '严重', '重大', '심각'),
    quota_threshold: t(
      'Quota threshold',
      '配额阈值',
      'クォータしきい値',
      '할당량 임계값'
    ),
    budget_threshold: t(
      'Budget threshold',
      '预算阈值',
      '予算しきい値',
      '예산 임계값'
    ),
    rate_limit_spike: t(
      'Rate limit spike',
      '限流激增',
      'レート制限の発生回数が急増',
      '요청 제한 횟수 급증'
    ),
    worker_offline: t(
      'Node offline',
      '节点离线',
      'ワーカーノードがオフライン',
      '워커 노드 오프라인'
    ),
    gpu_unhealthy: t('GPU health', 'GPU 异常', 'GPU 異常', 'GPU 이상'),
    instance_crash_loop: t(
      'Repeated crashes',
      '实例反复崩溃',
      'インスタンスのクラッシュの繰り返し',
      '인스턴스 반복 중단'
    ),
    host_threshold: t(
      'Host threshold',
      '主机资源阈值',
      'ホストリソースのしきい値',
      '호스트 리소스 임계값'
    ),
    webhook: 'Webhook',
    smtp: t('Email (SMTP)', '邮件（SMTP）', 'メール（SMTP）', '이메일(SMTP)'),
    slack: 'Slack',
    dingtalk: t('DingTalk', '钉钉', 'DingTalk', 'DingTalk'),
    feishu: t('Feishu', '飞书', 'Feishu', 'Feishu'),
    wecom: t('WeCom', '企业微信', 'WeCom', 'WeCom')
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
      '아직 경보 이벤트가 없습니다.'
    ),
    eventsHelp: t(
      'New events appear here when an enabled rule is triggered.',
      '启用的规则触发后，事件会显示在这里。',
      '有効なルールの条件が満たされると、ここにイベントが表示されます。',
      '활성화된 규칙이 트리거되면 여기에 이벤트가 표시됩니다.'
    ),
    filtered: t(
      'No matching alerts',
      '没有符合条件的告警',
      '該当するアラートはありません',
      '조건에 맞는 경보가 없습니다.'
    ),
    clear: t('Clear filters', '清除筛选', '絞り込みを解除', '필터 지우기'),
    rules: t(
      'No alert rules yet',
      '尚未创建告警规则',
      'アラートルールはまだありません',
      '아직 경보 규칙이 없습니다.'
    ),
    rulesHelp: t(
      'Choose what to monitor and when to send a notification.',
      '设置监控条件和告警级别，选择接收通知的渠道。',
      '監視条件、重要度と通知先を設定します。',
      '모니터링 조건과 경보 심각도를 설정하고 알림을 받을 채널을 선택하세요.'
    ),
    viewRules: t(
      'View rules',
      '查看告警规则',
      'アラートルールを表示',
      '경보 규칙 보기'
    ),
    channels: t(
      'No notification channels yet',
      '尚未配置通知渠道',
      '通知先がありません',
      '아직 알림 채널이 없습니다.'
    ),
    channelsHelp: t(
      'Add email, a chat service or a webhook to receive notifications.',
      '添加邮件、即时通讯或 Webhook 渠道接收告警通知。',
      'メール、チャットまたは Webhook を設定して通知を受信します。',
      '이메일, 메신저 또는 Webhook 채널을 추가해 경보 알림을 받으세요.'
    ),
    test: t('Test channel', '测试渠道', '通知先をテスト', '채널 테스트'),
    minute: t(' min', ' 分钟', ' 分', '분'),
    loadFailed: t(
      'Unable to load data',
      '数据加载失败',
      '読み込みに失敗しました',
      '데이터를 불러오지 못했습니다.'
    )
  };
}
