export default {
  'modelMonitoring.actualRunning': '실제 실행 구성',
  'modelMonitoring.pdNoRunningPlan':
    '현재 표시할 수 있는 실행 중인 PD 계획이 없습니다.',
  'modelMonitoring.encoder.title': 'Encoder',
  'modelMonitoring.encoder.help':
    '선택한 기간의 Encoder 이미지 처리 요청과 단계별 소요 시간을 확인합니다. 각 단계의 백분위수는 독립적으로 집계합니다.',
  'modelMonitoring.encoder.noMetrics':
    '선택한 기간에 사용할 수 있는 Encoder 지표가 없습니다.',
  'modelMonitoring.metric.encoder_requests': '인코딩 요청 속도',
  'modelMonitoring.metric.encoder_pending_requests':
    '처리 대기 중인 인코딩 요청',
  'modelMonitoring.metric.encoder_queue_wait': 'Encoder 대기열 대기 시간',
  'modelMonitoring.metric.encoder_preprocess': '이미지 전처리 시간',
  'modelMonitoring.metric.encoder_forward': 'Encoder 모델 연산 시간',
  'modelMonitoring.metric.encoder_transfer': 'Encoder → Prefill 전송 시간',
  'modelMonitoring.metric.encoder_e2e': 'Encoder 요청 처리 시간',
  'modelMonitoring.metric.encoder_cache_hit_rate': '이미지 캐시 적중률',
  'modelMonitoring.pd.kvConductorResponsibility':
    'Prefill이 발행한 KV 이벤트를 인덱싱합니다.',
  'modelMonitoring.pd.routerInflight': '처리 중인 요청',
  'modelMonitoring.pd.dpRank': 'DP Rank',
  'modelMonitoring.pd.routerLoad': '부하 점수',
  'modelMonitoring.kvConductor.title': 'KV Conductor',
  'modelMonitoring.kvConductor.help':
    '상태 및 Prefill 등록 정보는 최신 스냅샷을 기준으로 하며 인덱스 추이는 선택한 기간을 기준으로 합니다.',
  'modelMonitoring.kvConductor.sampledAt': '표본 수집 시각',
  'modelMonitoring.kvConductor.registeredPrefills':
    '등록된 Prefill 인스턴스 수',
  'modelMonitoring.kvConductor.registeredDP': '등록된 DP Rank 수',
  'modelMonitoring.kvConductor.indexBlocks': '인덱싱된 KV 블록 수',
  'modelMonitoring.kvConductor.status.stale': '표본 만료',
  'modelMonitoring.kvConductor.status.unavailable': '표본 사용 불가',
  'modelMonitoring.kvConductor.noInstances':
    'KV Conductor 인스턴스가 없습니다.',
  'modelMonitoring.kvConductor.indexHistory': 'KV 인덱스 크기',
  'modelMonitoring.kvConductor.indexHistoryHelp':
    '각 표본 수집 시점에 인덱싱된 KV 블록 수입니다. 집계 보기에서는 해당 시점에 각 Conductor 인스턴스에서 확인할 수 있는 관측값을 합산합니다.',
  'modelMonitoring.kvConductor.publishers': 'Prefill 이벤트 발행자',
  'modelMonitoring.kvConductor.prefillInstance': 'Prefill 인스턴스',
  'modelMonitoring.kvConductor.eventEndpoint': 'KV 이벤트 엔드포인트',
  'modelMonitoring.kvConductor.registration': '등록 상태',
  'modelMonitoring.kvConductor.registration.registered': '등록됨',
  'modelMonitoring.kvConductor.registration.unregistered': '미등록',
  'modelMonitoring.kvConductor.noPublishers':
    'Prefill 이벤트 발행자 정보가 없습니다.',
  'modelMonitoring.pd.encoderResponsibility': '이미지 입력 인코딩',
  'modelMonitoring.latencyStatistics': '지연 시간 통계',
  'modelMonitoring.latencyStatisticsHelp':
    '모니터링 영역의 모든 지연 시간 차트에 적용됩니다. 여러 통곗값을 선택할 수 있으며 하나 이상은 선택해야 합니다. 인스턴스별 보기에도 적용되며 Avg만 지원하는 지표에는 항상 Avg가 표시됩니다. 선택은 곡선과 표의 표시에만 영향을 주며 원본 데이터는 바뀌지 않습니다.',
  'modelMonitoring.fixedAverageStatistics':
    '이 지표는 Avg만 지원하므로 백분위수를 변경해도 항상 평균을 표시합니다.',
  'modelMonitoring.state.statistic_not_supported':
    '이 지표는 선택한 통곗값을 지원하지 않습니다.',
  'modelMonitoring.pd.requestTiming': '요청 소요 시간 비교',
  'modelMonitoring.pd.timingQueue': '대기열 대기',
  'modelMonitoring.pd.timingPrefill': '입력 처리 단계(Prefill)',
  'modelMonitoring.pd.timingDecode': '출력 생성 단계(Decode)',
  'modelMonitoring.pd.timingRequest': '로컬 요청 전체',
  'modelMonitoring.pd.timingHelp':
    '같은 역할의 대기 시간, 처리 또는 생성 시간, 로컬 요청 전체 시간을 동일한 통계 기준으로 비교합니다. 전체 시간은 더 넓은 구간을 포함합니다. 각 곡선의 값을 합산하거나 백분위수의 차로 대기 시간을 추정할 수 없습니다. 지원하지 않는 단계는 표시하지 않으며 누락된 표본을 0으로 채우지 않습니다.',
  'modelMonitoring.pd.completionDuration': 'KV 전송 완료 시간',
  'modelMonitoring.pd.completionHelp':
    '커넥터가 전송을 시작한 시점부터 완료를 보고할 때까지의 시간입니다. 작업 제출과 백엔드 대기가 포함되며 순수 네트워크 시간이나 클라이언트 TTFT와는 다릅니다. NIXL은 Decode, vLLM Mooncake는 Prefill 측 값을 사용합니다.',
  'modelMonitoring.pd.sglangCompletionHelp':
    'Prefill 측 커넥터가 보고한 전송 단계의 소요 시간입니다. Decode의 Bootstrap 핸드셰이크 시간으로 대체하지 않습니다. 커넥터의 전송 정보가 필요하며 표본이 없어도 소요 시간이 0이라는 뜻은 아닙니다.',
  'modelMonitoring.pd.transferThroughput': 'KV 전송 처리량',
  'modelMonitoring.pd.transferThroughputHelp':
    '완료가 보고된 전송 바이트 수를 실제 경과 시간으로 나눈 값입니다. 구간 값은 선택한 기간의 평균입니다. 개별 전송 속도의 분포나 네트워크 인터페이스 사용률과는 다릅니다. vLLM NIXL은 Decode, vLLM Mooncake와 SGLang은 Prefill 측 값을 사용합니다. 전송 이벤트와 사용자 요청은 일대일로 대응하지 않습니다.',
  'modelMonitoring.pd.handoffBacklog': '인계 대기 요청',
  'modelMonitoring.pd.transferFailures': '전송 실패',
  'modelMonitoring.pd.bootstrapFailures': '핸드셰이크 실패',
  'modelMonitoring.pd.expiredKV': 'KV 만료',
  'modelMonitoring.pd.eventUnit': '건',
  'modelMonitoring.pd.eventsHelp':
    '선택한 기간의 카운터 증가량 추정치입니다. 초기화를 고려하므로 소수일 수 있습니다. 역할 및 인스턴스별로 표시하며 실패한 요청의 총수로 합산하지 않습니다. 표본이 없을 때는 0으로 표시하지 않습니다. NIXL 전송 실패에 이미 포함되었을 수 있는 핸드셰이크 및 알림 실패는 중복 집계하지 않습니다.',
  'modelMonitoring.histogramBoundsHelp':
    '‘>’는 백분위수가 원본 히스토그램의 측정 범위를 넘어 표시된 값보다 크다는 것만 확인할 수 있음을 뜻합니다. 범위를 벗어난 점은 정확한 값으로 그래프에 표시하지 않습니다.',
  'modelMonitoring.state.histogram_quantile_out_of_range':
    '백분위수가 표본의 측정 범위를 벗어나 정확한 곡선을 표시할 수 없습니다.',
  'modelMonitoring.state.histogram_bounds_unavailable':
    '일부 백분위수의 측정 범위를 확인할 수 없습니다. 다시 조회하세요.',
  'modelMonitoring.state.histogram_first_bucket_unresolved':
    '백분위수가 히스토그램의 첫 번째 버킷에 속해 정확한 곡선을 표시할 수 없습니다.',
  'modelMonitoring.state.no_gateway_samples':
    '선택한 기간에 게이트웨이 요청 표본이 없습니다.',
  'modelMonitoring.state.gateway_bypassed':
    '이번 요청은 인스턴스 또는 PD Router에 직접 연결되어 TokenFlash 게이트웨이를 거치지 않았습니다.',
  'modelMonitoring.observationNotes': '관측값 안내',
  'modelMonitoring.observationUnsupported': '지원되지 않음',
  'modelMonitoring.observationNotApplicable': '해당 없음',
  'modelMonitoring.summaryUnavailable': '사용 가능한 요약 없음',
  'modelMonitoring.valuesHelp':
    '—는 유효한 관측값이 없음을, 0은 실제 측정값을 나타냅니다. 지연 시간을 계산하려면 요청 표본이 필요합니다.',
  'modelMonitoring.legendValuesHelp':
    '범례 오른쪽에는 해당 곡선의 마지막 유효 측정값이 표시됩니다. 성능 요약은 각 도움말에 명시된 집계 기준과 범위에 따라 계산합니다.',
  'modelMonitoring.jumpTo': '이동',
  'modelMonitoring.badge.avg': '평균',
  'modelMonitoring.badge.current': '현재',
  'modelMonitoring.badge.selectedEnd': '종료',
  'modelMonitoring.metric.total_tokens': '총 토큰 수',
  'modelMonitoring.tokenTotalDefinition':
    '총 토큰 수 = 입력 토큰 수 + 출력 토큰 수. 누락된 데이터는 빈칸으로 유지합니다.',
  'modelMonitoring.usedMemory': '사용 중',
  'modelMonitoring.loadedRevisions': '최근 리비전 {count}개 표시',
  'modelMonitoring.sectionNavigation': '모니터링 섹션 탐색',
  'modelMonitoring.sectionVisibility': '섹션 펼치기 및 접기',
  'modelMonitoring.observedBy': '관측 라우터',
  'modelMonitoring.latestValidSample': '마지막 유효 표본',
  'modelMonitoring.sampleCount': '샘플 수',
  'modelMonitoring.seriesLegend': '범례',
  'modelMonitoring.deploymentOverview': '배포 개요',
  'modelMonitoring.modelRoute': '모델 라우트',
  'modelMonitoring.modelRoutes': '모델 라우트',
  'modelMonitoring.primaryRoute': '기본 라우트',
  'modelMonitoring.loraRoute': 'LoRA',
  'modelMonitoring.manageRoutes': '라우트 관리',
  'modelMonitoring.viewAllRoutes': '전체 라우트 {count}개 보기',
  'modelMonitoring.metadataUnavailable': '사용 불가',
  'modelMonitoring.configurationRevision': '최신 설정 리비전',
  'modelMonitoring.revisionCreated': '리비전 생성 일시',
  'modelMonitoring.instanceCount': '인스턴스 {count}개',
  'modelMonitoring.clusterFallback': '클러스터 #{id}',
  'modelMonitoring.hostFollowsGPU': '선택한 GPU가 속한 노드에 맞춤',
  'modelMonitoring.viewMode': '표시 방식',
  'modelMonitoring.clearInstances': '인스턴스 필터를 지우고 모두 보기',
  'modelMonitoring.refreshInterval': '60초마다 자동 새로고침',
  'modelMonitoring.chip': '칩',
  'modelMonitoring.viewRelatedInstances': '연결된 인스턴스 보기',
  'modelMonitoring.noGPUAllocated': '할당된 GPU 없음',
  'modelMonitoring.resourceVisibilityUnavailable':
    '연결된 GPU 리소스를 볼 수 없거나 아직 보고되지 않았습니다.',
  'modelMonitoring.modelAndBackend': '모델 및 백엔드',
  'modelMonitoring.deploymentScheduling': '배포 및 스케줄링',
  'modelMonitoring.cacheEngineParameters': '캐시 및 엔진 매개변수',
  'modelMonitoring.revisionCapabilities': '버전 정보',
  'modelMonitoring.viewYaml': 'YAML 보기',
  'modelMonitoring.repository': '모델 저장소',
  'modelMonitoring.deploymentMode': '배포 모드',
  'modelMonitoring.standardReplicas': '표준 복제본',
  'modelMonitoring.desiredInstances': '목표 인스턴스 수',
  'modelMonitoring.autoRestart': '자동 재시작',
  'modelMonitoring.requestPriorityMode': '요청 우선순위 적용',
  'modelMonitoring.placementStrategy': '배치 전략',
  'modelMonitoring.gpuPerInstance': '인스턴스당 GPU',
  'modelMonitoring.cacheConfiguration': '캐시 설정',
  'modelMonitoring.metricCapabilities': '관측된 지표 지원 범위',
  'modelMonitoring.statisticsHelp': '통계 안내',
  'modelMonitoring.statisticsExplanation':
    'Avg는 선택한 기간에 수집된 유효 표본의 평균입니다. P50, P95, P99는 각각 표본의 약 50%, 95%, 99%가 해당 시간 이내에 처리되었음을 뜻합니다. 히스토그램으로 추정하므로 정확도는 버킷 경계에 따라 달라집니다. 통계 요약은 선택한 기간 전체를 대상으로 하며 선 그래프의 각 점은 더 짧은 구간을 사용합니다. 여러 인스턴스의 백분위수를 단순 평균하거나 서로 다른 단계의 백분위수를 더할 수 없습니다.',
  'modelMonitoring.instanceLatencyStatistics':
    '모든 인스턴스의 Avg / P50 / P95 / P99를 함께 표시합니다. 범례를 클릭하면 해당 곡선만 볼 수 있습니다.',
  'modelMonitoring.showAllSeries': '모든 곡선 다시 표시',
  'modelMonitoring.selectedSeriesNoSamples':
    '선택한 곡선에 유효한 표본이 없습니다.',
  'modelMonitoring.legendInteractionHelp':
    '범례를 클릭하면 해당 곡선만 표시하고 다시 클릭하면 모든 곡선을 표시합니다. 차트 오른쪽 위의 복원 버튼을 눌러도 됩니다.',
  'modelMonitoring.chartInteractionHelp': '차트 사용법',
  'modelMonitoring.legendMultiSelectionHelp':
    'Shift 키를 누른 채 범례를 클릭하면 각 곡선을 표시하거나 숨길 수 있습니다. Ctrl 또는 ⌘ 키도 사용할 수 있습니다.',
  'modelMonitoring.chartInspectionHelp':
    '차트 위에 포인터를 올리면 값이 표시됩니다. 차트에 포커스를 맞춘 후 ← / → 키로 시점을 이동하고 Esc 키로 도움말을 닫으세요. ‘표’에서 모든 표본을 볼 수 있습니다.',
  'modelMonitoring.moreSeries':
    '곡선이 {count}개 더 있습니다. 범례 또는 표에서 확인하세요.',
  'modelMonitoring.allDevicesHistoryRequiresBackend':
    '현재 백엔드가 모든 장치의 이력을 제공하지 않아 반환된 곡선만 표시합니다.',
  'modelMonitoring.outputThroughput': '출력 토큰 처리량',
  'modelMonitoring.cacheScope': '모델 기준 · 공유 서비스 전체 합계와 다름',
  'modelMonitoring.notUpstreamHealth': '업스트림 상태와는 다름',
  'modelMonitoring.close': '닫기',
  'modelMonitoring.pdQueues': 'P / D 스케줄링 대기열',
  'modelMonitoring.pdKVUsage': 'P / D 엔진 KV 사용률',
  'modelMonitoring.separateRoleQueues':
    '역할별 관측값이므로 합산해 고유 요청 수로 사용할 수 없습니다.',
  'modelMonitoring.separateRoleKV': '역할 / 인스턴스별 표시 · 백분율 합산 불가',
  'modelMonitoring.viewInGrafana': 'Grafana에서 보기',
  'modelMonitoring.pdGrafanaScope':
    'PD Grafana는 선택한 인스턴스에 해당하는 역할별로 표시하므로 단일 인스턴스만 분리해 볼 수 없습니다.',
  'modelMonitoring.state.partial_metric_data':
    '일부 지표의 관측이 제한됩니다. 사용 가능한 데이터는 유지했습니다.',
  'modelMonitoring.state.incompatible_histogram_buckets':
    '히스토그램 버킷이 호환되지 않아 일부 백분위수를 사용할 수 없습니다. 나머지 유효한 통계는 유지합니다.',
  'modelMonitoring.state.partial_source_observations':
    '일부 소스의 관측값이 불완전하여 관련 통곗값을 현재 사용할 수 없습니다.',
  'modelMonitoring.runtimeHistory':
    '선택한 기간 동안 현재 인스턴스에 대해 검증된 소스에서 수집한 이력입니다. 삭제된 인스턴스는 제외됩니다.',
  'modelMonitoring.viewGPUTrends': 'GPU 추이 보기',
  'modelMonitoring.deployments': '모델 배포',
  'modelMonitoring.deployment': '배포',
  'modelMonitoring.deploymentUnavailable':
    '배포가 없거나 접근 권한이 없습니다.',
  'modelMonitoring.switchDeploymentFailed': '선택한 배포를 열 수 없습니다.',
  'modelMonitoring.overview': '개요',
  'modelMonitoring.monitoring': '모니터링',
  'modelMonitoring.instances': '인스턴스',
  'modelMonitoring.gpuAssignment': 'GPU {gpus}개 · 노드 {workers}대',
  'modelMonitoring.cacheUnspecified': '설정 정보 없음',
  'modelMonitoring.gpuResources': 'GPU 리소스',
  'modelMonitoring.configuration': '설정',
  'modelMonitoring.viewDetails': '세부 정보 보기',
  'modelMonitoring.viewResources': 'GPU 리소스 보기',
  'modelMonitoring.viewMonitoring': '전체 모니터링 보기',
  'modelMonitoring.performance': '성능 요약',
  'modelMonitoring.window': '시간 범위',
  'modelMonitoring.instance': '인스턴스',
  'modelMonitoring.allInstances': '전체 인스턴스',
  'modelMonitoring.role': '역할',
  'modelMonitoring.allRoles': '모든 역할',
  'modelMonitoring.aggregate': '집계',
  'modelMonitoring.byInstance': '인스턴스별',
  'modelMonitoring.lastRefreshed': '마지막 업데이트',
  'modelMonitoring.lastSuccess': '마지막 업데이트 성공 시각',
  'modelMonitoring.refresh': '새로 고침',
  'modelMonitoring.device': 'GPU 장치',
  'modelMonitoring.scope': '범위',
  'modelMonitoring.source': '소스',
  'modelMonitoring.launchImage': '시작 이미지',
  'modelMonitoring.backend': '추론 백엔드',
  'modelMonitoring.backendAvailability': '백엔드 가용성',
  'modelMonitoring.deepLinkAvailability':
    '현재 DeepLink용 프리필/디코딩 분리 배포 레시피는 내장되어 있지 않습니다. 설정을 저장해도 추론, KV 인식 라우팅 또는 LMCache의 정상 동작이 검증되는 것은 아닙니다.',
  'modelMonitoring.cluster': '클러스터',
  'modelMonitoring.deploymentCluster': '소속 클러스터',
  'modelMonitoring.readyInstances': '준비된 인스턴스',
  'modelMonitoring.modelSource': '모델 출처',
  'modelMonitoring.created': '생성 일시',
  'modelMonitoring.access': '접근 정책',
  'modelMonitoring.status': '상태',
  'modelMonitoring.current': '현재 표본',
  'modelMonitoring.windowP99': '선택한 구간의 P99',
  'modelMonitoring.windowAverage': '선택한 구간의 평균',
  'modelMonitoring.definition': '지표 설명',
  'modelMonitoring.table': '표',
  'modelMonitoring.chart': '차트',
  'modelMonitoring.time': '시간',
  'modelMonitoring.partial': '일부 인스턴스에만 관측값 있음',
  'modelMonitoring.intervalStats': '선택한 전체 구간의 Avg / P50 / P95 / P99',
  'modelMonitoring.summaryScope': '구간 통계 범위',
  'modelMonitoring.allSeriesTable': '표에는 모든 곡선이 포함됩니다.',
  'modelMonitoring.keyboardChart':
    '시계열 차트입니다. 좌우 방향키로 값을 확인하고 Home / End 키로 처음과 끝으로 이동합니다. 표에서 모든 값을 볼 수 있습니다.',
  'modelMonitoring.engineScope': '엔진 관측 · 선택한 인스턴스 기준',
  'modelMonitoring.sharedHardware':
    '공유 물리 리소스이며 모델 단독 사용량과는 다릅니다.',
  'modelMonitoring.hardwareHistory':
    '현재 접근이 허용된 장치가 현재 소속된 범위에서 수집된 이력만 표시합니다. 과거의 모든 배치 기록을 포함하지는 않습니다.',
  'modelMonitoring.physicalGPU': '물리 GPU(공유)',
  'modelMonitoring.partition': 'GPU 파티션',
  'modelMonitoring.history': '이력',
  'modelMonitoring.historyAvailable': '이력 조회 가능',
  'modelMonitoring.historyUnavailable':
    '이력이 수집되지 않았거나 장치 ID가 확인되지 않음',
  'modelMonitoring.reportedAt': '노드의 마지막 보고',
  'modelMonitoring.selectedDeviceHistory': '선택한 장치의 이력',
  'modelMonitoring.totalMemory': '합계',
  'modelMonitoring.resourceInventory': '연결된 장치 목록',
  'modelMonitoring.currentScope': '현재 범위',
  'modelMonitoring.stale':
    '새로고침에 실패해 이 범위에서 마지막으로 가져온 데이터를 유지했습니다. 아래 값은 최신 정보가 아닙니다.',
  'modelMonitoring.requestError':
    '모니터링 데이터를 새로고침하지 못했습니다. 현재 범위를 유지한 채 다시 시도할 수 있습니다.',
  'modelMonitoring.localLatency':
    '현재 역할의 엔진이 기록한 값입니다. 클라이언트에서 측정한 요청 전체 소요 시간과는 다릅니다.',
  'modelMonitoring.pdTokens':
    '입력은 Prefill에서, 출력은 Decode에서 가져옵니다. 역할 간에 중복 합산하지 않습니다.',
  'modelMonitoring.roleQueues':
    '역할별 로컬 대기열 · 그룹 전체의 기본값은 Decode',
  'modelMonitoring.requestQueues': '실행 중 및 대기 중인 요청',
  'modelMonitoring.tokenThroughput': '토큰 처리량',
  'modelMonitoring.trendStatistic': '지연 시간 곡선 통계',
  'modelMonitoring.intervalVsTrend':
    '통계 요약은 선택한 전체 구간을 사용하고 곡선은 더 짧은 속도 집계 구간을 사용합니다. 집계 구간: ',
  'modelMonitoring.generationView': '생성 지연 시간 지표',
  'modelMonitoring.phaseNote':
    '단계별 P99는 각기 다른 요청에서 나올 수 있어 합산해도 전체 소요 시간의 P99가 되지 않습니다. 아래 ‘엔진 내부 요청 소요 시간’ 차트를 확인하세요.',
  'modelMonitoring.pdNote':
    'PD 배포에서는 입력 토큰을 Prefill에서, 출력 토큰과 생성 지연 시간을 Decode에서 집계합니다. 역할별 엔진 관측값은 클라이언트의 전체 요청 소요 시간과 다릅니다. 요청 수는 기본적으로 Decode 기준이며 역할을 전환해 확인할 수 있습니다.',
  'modelMonitoring.handoffScope':
    'Decode 측 인계 이벤트 관측값 · 요청 전체 지연 시간과 다름',
  'modelMonitoring.bootstrap': 'KV Bootstrap 핸드셰이크 시간',
  'modelMonitoring.routerMembers': 'Router 업스트림 구성원 상태',
  'modelMonitoring.routerHealth': 'Router에서 관측한 상태',
  'modelMonitoring.healthy': '정상',
  'modelMonitoring.unhealthy': '비정상',
  'modelMonitoring.removed': '제거됨',
  'modelMonitoring.unknown': '알 수 없음',
  'modelMonitoring.unresolvedMember': '업스트림 ID 미확인',
  'modelMonitoring.ready': '준비 완료',
  'modelMonitoring.deploymentTotal': '배포 전체의 역할별 준비 상태',
  'modelMonitoring.expandAll': '모두 펼치기',
  'modelMonitoring.collapseAll': '모두 접기',
  'modelMonitoring.historyScope':
    '엔진 이력에는 서버에서 허용한 소스와 실행 세대만 포함됩니다.',
  'modelMonitoring.draining': '드레이닝 중',
  'modelMonitoring.inference': '추론',
  'modelMonitoring.restartCount': '재시작 횟수',
  'modelMonitoring.actions': '작업',
  'modelMonitoring.logs': '로그',
  'modelMonitoring.engineParameters': '엔진 매개변수',
  'modelMonitoring.roleConfiguration': '역할 설정',
  'modelMonitoring.roleDependencies': '의존하는 역할',
  'modelMonitoring.inherited': '상속',
  'modelMonitoring.revealSecretValue': '{key} 값 표시',
  'modelMonitoring.hideSecretValue': '{key} 값 숨기기',
  'modelMonitoring.section.llm': 'LLM 성능',
  'modelMonitoring.section.stages': '요청 및 단계별 지연 시간',
  'modelMonitoring.section.cache': '엔진 캐시',
  'modelMonitoring.section.pd': 'PD 진단',
  'modelMonitoring.section.gpu': 'GPU 모니터링',
  'modelMonitoring.section.host': '호스트 모니터링',
  'modelMonitoring.metric.ttft': '첫 토큰 지연 시간 · TTFT',
  'modelMonitoring.metric.tpot': '출력 토큰당 생성 시간 · TPOT',
  'modelMonitoring.metric.itl': '출력 토큰 간격 · ITL',
  'modelMonitoring.metric.e2e': '엔진 내부 요청 소요 시간',
  'modelMonitoring.metric.queue': '대기열 대기 시간',
  'modelMonitoring.metric.prefill': '프리필 시간',
  'modelMonitoring.metric.decode': '디코딩 시간',
  'modelMonitoring.metric.input_tokens': '입력 토큰',
  'modelMonitoring.metric.output_tokens': '출력 토큰',
  'modelMonitoring.metric.running_requests': '실행 중인 요청',
  'modelMonitoring.metric.waiting_requests': '대기 중인 요청',
  'modelMonitoring.metric.kv_usage': 'KV 캐시 사용률',
  'modelMonitoring.metric.kvMaximum': '엔진별 최대 KV 사용률',
  'modelMonitoring.metric.prefix_cache_hit_rate': '엔진 접두사 캐시 적중률',
  'modelMonitoring.metric.external_cache_hit_rate': '외부 캐시 적중률',
  'modelMonitoring.metric.pd_kv_transfer': 'KV 전송 시간',
  'modelMonitoring.metric.gpu_utilization': 'GPU 사용률',
  'modelMonitoring.metric.gpu_memory_used': 'GPU 메모리 사용량 / 총용량',
  'modelMonitoring.metric.gpu_memory_total': '총 GPU 메모리',
  'modelMonitoring.metric.gpu_power': 'GPU 소비 전력',
  'modelMonitoring.metric.gpu_temperature': 'GPU 온도',
  'modelMonitoring.metric.host_cpu': '호스트 CPU 사용률',
  'modelMonitoring.metric.host_memory_used': '호스트 메모리 사용량 / 총용량',
  'modelMonitoring.metric.host_memory_total': '호스트 메모리 총용량',
  'modelMonitoring.help.ttft':
    '요청이 엔진에 도착한 시점부터 첫 번째 출력 토큰을 반환할 때까지의 시간입니다. 개요에는 선택한 구간의 P99가 표시됩니다.',
  'modelMonitoring.help.tpot':
    '요청별로 첫 토큰 이후의 출력 토큰 하나를 생성하는 데 걸린 평균 시간입니다. 개요에는 이러한 요청별 평균의 P99가 표시됩니다.',
  'modelMonitoring.help.itl':
    '엔진에서 연속으로 발생하는 두 출력 이벤트 사이의 간격입니다. 배치 처리나 추측 디코딩 시에는 엔진의 집계 기준을 따릅니다. 요청별 평균을 사용하는 TPOT와 다릅니다. 개요에는 선택한 구간의 P99가 표시됩니다.',
  'modelMonitoring.state.available': '사용 가능',
  'modelMonitoring.state.no_data': '데이터 없음',
  'modelMonitoring.state.no_observations': '요청 표본 없음',
  'modelMonitoring.state.unsupported': '현재 이 지표는 제공되지 않습니다.',
  'modelMonitoring.state.not_applicable':
    '현재 역할 또는 범위에 적용되지 않는 지표입니다.',
  'modelMonitoring.runtime.unavailable':
    '현재 추론 성능 지표를 가져올 수 없습니다. 다시 시도하거나 모니터링 서비스를 확인하세요.',
  'modelMonitoring.state.query_error': '이 지표를 조회하지 못했습니다.',
  'modelMonitoring.state.restricted': '이 관측 데이터를 볼 권한이 없습니다.',
  'modelMonitoring.state.stale': '관측 데이터가 오래되었습니다.',
  'modelMonitoring.state.prometheus_unavailable':
    'Prometheus가 설정되지 않았거나 사용할 수 없습니다.',
  'modelMonitoring.state.query_failed': '이 지표를 조회하지 못했습니다.',
  'modelMonitoring.state.insufficient_phase_rate_window':
    '선택한 구간의 표본이 부족해 이동 구간 지표를 계산할 수 없습니다.',
  'modelMonitoring.state.no_samples': '데이터 없음',
  'modelMonitoring.state.zero_observations': '요청 표본 없음',
  'modelMonitoring.state.role_not_applicable':
    '선택한 역할에 적용되지 않는 지표입니다.',
  'modelMonitoring.state.metric_not_provided':
    '현재 엔진 또는 익스포터에서 이 지표를 제공하지 않습니다.',
  'modelMonitoring.state.source_identity_unresolved':
    '관측 데이터 소스의 ID가 확인되지 않았습니다.',
  'modelMonitoring.state.device_identity_unresolved':
    '장치 ID가 확인되지 않아 현재 이력을 조회할 수 없습니다.',
  'modelMonitoring.state.resource_not_visible':
    '연결된 리소스에 대한 모니터링 권한이 제한되어 있습니다.',
  'modelMonitoring.state.legacy_history_unavailable':
    '이 장치에는 아직 고정된 ID를 기준으로 수집된 이력이 없습니다.',
  'modelMonitoring.customTimeRange': '사용자 지정 시간 범위',
  'modelMonitoring.customRangeRequiresBackend':
    '사용자 지정 시간 범위를 사용하려면 백엔드를 업데이트하세요.',
  'modelMonitoring.queryRangeLimit':
    '한 번에 조회할 수 있는 범위: {minimum}~{maximum}',
  'modelMonitoring.retentionConfiguredTime':
    'Prometheus에 설정된 보존 기간: {duration}',
  'modelMonitoring.retentionUnknown': '보존 기간 알 수 없음',
  'modelMonitoring.retentionSizeBased': '스토리지 용량에 따라 제한됨',
  'modelMonitoring.retentionNotGuarantee':
    '보존 설정은 선택한 모델의 전체 기간에 표본이 존재함을 보장하지 않으며 조회 가능한 최초 시점을 나타내지도 않습니다.',
  'modelMonitoring.rangeCapabilityStale': '마지막으로 정상적으로 읽은 설정',
  'modelMonitoring.applyTimeRange': '시간 범위 적용',
  'modelMonitoring.rangeStart': '시작 시각',
  'modelMonitoring.rangeEnd': '종료 시각',
  'modelMonitoring.fixedRangeRefresh':
    '새로고침하면 고정된 이 구간을 다시 조회합니다. 시작과 종료 시각은 현재 시간에 따라 바뀌지 않습니다.',
  'modelMonitoring.historicalScopeNote':
    '추이와 통계에는 선택한 범위가 적용됩니다. 배포 상태와 리소스 스냅샷은 가장 최근에 보고된 값을 표시합니다.',
  'modelMonitoring.timeRangeError.missing': '시작과 종료 시각을 선택하세요.',
  'modelMonitoring.timeRangeError.invalid':
    '시작 시각은 종료 시각보다 빨라야 합니다.',
  'modelMonitoring.timeRangeError.future':
    '종료 시각은 현재 시각보다 늦을 수 없습니다.',
  'modelMonitoring.timeRangeError.tooShort':
    '조회 기간을 {minimum} 이상으로 설정하세요.',
  'modelMonitoring.timeRangeError.tooLong':
    '조회 기간을 {maximum} 이하로 설정하세요.',
  'modelMonitoring.selectedEnd': '선택한 종료 시각',
  'modelMonitoring.liveResourceSnapshot':
    '리소스 목록은 최근에 보고된 스냅샷을 표시합니다. 과거 구간을 선택해도 해당 시점의 상태로 바뀌지 않습니다.',
  'modelMonitoring.originalTime': '원본 시각',
  'modelMonitoring.segmentLoad': '목표 부하',
  'modelMonitoring.segmentMeasurement': '측정 지점',
  'modelMonitoring.segmentProgress':
    '지속 시간 {seconds}초 · 단계 진행률 {progress}%',
  'modelMonitoring.pd.scopeHelp':
    'P와 D는 역할별로 관측합니다. 서비스 진입점, 엔진 내부 및 커넥터의 시간 측정 범위는 서로 다릅니다.',
  'modelMonitoring.pd.performance': '서비스 품질 및 역할별 풀',
  'modelMonitoring.pd.serviceExperience': '서비스 진입점 관측',
  'modelMonitoring.pd.ingressTTFT': '서비스 첫 토큰 지연 시간',
  'modelMonitoring.pd.ingressE2E': '서비스 요청 소요 시간',
  'modelMonitoring.pd.ingressUnavailable':
    '서비스 진입점에서 아직 수집되지 않았습니다. 엔진 내부 지연 시간으로 대체하지 않습니다.',
  'modelMonitoring.pd.ingressHelp':
    '게이트웨이 진입점에서 관측하며 엔진 내부 및 벤치마크 클라이언트의 시간 측정과 독립적입니다. 현재 Higress는 누적 소요 시간과 요청 수만 제공해 Avg만 지원하며 P50/P95/P99 분포는 제공하지 않습니다. 배포 차트와 게이트웨이를 거친 벤치마크 차트에는 선택한 기간 동안 해당 배포의 전체 게이트웨이 트래픽이 표시됩니다. 다른 요청이 포함될 수 있고 P/D 역할별로 분리할 수 없습니다.',
  'modelMonitoring.pd.rolePools': 'P/D 실행 상태 비교',
  'modelMonitoring.pd.poolHelp':
    'Router 요청 속도, P 입력 처리량 및 D 출력 처리량을 함께 살펴본 후 각 역할의 대기열, 지연 시간, KV를 비교하세요. 지연 시간에는 공통으로 선택한 통곗값을 사용합니다. P/D 요청 수나 백분위수를 합산하지 않습니다.',
  'modelMonitoring.pd.poolView': '역할별 풀 보기',
  'modelMonitoring.pd.inputThroughput': '입력 처리량',
  'modelMonitoring.pd.outputThroughput': '출력 처리량',
  'modelMonitoring.pd.input': 'Prefill · 입력 처리량',
  'modelMonitoring.pd.output': 'Decode · 출력 처리량',
  'modelMonitoring.pd.pWaiting': 'Prefill · 대기 중인 요청',
  'modelMonitoring.pd.dWaiting': 'Decode · 대기 중인 요청',
  'modelMonitoring.pd.queuesHelp':
    '이 역할에서 실행 중이거나 대기 중인 요청만 집계합니다. 같은 사용자 요청이 P와 D에 차례로 나타날 수 있으므로 두 풀을 합산해 클라이언트 동시 요청 수로 사용하지 않습니다.',
  'modelMonitoring.pd.kvHelp':
    '각 선은 엔진 내부의 KV 풀 하나를 나타냅니다. 가득 찬 엔진이 평균에 가려지지 않도록 사용률이 가장 높은 풀을 확인하세요. P와 D의 백분율은 더하지 않습니다.',
  'modelMonitoring.pd.roleDetails': '캐시 관측',
  'modelMonitoring.pd.prefixHelp':
    '엔진 로컬 접두사 캐시의 조회와 적중을 나타냅니다. 원격 KV 전송 성공률과는 다릅니다.',
  'modelMonitoring.pd.poolCurrent': '역할별 현재 로컬 표본',
  'modelMonitoring.pd.rolePoolHelp':
    '준비 완료 수는 배포 상태에서 가져옵니다. Router 구성원의 상태는 별도로 관측합니다.',
  'modelMonitoring.pd.roleResponsibilities': '주요 역할',
  'modelMonitoring.pd.roleResources': '연결된 리소스',
  'modelMonitoring.pd.prefillResponsibility': '입력 처리 및 KV 생성',
  'modelMonitoring.pd.decodeResponsibility': 'KV 수신 및 출력 생성',
  'modelMonitoring.pd.routerResponsibility': '라우팅 및 요청 전달',
  'modelMonitoring.pd.handoff': 'KV 인계',
  'modelMonitoring.pd.handoffHelp':
    'PD 모드에 따라 커넥터가 관측하는 단계가 다릅니다. 각 소요 시간은 겹칠 수 있으므로 따로 확인하고 합산해 TTFT로 사용하지 마세요.',
  'modelMonitoring.pd.bootstrap': 'Bootstrap 핸드셰이크 시간',
  'modelMonitoring.pd.allocation': 'KV 수신용 메모리 할당 시간',
  'modelMonitoring.pd.bootstrapQueue': 'Bootstrap 대기 요청',
  'modelMonitoring.pd.inflightQueue': '인계 처리 중인 요청',
  'modelMonitoring.pd.preallocQueue': '사전 할당 대기 요청',
  'modelMonitoring.pd.handoffQueueHelp':
    '커넥터 수명 주기의 각 단계에서 사용하는 전용 대기열입니다. 일반 엔진 대기 요청과 구분합니다. 같은 요청이 여러 대기열을 거칠 수 있어 고유 사용자 요청 수로 합산하지 않습니다.',
  'modelMonitoring.pd.routerRequests': 'Router · 요청 속도',
  'modelMonitoring.pd.requestRate': '요청 속도',
  'modelMonitoring.pd.routerRequestHelp':
    'Router에서 관측한 값입니다. P와 D의 요청 수는 합산하지 않습니다.',
  'modelMonitoring.pd.routerDuration': '관측된 전달 소요 시간',
  'modelMonitoring.pd.routerDurationHelp':
    'Router가 보고한 요청 소요 시간에는 업스트림 실행 시간이 포함될 수 있습니다. 경로 결정에만 소요된 시간이 아니므로 엔진 지연 시간과 단순 합산할 수 없습니다.',
  'modelMonitoring.pd.tokenHelp':
    '입력 토큰은 P에서, 생성 토큰은 D에서 가져옵니다. 엔진이 처리한 토큰 수로, 클라이언트의 유효 처리량과는 다릅니다.',
  'modelMonitoring.pd.transferDuration': 'KV 전송 시간',
  'modelMonitoring.pd.transferPost': 'KV 전송 제출 시간',
  'modelMonitoring.pd.transferQueue': 'KV 전송 대기 요청',
  'modelMonitoring.pd.transferSize': 'KV 전송량',
  'modelMonitoring.pd.transferSpeed': '관측된 KV 전송 속도',
  'modelMonitoring.pd.tpotHelp':
    'D 측에서 완료된 요청별로 첫 토큰 이후 출력 토큰 하나당 걸린 평균 시간입니다. 지속적인 생성 속도를 확인하는 값으로 Decode 단계 전체 소요 시간과는 다릅니다. 집계 보기와 인스턴스별 보기 모두 공통으로 선택한 통곗값을 따르며 백분위수를 평균하거나 합산하지 않습니다.',
  'modelMonitoring.pd.itlHelp':
    'D 측 엔진의 연속된 두 출력 이벤트 사이의 간격입니다. 엔진의 배치 출력 기준에 따라 기록하며 생성 간격의 변동과 일시 정지를 확인하는 데 사용합니다. 클라이언트 전체 경로에서의 출력 간격이나 요청별 평균인 TPOT와 다릅니다.',
  'modelMonitoring.pd.externalCacheHelp':
    '이 역할의 엔진이 보고하는 외부 캐시 조회와 적중입니다. 로컬 접두사 캐시 적중이나 KV 커넥터의 전송 성공률과 다릅니다.',
  'modelMonitoring.trendStatisticsExplanation':
    'Avg는 유효한 요청 표본의 평균 소요 시간이고 P50, P95, P99는 히스토그램 버킷으로 추정한 지연 시간 백분위수입니다. 곡선의 각 점은 이동 구간을 사용하며 전체 실행이나 개별 벤치마크 단계의 통계와는 다릅니다. 서로 다른 인스턴스의 백분위수를 단순 평균하거나 더할 수 없습니다.',
  'modelMonitoring.trendWindow': '곡선의 이동 구간: ',
  'modelMonitoring.pd.roleInstances': '역할 및 인스턴스',
  'modelMonitoring.pd.engineObservation': '엔진 내부 관측',
  'modelMonitoring.pd.routerObservation': 'Router 관측',
  'modelMonitoring.pd.connectorObservation': '커넥터 관측',
  'modelMonitoring.pd.serviceObservation': '서비스 진입점 관측'
};
