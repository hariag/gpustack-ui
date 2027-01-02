export default {
  'inventorySummary.nfs': 'NFS',
  'inventorySummary.s3': 'S3',
  'inventorySummary.clusters': '전체 클러스터 수',
  'inventorySummary.workers': '전체 워커 노드 수',
  'inventorySummary.gpus': '전체 GPU 수',
  'inventorySummary.models': '모델 수',
  'inventorySummary.types': '인스턴스 유형',
  'inventorySummary.enabled': '활성화됨',
  'inventorySummary.accelerator': '가속기 지원',
  'inventorySummary.clustersUsed': '소속 클러스터',
  'inventorySummary.instances': '전체 인스턴스 수',
  'inventorySummary.ready': '준비 완료',
  'inventorySummary.waiting': '대기 중',
  'inventorySummary.stopped': '중지됨',
  'inventorySummary.volumes': '전체 스토리지 수',
  'inventorySummary.volumeTypes': '스토리지 유형',
  'inventorySummary.mounted': '마운트됨',
  'inventorySummary.templates': '인스턴스 템플릿',
  'inventorySummary.images': '이미지 종류',
  'inventorySummary.platforms': '하드웨어 플랫폼',
  'inventorySummary.hosts': '소속 워커 노드',
  'inventorySummary.memory': '총 GPU 메모리',
  'inventorySummary.modelTypes': 'GPU 모델',
  'inventorySummary.files': '모델 파일',
  'inventorySummary.size': '총 파일 크기',
  'inventorySummary.lora': 'LoRA 파일',
  'inventorySummary.page': '현재 페이지 · ',
  'inventorySummary.readyWorkers': '준비된 워커 노드',
  'inventorySummary.reportedGpu': '보고된 GPU',

  'resources.filter.label': '레이블로 필터링',
  'resources.filter.label.action': '{label} 레이블로 필터링',
  'resources.title': '리소스',
  'resources.nodes': '워커 노드',
  'resources.container': '컨테이너',
  'resources.button.create': '노드 추가',
  'resources.button.edit': '워커 노드 편집',
  'resources.button.edittags': '레이블 편집',
  'resources.button.update': '레이블 업데이트',
  'resources.table.labels': '레이블',
  'resources.table.hostname': '호스트 이름',
  'resources.table.key.tips': '동일한 키가 이미 있습니다.',
  'resources.form.label': '레이블',
  'resources.form.advanced': '고급',
  'resources.form.enablePartialOffload': 'CPU 오프로드 허용',
  'resources.form.placementStrategy': '배치 전략',
  'resources.form.workerSelector': '노드 선택기',
  'resources.form.enableDistributedInferenceAcrossWorkers':
    '노드 간 분산 추론 허용',
  'resources.form.spread.tips':
    '클러스터 리소스를 모든 워커 노드에 비교적 고르게 분배합니다. 개별 노드에서는 리소스 단편화가 증가할 수 있습니다.',
  'resources.form.binpack.tips':
    '클러스터 전체의 리소스 활용도를 우선시하여 GPU와 워커 노드의 리소스 단편화를 줄입니다.',
  'resources.form.workerSelector.description':
    '모델 인스턴스를 배포할 때 미리 정의한 레이블을 기준으로 가장 적합한 워커 노드를 선택합니다.',
  'resources.table.ip': 'IP',
  'resources.table.cpu': 'CPU',
  'resources.table.memory': '메모리',
  'resources.table.gpu': 'GPU',
  'resources.table.disk': '디스크',
  'resources.table.vram': 'GPU 메모리',
  'resources.table.index': '번호',
  'resources.table.gpuIndex': '카드 번호',
  'resources.table.workername': '워커 노드 이름',
  'resources.table.vendor': '제조사',
  'resources.table.temperature': '온도',
  'resources.table.core': '코어 수',
  'resources.table.utilization': '사용률',
  'resources.table.gpuutilization': 'GPU 사용률',
  'resources.gpu.all': '모든 GPU',
  'resources.worker.topology': '워커 노드 및 GPU 토폴로지',
  'resources.worker.interconnect': '상호 연결 토폴로지',
  'resources.table.deviceAverage': '평균',
  'resources.table.vramutilization': 'GPU 메모리 사용률',
  'resources.table.total': '합계',
  'resources.table.used': '사용 중',
  'resources.table.allocated': '할당됨',
  'resources.table.vramallocated': '할당된 GPU 메모리',
  'resources.table.allocatable': '할당 가능',
  'resources.table.systemReserved': '시스템 예약',
  'resources.gpu.allocation.view':
    'GPU {index}의 VRAM 할당 보기({percent}% 할당됨)',
  'resources.gpu.allocation.tips':
    '할당된 VRAM은 스케줄러가 모델 인스턴스용으로 예약한 메모리입니다. 실제 사용량과 다를 수 있습니다.',
  'resources.gpu.allocation.empty':
    '이 GPU의 VRAM을 사용하는 모델 인스턴스가 없습니다.',
  'resources.gpu.allocation.hidden': '조회 권한이 없는 인스턴스',
  'resources.gpu.allocation.failed': 'VRAM 할당 정보를 불러오지 못했습니다.',
  'resources.table.wokers': '워커 노드',
  'resources.worker.linuxormaxos': 'Linux 또는 macOS',
  'resources.table.unified': '통합 메모리',
  'resources.worker.add.step1':
    '토큰 가져오기<span class="note-text">(서버에서 실행)</span>',
  'resources.worker.add.step2': '워커 노드 등록',
  'resources.worker.add.step2.tips': '(추가할 워커 노드에서 실행하세요.)',
  'resources.worker.add.step3':
    '등록한 후 워커 노드 목록을 새로 고치면 새 노드가 표시됩니다.',
  'resources.worker.container.supported':
    'macOS와 Windows는 지원되지 않습니다.',
  'resources.worker.current.version': '현재 버전은 {version}입니다.',
  'resources.worker.driver.install':
    'TokenFlash 설치 전에 필요한 드라이버와 라이브러리를 설치하세요. <a href="https://www.fanttec.com/" target="_blank" rel="noopener noreferrer">范特科技 공식 웹사이트</a>',
  'resources.worker.select.command':
    '레이블을 선택해 명령을 생성한 후 복사 버튼으로 복사하세요.',
  'resources.worker.script.install': '스크립트로 설치',
  'resources.worker.container.install': '컨테이너로 설치(Linux만 지원)',
  'resources.worker.cann.tips':
    '마운트할 NPU 인덱스에 맞게 <span class="bold-text">--device /dev/davinci{index}</span>를 설정하세요. 예를 들어 NPU 0과 1을 마운트하려면 <span class="bold-text">--device /dev/davinci0 --device /dev/davinci1</span>을 추가하세요.',
  'resources.modelfiles.form.path': '저장 경로',
  'resources.modelfiles.modelfile': '모델 파일',
  'resources.modelfiles.download': '모델 파일 추가',
  'resources.modelfiles.size': '파일 크기',
  'resources.modelfiles.selecttarget': '저장 위치 선택',
  'resources.modelfiles.form.localdir': '로컬 디렉터리',
  'resources.modelfiles.form.localdir.tips':
    '기본 저장 디렉터리는 <span class="desc-block">/var/lib/tokenflash/cache</span>입니다. <span class="desc-block">--cache-dir</span>(우선 적용) 또는 <span class="desc-block">--data-dir</span>로 디렉터리를 지정할 수 있습니다.',
  'resources.modelfiles.retry.download': '다시 다운로드',
  'resources.modelfiles.storagePath.holder':
    '다운로드가 완료될 때까지 기다리는 중…',
  'resources.filter.worker': '워커 노드로 필터링',
  'resources.filter.source': '출처로 필터링',
  'resources.filter.status': '상태로 필터링',
  'resources.modelfiles.delete.tips': '디스크의 파일도 삭제',
  'resources.modelfiles.delete.disabled.tips':
    '로컬 경로 또는 사용자 지정 로컬 디렉터리에 있는 모델 파일은 디스크에서 삭제할 수 없습니다.',
  'resources.modelfiles.delete.mixed.tips':
    '로컬 경로 또는 사용자 지정 로컬 디렉터리에 있는 모델 파일은 기록만 삭제됩니다. 디스크의 파일은 유지됩니다.',
  'resources.modelfiles.copy.tips': '전체 경로 복사',
  'resources.filter.path': '경로 검색',
  'resources.register.worker.step1':
    '앱 메뉴에서 <span class="bold-text">토큰 복사</span>를 클릭하세요.',
  'resources.register.worker.step2':
    '앱 메뉴에서 <span class="bold-text">빠른 설정</span>을 클릭하세요.',
  'resources.register.worker.step3':
    '<span class="bold-text">일반</span> 탭을 클릭하세요.',
  'resources.register.worker.step4':
    '서비스 역할로 <span class="bold-text">워커 노드</span>를 선택하세요.',
  'resources.register.worker.step5':
    '<span class="bold-text">Server URL</span>에 {url}을 입력하세요.',
  'resources.register.worker.step6':
    '<span class="bold-text">토큰</span>을 붙여 넣으세요.',
  'resources.register.worker.step7':
    '<span class="bold-text">다시 시작</span>을 클릭하여 설정을 적용하세요.',
  'resources.register.install.title': '{os}에 TokenFlash 설치',
  'resources.register.download':
    '<a href={url} target="_blank">설치 패키지</a>를 다운로드하여 설치하세요. {versions}만 지원됩니다.',
  'resource.register.maos.support': 'Apple M 시리즈 칩, macOS 14 이상',
  'resource.register.windows.support': 'Windows 10, Windows 11',
  'resources.model.instance': '모델 인스턴스',
  'resources.worker.download.privatekey': '개인 키 다운로드',
  'resources.worker.ssh.view': 'SSH 접속 정보 보기',
  'resources.worker.ssh.title': 'SSH 접속 정보',
  'resources.worker.ssh.host': '호스트',
  'resources.worker.ssh.port': '포트',
  'resources.worker.ssh.command': '접속 명령',
  'resources.worker.ssh.privatekey': '개인 키',
  'resources.worker.ssh.pending': '현재 사용할 수 없음',
  'resources.worker.ssh.tip':
    '이 워커 노드의 개인 키로 로그인합니다. 개인 키를 다운로드하고 파일에 chmod 600을 적용한 후 연결하세요.',
  'resources.worker': '워커 노드',
  'resources.worker.kvTransferInterface': 'KV 전송용 네트워크 카드',
  'resources.worker.kvTransferInterface.placeholder':
    '예: ens5f0 또는 mlx5_2:1',
  'resources.worker.kvTransferInterface.inherit':
    '기본 제공되는 vLLM NIXL 및 SGLang NIXL 배포에 적용됩니다. 비워 두면 워커 노드 시작 설정이나 클러스터 기본값을 사용합니다.',
  'resources.modelfiles.form.exsting': '다운로드됨',
  'resources.modelfiles.form.added': '추가됨',
  'resources.modelfiles.form.isLora': 'LoRA 여부',
  'resources.modelfiles.deploy.workerNotFound':
    '이 모델 파일이 있는 워커 노드를 찾을 수 없습니다. 페이지를 새로 고친 후 다시 시도하세요.',
  'resources.modelfiles.deploy.clusterNotFound':
    '이 모델 파일이 속한 클러스터에는 현재 배포할 수 없습니다. 페이지를 새로 고친 후 다시 시도하세요.',
  'resources.modelfiles.deploy.workerLoadFailed':
    '이 모델 파일의 워커 노드 및 클러스터 정보를 불러오지 못했습니다. 다시 시도하세요.',
  'resources.worker.maintenance.title': '시스템 유지보수',
  'resources.worker.maintenance.enable': '유지보수 모드 시작',
  'resources.worker.maintenance.disable': '유지보수 모드 종료',
  'resources.worker.maintenance.remark': '비고',
  'resources.worker.maintenance.remark.rules': '유지보수 메모를 입력하세요.',
  'resources.worker.maintenance.tips':
    '유지보수 모드에서는 이 워커 노드에 새 모델 인스턴스 배포 작업을 할당하지 않습니다. 실행 중인 인스턴스에는 영향이 없습니다.',
  'resources.worker.noCluster.tips':
    '사용 가능한 클러스터가 없습니다. 워커 노드를 추가하기 전에 클러스터를 만드세요.',
  'resources.metrics.details': '모니터링',
  'resoureces.worker.upgrade.tips':
    '워커 노드와 TokenFlash 서버의 버전이 다릅니다. 두 버전을 일치시키세요.',
  'resources.worker.version': '워커 노드 버전: {version}',
  'resources.server.version': '서버 버전: {version}',
  'resources.worker.currentVersion': '현재 버전: {version}',
  'resources.worker.targetVersion': '대상 버전: {version}',
  'resources.driver.version': '드라이버 버전: {version}',
  'resources.worker.setLabels': '레이블 설정',
  'resources.worker.setLabels.count': '워커 노드 {count}대 선택됨',
  'resources.worker.setLabels.hint':
    '선택한 모든 워커 노드에 새 레이블을 추가하고 이름이 같은 레이블의 값을 업데이트합니다. 다른 레이블은 유지됩니다. 삭제하려면 워커 노드를 개별적으로 편집하세요.',
  'resources.worker.maintenance.tag': '유지보수 중',
  'resources.gpu.edit': 'GPU 편집',
  'resources.gpu.maintenance.title': 'GPU 유지보수',
  'resources.gpu.maintenance.tips':
    '유지보수 모드에서는 이 GPU에 새 모델 배포 작업을 할당하지 않습니다. 같은 워커 노드의 다른 정상 GPU와 실행 중인 인스턴스에는 영향이 없습니다.',
  'resources.gpu.setLabels': '레이블 설정',
  'resources.gpu.setLabels.count': 'GPU {count}개 선택됨',
  'resources.gpu.setLabels.hint':
    '선택한 모든 GPU에 새 레이블을 추가하고 이름이 같은 레이블의 값을 업데이트합니다. 다른 레이블은 유지됩니다. 삭제하려면 GPU를 개별적으로 편집하세요.',
  'resources.gpu.filter.maintenance': '유지보수 상태로 필터링',
  'resources.gpu.filter.maintenance.enabled': '유지보수 중',
  'resources.gpu.filter.maintenance.disabled': '스케줄링 가능',
  'resources.form.gpuLabelSelector': 'GPU 레이블 선택기',
  'resources.form.gpuLabelSelector.description':
    '지정한 GPU 레이블을 모두 충족하는 GPU에 모델 인스턴스를 배치합니다. GPU 레이블과 워커 노드 레이블은 서로 독립적입니다.'
};
