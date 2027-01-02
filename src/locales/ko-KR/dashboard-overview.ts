export default {
  'dashboard.cards.allDeployments': '모든 배포',
  'dashboard.cards.topUsage': '사용량 순위',
  'dashboard.cards.apiKeys': 'API 키',
  'dashboard.cards.topology': '리소스 토폴로지',
  'dashboard.cards.utilization': ' 사용률',
  'dashboard.cards.load': '현재 시스템 부하',
  'dashboard.cards.noUsage': '선택한 기간에 사용 기록이 없습니다.',
  'dashboard.cards.daily': '기간 내 일평균',
  'dashboard.cards.trends': '사용량 추이',
  'dashboard.cards.overview': '운영 개요',
  'dashboard.cards.compute': '컴퓨팅 모니터링',
  'dashboard.cards.byModel': '모델별 사용량 분포',
  'dashboard.cards.noModels':
    '현재 범위에서 모델별 사용량이 제공되지 않습니다.',
  'dashboard.cards.noUsers': '현재 범위에 사용자별 사용 내역이 없습니다.',

  'dashboard.overview.tokensHelp':
    '입력 토큰(캐시된 입력 포함)과 출력 토큰의 합계입니다. 캐시된 입력은 한 번만 집계합니다.',
  'dashboard.overview.requestsHelp':
    '사용량 보고에 기록된 요청 수입니다. 게이트웨이에 들어온 전체 요청 수와 다를 수 있으며 request_id 기준으로 중복을 제거하지 않습니다.',
  'dashboard.overview.todayHelp':
    '현재 필터 조건으로 현지 시간 기준 오늘 0시부터 집계 시점까지의 사용량입니다.',
  'dashboard.overview.uncachedHelp':
    '전체 입력 토큰 수에서 캐시된 입력 토큰 수를 뺀 값입니다.',
  'dashboard.overview.cachedHelp':
    '입력 중 캐시된 부분입니다. 총 입력 토큰 수와 전체 토큰 수에 이미 포함되어 있습니다.',
  'dashboard.overview.outputHelp': '모델이 생성한 출력 토큰입니다.',
  'dashboard.overview.averageQpsHelp':
    '선택한 기간의 총 요청 수를 실제 경과 시간(초)으로 나눕니다. 오늘 남은 시간은 제외합니다.',
  'dashboard.overview.averageActivityHelp':
    '시간 구간별 순 사용자 수의 산술 평균입니다. 빈 구간과 아직 끝나지 않은 현재 구간도 포함합니다.',
  'dashboard.overview.bucketActivityHelp':
    '이 구간에 사용량이 있는 사용자를 ID별로 한 번씩만 집계합니다. 로그인 수나 가입자 수와는 다릅니다.',
  'dashboard.overview.modelHelp':
    '사용량 통계와 동일하게 라우트별로 집계한 상위 10개와 나머지 사용량입니다. 라우트 정보가 없는 과거 사용량은 Untracked로 표시합니다.',
  'dashboard.overview.rankingHelp':
    '선택한 기간과 지표를 기준으로 순위를 매깁니다. 비율은 해당 범위의 전체 합계를 기준으로 계산합니다.',
  'dashboard.overview.deploymentsHelp':
    '활성 배포를 선택한 기간의 토큰 사용량이 많은 순으로 최대 10개까지 표시하며 누적 사용량을 보조 정렬 기준으로 사용합니다. 리소스와 복제본 수는 배포 전체 기준입니다.',
  'dashboard.overview.resourceHelp':
    '모델 인스턴스의 리소스 명세에 기재된 할당량의 합계입니다. 실시간 사용률과는 다릅니다.',
  'dashboard.overview.replicasHelp':
    '모델 인스턴스 수입니다. 준비된 복제본 수와는 다르며 외부 모델은 N/A로 표시합니다.',
  'dashboard.overview.deploymentPeriodTokensHelp':
    '현재 필터와 선택한 기간에 해당하는 이 배포의 입력 및 출력 토큰 합계입니다. 로컬 배포는 배포 ID별로 집계해 삭제된 동일 이름의 배포와 구분합니다.',
  'dashboard.overview.deploymentTokensHelp':
    '현재 필터에 해당하는 이 배포의 누적 입력 및 출력 토큰 합계입니다. 선택한 기간과 관계없이 전체 이력을 집계합니다.',
  'dashboard.overview.unchanged': '변동 없음',
  'dashboard.overview.period.24h': '최근 24시간',
  'dashboard.overview.period.7d': '최근 7일',
  'dashboard.overview.period.30d': '최근 30일',
  'dashboard.overview.comparedWith.24h': '직전 24시간 대비',
  'dashboard.overview.comparedWith.7d': '직전 7일 대비',
  'dashboard.overview.comparedWith.30d': '직전 30일 대비',
  'dashboard.overview.tokens': '토큰 사용량',
  'dashboard.overview.requests': '총 요청 수',
  'dashboard.overview.activeUsers': '활성 사용자',
  'dashboard.overview.cacheShare': '캐시 입력 비율',
  'dashboard.overview.today': '오늘',
  'dashboard.overview.lifetime': '누적',
  'dashboard.overview.lifetimeHelp':
    '현재 필터에 해당하는 기록 전체의 사용량입니다. 오늘과 선택한 기간이 포함됩니다.',
  'dashboard.overview.activeHelp': '선택한 기간의 순 사용자 수',
  'dashboard.overview.cacheHelp': '캐시된 입력 토큰 / 전체 입력 토큰',
  'dashboard.overview.comparisonHelp':
    '선택한 기간만큼 앞선 동일 시간대와 비교합니다.',
  'dashboard.overview.cacheComparisonHelp':
    '선택한 기간만큼 앞선 동일 시간대와 비교합니다. 캐시 입력 비율의 변화는 퍼센트포인트로 표시합니다.',
  'dashboard.overview.percentagePoints': '%p',
  'dashboard.overview.new': '신규',
  'dashboard.overview.input': '입력',
  'dashboard.overview.uncachedInput': '미캐시 입력',
  'dashboard.overview.cachedInput': '캐시 입력',
  'dashboard.overview.output': '출력',
  'dashboard.overview.requestTrend': '요청 수 추이',
  'dashboard.overview.averageQps': '평균 QPS',
  'dashboard.overview.latestHour': '최근 1시간',
  'dashboard.overview.todayActive': '오늘 활성 사용자',
  'dashboard.overview.hourlyAverage': '시간당 평균',
  'dashboard.overview.dailyAverage': '일평균 활성 사용자',
  'dashboard.overview.periodUnique': '기간 내 순 사용자',
  'dashboard.overview.hourlyActivity': '시간별 활성 사용자 추이',
  'dashboard.overview.dailyActivity': '일별 활성 사용자 추이',
  'dashboard.overview.hourly': '이동 1시간 기준',
  'dashboard.overview.daily': '일별',
  'dashboard.overview.modelDistribution': '모델별 사용량 분포',
  'dashboard.overview.viewMode': '차트 보기',
  'dashboard.overview.distributionView': '비율 분포',
  'dashboard.overview.trendView': '기간별 추이',
  'dashboard.overview.inputOutputLabel': '구성',
  'dashboard.overview.inputOutputSummary': '입력 {input} · 출력 {output}',
  'dashboard.overview.inputOutputCachedSummary':
    '입력 {input}(캐시 {cached}%) · 출력 {output}',
  'dashboard.overview.otherModels': '기타(라우트 {count}개)',
  'dashboard.overview.empty': '이 기간의 사용량이 없습니다.',
  'dashboard.overview.user': '사용자',
  'dashboard.overview.userTop10': '상위 사용자 10명',
  'dashboard.overview.apiKeyTop10': '상위 API 키 10개',
  'dashboard.overview.apiKeyOwner': '소유자: {user}',
  'dashboard.overview.userCount': '활성 사용자 {count}명',
  'dashboard.overview.viewUser': '사용자별 사용량 보기',
  'dashboard.overview.collapse': '접기',
  'dashboard.overview.rankingShowAll': '{count}개 모두 펼치기',
  'dashboard.overview.rankingShowTop5': '상위 5개만 표시',
  'dashboard.overview.periodTokens': '{period} 토큰 사용량',
  'dashboard.overview.cumulativeTokens': '누적 토큰 사용량',
  'dashboard.overview.name': '이름',
  'dashboard.overview.items': '{count}개',
  'dashboard.overview.cluster': '클러스터',
  'dashboard.overview.allClusters': '모든 클러스터',
  'dashboard.overview.refresh': '새로 고침',
  'dashboard.overview.modelNotListed': '이 모델은 현재 배포 목록에 없습니다.',
  'dashboard.overview.loadError': '플랫폼 개요를 불러올 수 없습니다.',
  'dashboard.overview.retry': '다시 시도',
  'dashboard.overview.todayIncomplete': '오늘 데이터는 집계 중입니다.',
  'dashboard.overview.clusterCoverage':
    '일부 과거 사용량에 클러스터 정보가 없습니다. 현재 클러스터의 통계에는 해당 클러스터에 속함이 확인된 기록만 포함됩니다.',
  'dashboard.overview.updated': '마지막 업데이트',
  'dashboard.overview.resources.title': '기본 리소스 상태 개요',
  'dashboard.overview.resources.none': '리소스 없음',
  'dashboard.overview.resources.allReady': '모두 준비 완료',
  'dashboard.overview.resources.allOnline': '모두 온라인',
  'dashboard.overview.resources.allRunning': '모두 실행 중',
  'dashboard.overview.resources.gpusAllOfflineReason': '비정상 노드 소속',
  'dashboard.overview.resources.gpuUtilizationSummary':
    'GPU {gpu} · GPU 메모리 {vram}',
  'dashboard.overview.resources.gpuVramAllocation':
    'GPU 메모리 {allocated} / {total}',
  'dashboard.overview.resources.gpuVramAllocationUnavailable': 'GPU 메모리 —',
  'dashboard.overview.resources.gpuVramAllocationDetail':
    'GPU 메모리 할당량: {allocated} / {total}({percent})',
  'dashboard.overview.resources.gpuVramAllocationHelp':
    '할당된 GPU 메모리와 전체 GPU 메모리는 준비된 상태(Ready)의 온라인 노드만 집계합니다. 비정상, 연결 끊김, 준비 미완료 또는 유지보수 중인 노드는 제외합니다.',
  'dashboard.overview.resources.unhealthyBadge': '비정상 {count}개',
  'dashboard.overview.resources.offlineBadge': '사용 불가 {count}개',
  'dashboard.overview.resources.notReadyBadge': '준비 미완료 {count}개',
  'dashboard.overview.resources.clustersNotReadyTitle':
    '클러스터 {count}개 준비 미완료',
  'dashboard.overview.resources.workersUnhealthyTitle': '노드 {count}대 비정상',
  'dashboard.overview.resources.gpusOfflineTitle': 'GPU {count}개 사용 불가',
  'dashboard.overview.resources.gpusOfflineHelp':
    '비정상, 연결 끊김 또는 준비 미완료 상태의 노드에 속한 GPU를 집계합니다.',
  'dashboard.overview.resources.deploymentsUnhealthyTitle':
    '배포 {count}개 비정상',
  'dashboard.overview.resources.replicasUnhealthyTitle':
    '복제본 {count}개 비정상',
  'dashboard.overview.resources.moreItems': '외 {count}개',
  'dashboard.overview.resources.viewList': '목록에서 보기',
  'dashboard.overview.resourceState.ready': '준비 완료',
  'dashboard.overview.resourceState.running': '실행 중',
  'dashboard.overview.resourceState.online': '온라인',
  'dashboard.overview.resourceState.offline': '사용 불가',
  'dashboard.overview.resourceState.error': '오류',
  'dashboard.overview.resourceState.unreachable': '연결 끊김',
  'dashboard.overview.resourceState.not_ready': '준비 미완료',
  'dashboard.overview.resourceState.partial': '일부 준비 완료',
  'dashboard.overview.resourceState.pending': '대기 중',
  'dashboard.overview.resourceState.provisioning': '프로비저닝 중',
  'dashboard.overview.resourceState.provisioned': '프로비저닝 완료',
  'dashboard.overview.resourceState.initializing': '초기화 중',
  'dashboard.overview.resourceState.analyzing': '분석 중',
  'dashboard.overview.resourceState.scheduled': '스케줄링 완료',
  'dashboard.overview.resourceState.downloading': '다운로드 중',
  'dashboard.overview.resourceState.starting': '시작 중',
  'dashboard.overview.resourceState.maintenance': '유지보수 중',
  'dashboard.overview.resourceState.stopped': '중지됨',
  'dashboard.overview.resourceState.deleting': '삭제 중'
};
