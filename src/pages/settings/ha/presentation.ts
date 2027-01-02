import type { HAStatus } from '@/services/enterprise/apis';

// Kept with the HA page because these labels describe its API fields only.
export function haLabels(locale: string) {
  const language = locale.split(/[-_]/)[0];
  const label = (en: string, zh: string, ja: string, ko: string) =>
    (({ zh, ja, ko }) as Record<string, string>)[language] ?? en;
  return {
    description: label(
      'Monitor the primary replica, database readiness and replica heartbeats.',
      '查看主副本、数据库就绪状态和各副本的心跳。',
      'プライマリレプリカ、データベースの準備状況、各レプリカのハートビートを確認します。',
      '기본 복제본, 데이터베이스 준비 상태 및 각 복제본의 하트비트를 확인합니다.'
    ),
    primary: label('Primary', '主副本', 'プライマリ', '기본 복제본'),
    standby: label('Standby', '备用副本', 'スタンバイ', '대기 복제본'),
    self: label('Current', '当前实例', '現在のインスタンス', '현재 인스턴스'),
    history: label('Historical', '历史记录', '履歴', '이력'),
    single: label('Standalone', '单机模式', 'スタンドアロン', '단독 실행 모드'),
    activePassive: label(
      'Active–passive',
      '主备模式',
      'アクティブ／パッシブ',
      '액티브-패시브'
    ),
    local: label('Local', '本地协调', 'ローカル調整', '로컬 조정'),
    distributed: label('Distributed', '分布式协调', '分散調整', '분산 조정'),
    noLease: label('Not required', '无需租约', 'リース不要', '리스 불필요'),
    online: label('Online', '在线', 'オンライン', '온라인'),
    stale: label(
      'No heartbeat',
      '心跳超时',
      'ハートビートのタイムアウト',
      '하트비트 시간 초과'
    ),
    database: label('Database', '数据库', 'データベース', '데이터베이스'),
    ready: label('Ready', '已就绪', '準備完了', '준비 완료'),
    unready: label('Not ready', '未就绪', '準備未完了', '준비되지 않음'),
    staleInfo: label(
      'Roles and database status for timed-out replicas reflect their last heartbeat.',
      '心跳超时的副本仅显示最后一次上报的角色和数据库状态。',
      'ハートビートがタイムアウトしたレプリカには、最後に報告されたロールとデータベースの状態のみを表示します。',
      '하트비트가 시간 초과된 복제본은 마지막으로 보고한 역할과 데이터베이스 상태만 표시합니다.'
    ),
    empty: label(
      'No replicas registered',
      '暂无已注册的副本',
      '登録されたレプリカはありません',
      '등록된 복제본이 없습니다.'
    ),
    confirm: label(
      'Release the primary lease and start a new election?',
      '确认释放当前主副本的租约并触发重新选举？',
      'プライマリのリースを解放して再選出しますか？',
      '현재 기본 복제본의 리스를 해제하고 새 기본 복제본을 선출하시겠습니까?'
    ),
    requested: label(
      'Step-down requested',
      '已请求主副本让位',
      'プライマリの交代を要求しました',
      '기본 복제본 역할 해제를 요청했습니다.'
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
