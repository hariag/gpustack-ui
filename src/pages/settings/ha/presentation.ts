import type { HAStatus } from '@/services/enterprise/apis';

// Kept with the HA page because these labels describe its API fields only.
export function haLabels(locale: string) {
  const language = locale.split(/[-_]/)[0];
  const label = (en: string, zh: string, ja: string) =>
    (({ zh, ja }) as Record<string, string>)[language] ?? en;
  return {
    description: label(
      'Monitor the primary replica, database readiness and replica heartbeats.',
      '查看主副本、数据库就绪状态和各副本的心跳。',
      'プライマリ、データベースの準備状態と各レプリカのハートビートを確認します。'
    ),
    primary: label('Primary', '主副本', 'プライマリ'),
    standby: label('Standby', '备用副本', 'スタンバイ'),
    self: label('Current', '当前实例', '現在のインスタンス'),
    history: label('Historical', '历史记录', '履歴'),
    single: label('Standalone', '单机模式', '単一構成'),
    activePassive: label('Active–passive', '主备模式', 'アクティブ／パッシブ'),
    local: label('Local', '本地协调', 'ローカル'),
    distributed: label('Distributed', '分布式协调', '分散'),
    noLease: label('Not required', '无需租约', '不要'),
    online: label('Online', '在线', 'オンライン'),
    stale: label('No heartbeat', '心跳超时', '応答なし'),
    database: label('Database', '数据库', 'データベース'),
    ready: label('Ready', '已就绪', '準備完了'),
    unready: label('Not ready', '未就绪', '未準備'),
    staleInfo: label(
      'Roles and database status for timed-out replicas reflect their last heartbeat.',
      '心跳超时的副本仅显示最后一次上报的角色和数据库状态。',
      '応答のないレプリカには最後に報告されたロールとデータベース状態を表示します。'
    ),
    empty: label(
      'No replicas registered',
      '暂无已注册的副本',
      '登録されたレプリカはありません'
    ),
    confirm: label(
      'Release the primary lease and start a new election?',
      '确认释放当前主副本的租约并触发重新选举？',
      'プライマリのリースを解放して再選出しますか？'
    ),
    requested: label(
      'Step-down requested',
      '已请求主副本让位',
      '退任をリクエストしました'
    )
  };
}

export function describeHA(
  status: HAStatus,
  labels: ReturnType<typeof haLabels>
) {
  const replicas = status.replicas || [];
  const self = replicas.find((item) => item.instance_id === status.instance_id);
  const rank = (row: HAStatus['replicas'][number]) =>
    row === self ? 0 : row.status === 'stale' ? 2 : 1;
  const mode =
    status.mode === 'local'
      ? labels.single
      : status.mode === 'active-passive'
        ? labels.activePassive
        : status.mode;
  const coordinators: Record<string, string> = {
    local: labels.local,
    distributed: labels.distributed,
    postgres: 'PostgreSQL',
    redis: 'Redis'
  };
  return {
    mode,
    coordinator: coordinators[status.coordinator] ?? status.coordinator,
    primary: status.is_distributed
      ? status.leader?.hostname
      : status.role === 'leader'
        ? self?.hostname || labels.self
        : undefined,
    online: replicas.filter((item) => item.status === 'online').length,
    stale: replicas.filter((item) => item.status === 'stale').length,
    replicas: [...replicas].sort((a, b) => rank(a) - rank(b))
  };
}
