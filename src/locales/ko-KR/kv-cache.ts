export default {
  'kvCache.check.recreate.insufficientRam':
    '현재 리소스 상태에서 노드 {worker}에 다시 만들려면 {required}GiB가 필요하나 {available}GiB만 할당할 수 있습니다. 리소스를 확보하거나 설정을 변경하세요.',
  'kvCache.check.recreate.unavailable':
    '다시 만드는 데 필요한 리소스 정보를 가져올 수 없습니다.',
  'kvCache.title': '캐시 서비스',
  'kvCache.source.manage': '공급자 관리',
  'kvCache.source.builtin':
    '현재 버전에 포함된 캐시 공급자와 설치된 확장 기능에서 제공하는 캐시 공급자입니다.',
  'kvCache.button.add': '캐시 서비스 추가',
  'kvCache.providerSelect.title': '공급자 선택',
  'kvCache.provider.source.builtin': '내장',
  'kvCache.provider.source.community': '커뮤니티',
  'kvCache.provider.source.partner': 'TokenFlash 인증 파트너',
  'kvCache.button.viewLogs': '로그 보기',
  'kvCache.edit.recreate.tips':
    '인스턴스를 삭제하고 다시 만든 후에 설정이 적용됩니다.',
  'kvCache.table.provider': '공급자',
  'kvCache.table.worker': '워커 노드',
  'kvCache.form.provider': '공급자',
  'kvCache.form.cluster.tips':
    'GPU 서비스 유형의 클러스터는 캐시 가속을 지원하지 않습니다.',
  'kvCache.form.version': '버전',
  'kvCache.form.version.custom': '직접 설정',
  'kvCache.form.image': '컨테이너 이미지',
  'kvCache.check.ok.perNode':
    '리소스가 충분합니다. 노드 {count}대에 인스턴스를 하나씩 배포합니다.',
  'kvCache.check.ok.singleton':
    '리소스가 충분합니다. 노드 {worker}에 인스턴스를 배포합니다.',
  'kvCache.check.noWorkers': '선택기와 일치하는 노드가 없습니다.',
  'kvCache.check.noReadyWorkers':
    '현재 클러스터에 준비된 노드가 없습니다. 다른 클러스터를 선택하거나 노드 상태를 확인하세요.',
  'kvCache.check.noReadyTargets':
    '선택한 노드 및 레이블 조건에 맞는 준비된 노드가 없습니다. 선택 조건을 변경하거나 노드 상태를 확인하세요.',
  'kvCache.check.workersLoading':
    '노드 상태를 불러오고 있습니다. 잠시 후 배포하세요.',
  'kvCache.check.workersUnavailable':
    '노드 상태를 불러올 수 없습니다. 클러스터를 다시 선택해 상태를 확인한 후 배포하세요.',
  'kvCache.check.ok.store':
    '배포 가능: 조건에 맞는 노드에 각각 {size}GiB인 스토어 복제본 {replicas}개를 배포할 수 있는 메모리가 있습니다.',
  'kvCache.check.store.insufficientWorkers':
    '조건에 맞는 노드가 {count}대뿐입니다. 스토어 복제본은 {replicas}개가 필요합니다.',
  'kvCache.check.store.exceedsFree':
    '조건에 맞는 노드 중 여유 메모리가 {size}GiB 이상인 노드는 {count}대뿐입니다. 복제본은 {replicas}개가 필요합니다.',
  'kvCache.check.unsupportedAccel':
    '대상 워커 노드 {total}대 중 {count}대의 가속기({backends})가 이 버전에서 지원되지 않습니다. 해당 노드에서는 인스턴스를 시작할 수 없습니다.',
  'kvCache.check.noCpuImage':
    '대상 워커 노드 {total}대 중 {count}대에 가속기가 없습니다. 이 버전에는 가속기 없이 실행할 수 있는 이미지가 없어 해당 노드에서는 인스턴스를 시작할 수 없습니다.',
  'kvCache.form.ramSize.exceedsTotal':
    '노드 {worker}의 메모리 상한({total}GiB)을 초과합니다.',
  'kvCache.form.ramSize.exceedsFree':
    '노드 {worker}의 현재 가용 메모리({free}GiB)를 초과합니다. 메모리 부족(OOM)으로 캐시 서비스가 종료될 수 있습니다.',
  'kvCache.form.workerSelector': '노드 레이블 선택기',
  'kvCache.form.worker.autoTips':
    '선택 사항입니다. 비워 두면 스케줄러가 인스턴스를 자동으로 배치합니다.',
  'kvCache.form.workerSelector.scopeTips':
    '모든 레이블과 일치하는 노드에만 인스턴스를 배치합니다. 비워 두면 노드를 제한하지 않습니다.',
  'kvCache.form.workerSelector.tips':
    '모든 레이블과 일치하는 각 노드에서 인스턴스를 하나씩 실행합니다. 비워 두면 모든 노드에 적용됩니다.',
  'kvCache.form.managementUrl': '관리 URL',
  'kvCache.form.managementUrl.tips':
    '캐시 엔진에서 제공하는 관리 화면 링크입니다. 서비스 이름 옆에 표시됩니다.',
  'kvCache.form.managementUrl.invalid':
    '올바른 HTTP 또는 HTTPS 주소를 입력하세요.',
  'kvCache.button.management': '관리 URL',
  'kvCache.form.advanced': '고급 설정',
  'kvCache.form.parameters': '매개변수',
  'kvCache.form.parameters.noComponent':
    '위 설정에서 이 공급자의 모든 구성 요소가 비활성화되어 매개변수를 전달할 대상이 없습니다.',
  'kvCache.form.env': '환경 변수',
  'kvCache.form.env.componentTips': '서비스의 모든 구성 요소에 적용됩니다.',
  'kvCache.form.l2Backend': 'L2 스토리지 백엔드',
  'kvCache.form.l2Backend.add': '백엔드 추가',
  'kvCache.form.l2Backend.backend': '백엔드',
  'kvCache.form.l2Backend.type': '유형',
  'kvCache.form.l2Backend.customOptions': '사용자 지정 설정',
  'kvCache.form.l2Backend.tips':
    'KV 캐시를 용량이 더 큰 2차 스토리지로 옮깁니다. 읽기는 목록의 첫 번째 백엔드부터 순서대로 시도하고 쓰기는 모든 백엔드에 수행합니다.',
  'kvCache.detail.overview': '개요',
  'kvCache.detail.perWorker': '노드당',
  'kvCache.detail.capacity': '용량',
  'kvCache.detail.instances': '인스턴스',
  'kvCache.edit.title': '{name} 편집',
  'kvCache.instances.loadFailed':
    '인스턴스를 불러오지 못했습니다. 자동으로 다시 시도합니다.',
  'kvCache.instances.empty': '인스턴스 없음',
  'kvCache.detail.monitoring': '모니터링',
  'kvCache.detail.hitRate': '적중률',
  'kvCache.detail.externalHitRate': '외부 캐시 적중률',
  'kvCache.detail.usage': 'L1 캐시 사용량',
  'kvCache.detail.l2Usage': 'L2 캐시 사용량',
  'kvCache.detail.lookupTraffic': '조회 트래픽',
  'kvCache.detail.usageRatio': 'L1 사용률',
  'kvCache.detail.throughput': '처리량',
  'kvCache.detail.noMetrics': '모니터링 데이터 없음',
  'kvCache.detail.metricsUnavailable': '모니터링 데이터 사용 불가',
  'kvCache.detail.aggregated': '집계',
  'kvCache.detail.perInstance': '인스턴스별',
  'kvCache.detail.hitTokens': '적중 토큰 수',
  'kvCache.detail.hitTokens.tips':
    '선택한 기간에 공유 캐시에서 적중한 토큰 수입니다. 추론 엔진이 보고한 값입니다.',
  'kvCache.detail.queriedTokens': '조회 토큰 수',
  'kvCache.detail.queriedTokens.tips':
    '선택한 기간에 공유 캐시에 조회를 요청한 토큰 수입니다. 추론 엔진이 보고한 값입니다.',
  'kvCache.detail.hitRate.engineTips':
    '선택한 기간에 추론 엔진이 직접 집계한 외부 캐시 적중 횟수입니다. 현재 vLLM만 이 값을 제공하며 다른 백엔드는 -로 표시됩니다.',
  'kvCache.detail.view': '보기',
  'kvCache.detail.modelInstances': '연결된 모델 인스턴스'
};
