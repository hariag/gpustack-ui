export default {
  'models.recipe.contribute.action': '커뮤니티 레시피 기여',
  'models.recipe.contribute.title': 'TokenFlash 레시피 공유',
  'models.recipe.contribute.export':
    '공유할 설정을 선택하고 ‘YAML 내보내기’를 클릭하세요.',
  'models.recipe.contribute.review':
    '파일을 검토하고 인증 정보, 비공개 모델 이름, 로컬 경로, 내부 네트워크 주소를 삭제하세요.',
  'models.recipe.contribute.paste':
    '하드웨어 환경, 소프트웨어 버전, 테스트 결과를 준비한 후 공식 웹사이트를 통해 范特科技에 문의하세요.',
  'models.recipe.contribute.notice':
    '공식 웹사이트만 열립니다. 파일이나 설정은 업로드되지 않습니다.',
  'models.recipe.contribute.create': '范特科技 공식 사이트 방문',
  'models.recipe.title': '레시피',
  'models.recipe.identifying': '배포 레시피 확인 중…',
  'models.recipe.waiting.model': '모델을 선택하면 배포 레시피를 검색합니다.',
  'models.recipe.waiting.path':
    '모델 경로를 입력하면 배포 레시피를 검색합니다.',
  'models.recipe.none': '이 모델의 배포 레시피를 찾을 수 없습니다.',
  'models.recipe.search': '배포 레시피 검색',
  'models.recipe.backend': '추론 백엔드',
  'models.recipe.noVariants': '이 모델 가중치에 맞는 설정이 없습니다.',
  'models.recipe.fit.matched': '클러스터와 일치',
  'models.recipe.fit.matched.tips':
    '배포할 수 있으며 클러스터가 이 설정에 명시된 하드웨어 요구 사항을 충족합니다.',
  'models.recipe.fit.compatible': '배포 가능',
  'models.recipe.fit.compatible.tips':
    '배포할 수 있지만 클러스터의 하드웨어가 이 설정에 명시된 범위에 포함되지 않습니다.',
  'models.recipe.fit.incompatible': '배포 불가',
  'models.recipe.fit.incompatible.tips': '이 클러스터에는 배포할 수 없습니다.',
  'models.recipe.verification.upstream-verified': '업스트림 검증 완료',
  'models.recipe.verification.upstream-supported': '업스트림 지원',
  'models.recipe.verification.upstream-provided': '업스트림 제공',
  'models.recipe.verification.tokenflash-verified': 'TokenFlash 검증 완료',
  'models.recipe.verification.upstream-verified.by': '{upstream} 검증 완료',
  'models.recipe.verification.upstream-supported.by': '{upstream} 지원',
  'models.recipe.verification.upstream-provided.by': '{upstream} 제공',
  'models.recipe.features': '기능',
  'models.recipe.notes': '유의 사항',
  'models.recipe.apply': '적용',
  'models.recipe.from': '출처: {source}',
  'models.recipe.evaluating': '클러스터 하드웨어 평가 중…',
  'models.recipe.gpus': '{label} × {count}',
  'models.recipe.verification.custom-provided': '사용자 지정',
  'models.recipe.anyHardware': '하드웨어 제한 없음',
  'models.recipe.hardware': '하드웨어',
  'models.recipe.checkpoint': '변형 버전',
  'models.recipe.strategy': '배포 전략',
  'models.recipe.parallel.single': '단일 GPU',
  'models.recipe.parallel.multiStage': '다단계 배포',
  'models.recipe.parallel.tensor': '텐서 병렬 처리',
  'models.recipe.parallel.pipeline': '파이프라인 병렬 처리',
  'models.recipe.parallel.data': '데이터 병렬 처리',
  'models.recipe.parallel.prefillContext': '프리필 컨텍스트 병렬 처리',
  'models.recipe.parallel.dataAttention': '어텐션 데이터 병렬 처리',
  'models.recipe.parallel.expert': '전문가 병렬 처리',
  'models.recipe.advanced': '고급',
  'models.recipe.advanced.tips': '성능 튜닝',
  'models.recipe.advanced.batchedTokens':
    '배치당 토큰 한도를 조절합니다. 일반적으로 8192로 설정하면 균형을 맞출 수 있습니다.',
  'models.recipe.advanced.numSeqs':
    '배치당 최대 동시 시퀀스 수입니다. 낮추면 지연 시간 단축에, 높이면 처리량 향상에 유리합니다.',
  'models.recipe.advanced.memoryUtilization':
    'KV 캐시에 GPU 메모리를 더 할당합니다. GPU를 공유하는 경우 주의하세요.',
  'models.recipe.advanced.modelLen':
    'KV 캐시 용량에 맞춰 컨텍스트 길이를 자동으로 결정합니다.',
  'models.recipe.preview.empty': '추가 매개변수 없음',
  'models.recipe.preview.router': 'TokenFlash에서 관리',
  'models.recipe.orientation.latency': '지연 시간 우선',
  'models.recipe.orientation.throughput': '처리량 우선',
  'models.recipe.orientation.balanced': '균형',
  'models.recipe.orientation.production': '운영 환경용',
  'models.recipe.orientation.balanced.tips':
    '선택하기 어렵다면 먼저 균형 모드를 사용해 보세요. 개별 응답 속도와 동시 요청 처리 수 사이의 균형을 맞춥니다.',
  'models.recipe.orientation.latency.tips':
    '실시간 채팅이나 코드 자동 완성에 적합합니다. 사용자가 적을 때 각 요청에 빠르게 응답하는 데 중점을 둡니다.',
  'models.recipe.orientation.throughput.tips':
    '일괄 처리 또는 여러 사용자의 동시 이용에 적합합니다. 초당 전체 처리량을 높이는 대신 개별 요청의 대기 시간이 길어질 수 있습니다.',
  'models.recipe.orientation.production.tips':
    '높은 부하가 지속되는 온라인 서비스에 적합합니다. 입력 처리와 응답 생성에 서로 다른 GPU를 사용하므로 두 작업에 각각 리소스를 확보해야 합니다.',
  'models.recipe.orientation.standard.tips':
    '모델 카탈로그의 기본 설정을 사용합니다. 특정 성능 목표에 맞게 조정하지 않습니다.',
  'models.recipe.none.manual':
    '이 모델에는 배포 레시피가 없습니다. 아래에서 직접 설정하세요.',
  'models.recipe.anyCard': 'GPU 모델 제한 없음',
  'models.recipe.needsVendor':
    '{vendor} GPU가 필요하지만 이 클러스터에 없습니다.',
  'models.recipe.none.fit': '이 클러스터에 적합한 배포 레시피가 없습니다.',
  'models.recipe.needsModelScope':
    '이 설정으로 시작할 때 다운로드해야 하는 모델 {repos}에 해당하는 항목이 ModelScope에 없습니다.',
  'models.recipe.needsMemory':
    '이 설정에는 약 {required}GiB의 GPU 메모리가 필요합니다. 클러스터의 단일 워커 노드에서 제공할 수 있는 최대 GPU 메모리는 {available}GiB입니다.',
  'models.recipe.needsVersion':
    '{backend} {version} 버전이 필요하지만 클러스터에 해당 버전이 없습니다.',
  'models.recipe.needsAnyVersion':
    '클러스터에서 사용 가능한 {backend} 버전이 없습니다.',
  'models.recipe.offHardware':
    '클러스터에 {hardware} 하드웨어가 있는 워커 노드가 없습니다. 이 배포 구성은 해당 레시피로 검증되지 않았습니다.',
  'models.recipe.gpusOnWorkers': '워커 노드 {workers}개 × {label} × {count}',
  'models.recipe.needsWorkers':
    '워커 노드가 {required}개 필요하지만 클러스터에서 이 GPU를 갖춘 노드는 {available}개뿐입니다.',
  'models.recipe.needsGpusOnWorker':
    '워커 노드 하나에 이 GPU가 {gpus}개 필요하지만 클러스터에 해당 노드가 없습니다.',
  'models.recipe.needsGpusOnWorkers':
    '워커 노드 {required}개에 각각 이 GPU가 {gpus}개씩 필요하지만 클러스터에 해당 노드는 {available}개뿐입니다.',
  'models.recipe.needsMemoryWorkers':
    '이 설정에는 약 {required}GiB의 GPU 메모리가 필요합니다. 클러스터의 워커 노드 {workers}개에서 제공할 수 있는 GPU 메모리는 총 {available}GiB입니다.',
  'models.recipe.needsMemoryForGpus':
    '이 설정에는 약 {required}GiB의 GPU 메모리가 필요합니다. 워커 노드 하나에서 GPU {gpus}개를 사용할 때 클러스터가 제공할 수 있는 최대 GPU 메모리는 {available}GiB입니다.',
  'models.recipe.needsMemoryForGpusOnWorkers':
    '이 설정에는 약 {required}GiB의 GPU 메모리가 필요합니다. 워커 노드 {workers}개에서 각각 GPU {gpus}개를 사용할 때 제공할 수 있는 최대 GPU 메모리는 총 {available}GiB입니다.',
  'models.recipe.offHardwareWorkers':
    '클러스터에서 {hardware} 하드웨어가 있는 워커 노드가 {workers}개 미만입니다. 이 배포 구성은 해당 레시피로 검증되지 않았습니다.',
  'models.catalog.view.models': '모델',
  'models.catalog.view.recipes': '레시피',
  'models.recipe.manage.model': '모델',
  'models.recipe.manage.modelName': '모델 이름',
  'models.recipe.manage.modelNameTips':
    '기존 모델 이름을 입력하면 해당 모델에 설정이 추가되고 새 이름을 입력하면 새 모델로 등록됩니다. 새 모델은 레시피에만 표시됩니다. 모델 카탈로그에도 표시하려면 카탈로그 소스에서 모델을 추가하세요. 이 버전이 이미 포함된 모델은 자동으로 입력되며, 미세 조정 전의 원본 모델처럼 구조가 같은 모델은 후보로 표시됩니다.',
  'models.recipe.manage.alike': '동일한 구조',
  'models.recipe.manage.localPathTips':
    '서버 또는 워커의 모델 디렉터리입니다. 저장할 때 모델 저장소에 접속하지 않고 이 디렉터리의 config.json을 읽어 모델을 식별합니다. 오프라인 환경에서 로컬 경로로 배포해도 같은 모델로 인식합니다.',
  'models.recipe.manage.nameTaken':
    '이 레시피에 같은 이름의 설정이 이미 있습니다.',
  'models.recipe.manage.displayName': '표시 이름',
  'models.recipe.manage.nameTips':
    '아래에서 선택한 모델 버전, 하드웨어, 백엔드로 접두사가 생성됩니다. 뒤에 이름을 입력해 구분하세요.',
  'models.recipe.manage.namePlaceholder': '이름(예: long-context)',
  'models.recipe.manage.version': '버전 요구 사항',
  'models.recipe.manage.version.any': '모든 버전',
  'models.recipe.manage.version.atLeast': '이상',
  'models.recipe.manage.version.exactly': '일치',
  'models.recipe.manage.card': 'GPU 지정',
  'models.recipe.manage.vendor': 'GPU 제조사',
  'models.recipe.manage.gpuModel': 'GPU 모델',
  'models.recipe.manage.gpuModelPlaceholder': 'GPU 모델 선택 또는 입력',
  'models.recipe.manage.gpuModelTips':
    '공급업체 이름을 제외한 GPU 모델명입니다. H200은 H200 NVL 및 H200-SXM과 일치하지만 H20과는 일치하지 않습니다.',
  'models.recipe.manage.gpuCount': '워커 노드당 GPU 수',
  'models.recipe.manage.workerCount': '노드 수',
  'models.recipe.manage.features': '기본으로 활성화되는 기능',
  'models.recipe.manage.pdFailed': '분리 배포 옵션을 불러오지 못했습니다.',
  'models.recipe.manage.pdMode': '전송 방식',
  'models.recipe.manage.disaggregation': 'P/D 및 E/P/D 분리 배포',
  'models.recipe.manage.readyAll': '모든 복제본이 준비될 때까지 대기',
  'models.recipe.manage.recompute': 'KV 캐시를 불러오지 못하면 다시 계산',
  'models.recipe.manage.pdTips':
    '각 엔진 역할은 위의 공통 설정에 역할별 매개변수와 환경 변수를 추가해 사용합니다. 추측 디코딩은 Prefill과 Decode에만 적용됩니다. Router와 KV Conductor는 별도 설정을 사용합니다.',
  'models.recipe.manage.new': '레시피 추가',
  'models.recipe.manage.add': '{name}에 구성 추가',
  'models.recipe.manage.copy': '구성 복제',
  'models.recipe.manage.edit': '구성 편집',
  'models.recipe.manage.delete': '구성 삭제',
  'models.recipe.manage.delete.confirm': '{name} 구성을 삭제하시겠습니까?',
  'models.recipe.manage.addAction': '구성 추가',
  'models.recipe.manage.verification': '검증',
  'models.recipe.manage.sourceColumn': '소스',
  'models.recipe.manage.filter.all': '모든 소스',
  'models.recipe.manage.community': '커뮤니티',
  'models.recipe.manage.source.custom': '직접 설정',
  'models.recipe.manage.source.tokenflash-catalog': 'TokenFlash 모델 카탈로그',
  'models.recipe.manage.source.custom-catalog': '사용자 지정 모델 카탈로그',
  'models.recipe.manage.noCard':
    '이 레시피의 모델이 카탈로그에 없어 여기에서 배포할 수 없습니다.',
  'models.recipe.manage.includeEnv': '배포 환경 변수 가져오기',
  'models.recipe.manage.loadFailed': '배포 레시피를 불러오지 못했습니다.',
  'models.recipe.manage.changed':
    '구성이 변경되었습니다. 새로 고친 목록을 확인하세요.',
  'models.recipe.manage.platform': '모든 조직',
  'models.recipe.manage.visibility':
    '이 레시피의 공개 범위는 {scope}입니다. 저장하기 전에 시작 매개변수와 환경 변수에 인증 정보가 포함되어 있지 않은지 확인하세요.',
  'models.recipe.manage.omittedRoleSettings':
    '레시피에는 사용자 지정 이미지, 시작 명령, 마운트, 스케줄링 규칙, 공유 캐시 서비스가 포함되지 않습니다. 저장하기 전에 역할별 설정을 확인하세요.',
  'models.recipe.manage.saveFromDeployment': '레시피로 저장',
  'models.recipe.manage.exportTips': '내보낼 구성을 선택하세요.',
  'models.recipe.manage.import.tips':
    '‘YAML 내보내기’와 같은 형식의 레시피 문서입니다. 각 구성이 해당 모델의 사용자 지정 레시피에 추가되며 이름이 같은 기존 구성은 덮어씁니다.',
  'models.recipe.manage.import.empty':
    '레시피 문서를 업로드하거나 붙여 넣으세요.',
  'models.recipe.manage.import.done': '구성 {count}개를 가져왔습니다.',
  'models.recipe.generic': '범용 레시피',
  'models.recipe.generic.tips':
    '모든 모델에 적용할 수 있는 구성입니다. 백엔드, 버전, 매개변수만 설정하며 배포 시 선택한 모델은 그대로 유지됩니다.',
  'models.recipe.manage.search': '모델 또는 레시피 검색',
  'models.recipe.manage.verified': '검증 완료',
  'models.recipe.manage.verifiedOnly': '검증된 항목만',
  'models.recipe.manage.anyModel': '모든 모델',
  'models.recipe.manage.anyModelDeployTips':
    '이 레시피는 모든 모델에 사용할 수 있습니다. 배포하기 전에 먼저 모델을 선택하세요.',
  'models.recipe.manage.scope.model': '특정 모델',
  'models.recipe.manage.any': '제한 없음',
  'models.recipe.manage.recipe': '레시피',
  'models.recipe.title.nodes': '× 노드 {count}개',
  'models.recipe.builder': '레시피 빌더',
  'models.recipe.group.matched': '현재 클러스터에 적합',
  'models.recipe.group.others': '기타 하드웨어',
  'models.recipe.group.showOthers': '다른 하드웨어용 레시피 표시({count})',
  'models.recipe.group.hideOthers': '다른 하드웨어용 레시피 숨기기',
  'models.recipe.adjusted': '{title}(조정됨)',
  'models.recipe.select.placeholder': '배포 레시피 선택'
};
