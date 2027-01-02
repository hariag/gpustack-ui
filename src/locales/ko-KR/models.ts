export default {
  'modelConfig.envConflict':
    '환경 변수 값이 일치하지 않습니다. 사용할 값을 확인하세요.',

  'models.category.ocr': '텍스트 인식',
  'models.filter.workersLoadFailed': '노드를 불러오지 못했습니다.',
  'models.table.loadFailed': '배포 목록을 불러올 수 없습니다.',
  'models.table.resourcesLoadFailed':
    '일부 클러스터 또는 노드 정보를 불러올 수 없습니다.',
  'models.table.resourcesForbidden':
    '일부 클러스터 또는 노드 정보를 볼 권한이 없습니다.',
  'models.table.delete.pending': '삭제 중',
  'models.form.pd.preview.startup': '시작 설정',
  'models.form.pd.preview.recipeConnector': '레시피 커넥터',
  'models.form.pd.preview.routerCommandSource': '라우터 명령 출처',
  'models.form.pd.preview.recipeMembership': '레시피 구성원 관리 정책',
  'models.form.pd.preview.source.role': '역할별 설정 재정의',
  'models.form.pd.preview.source.backend_version': '백엔드 버전',
  'models.form.pd.preview.source.backend_default': '백엔드 기본값',
  'models.form.pd.preview.source.recipe': 'PD 레시피',
  'models.form.pd.preview.source.image_entrypoint': '이미지 진입점',
  'models.form.pd.preview.membership.dynamic': '동적 업데이트',
  'models.form.pd.preview.membership.restart': '구성원 변경 시 재시작',
  'models.form.pd.preview.membership.manual': '수동 업데이트',
  'models.form.pd.preview.savedRevisionChanged':
    '이 배포에 더 최신 리비전이 저장되었습니다. 편집 페이지를 다시 열어 새 리비전을 확인한 후 저장하세요.',
  'models.form.pd.preview.conductorIncluded': '포함',
  'models.form.pd.preview.conductorAbsent': '미포함',
  'models.form.pd.preview.detailsTitle': 'PD 계획 상세 정보',
  'models.form.pd.preview.runtime': '실행 구성 요소',
  'models.form.pd.preview.launchCommand': '시작 명령 미리 보기',
  'models.form.pd.preview.launchCommandNote':
    'IP, 포트, 모델 경로 및 스케줄링으로 결정되는 병렬 처리 수준은 시작할 때 자동으로 설정되므로 미리 보기에 표시되지 않습니다.',
  'models.form.pd.preview.checks': '호환성 검사',
  'models.form.pd.preview.checking': '호환성 확인 중…',
  'models.form.pd.preview.kvEventsRecipeUnavailable':
    '선택한 레시피는 KV 이벤트 라우팅을 지원하지 않습니다.',
  'models.form.pd.preview.kvEventsTopologyUnavailable':
    '현재 전송 방식과 분리된 역할의 조합에서는 KV 이벤트 라우팅을 사용할 수 없습니다.',
  'models.form.pd.preview.kvEventsPrefillRequired':
    'Prefill 이미지는 KV 이벤트를 발행하고 구독 주소를 제공할 수 있어야 합니다. Prefill 탭에서 두 기능을 모두 지원하는 이미지를 선택하세요.',
  'models.form.pd.preview.kvEventsHelp':
    '활성화 전에 Router 변경 사항과 보조 서비스 추가 여부를 미리 확인할 수 있습니다.',
  'models.form.pd.preview.kvEventsProposalRouterAndConductor':
    '현재 기본 라우터는 이 환경에서 KV 이벤트 라우팅을 지원하지 않습니다. 활성화를 확인하면 기본 라우터가 자동으로 변경됩니다({fromRouter} → {toRouter}). Prefill 캐시 위치를 기록하는 KV Conductor 서비스도 추가됩니다.',
  'models.form.pd.preview.kvEventsProposalRouterSwitch':
    '현재 기본 라우터는 이 환경에서 KV 이벤트 라우팅을 지원하지 않습니다. 활성화를 확인하면 기본 라우터가 자동으로 변경됩니다({fromRouter} → {toRouter}).',
  'models.form.pd.preview.kvEventsProposalConductorOnly':
    'KV 이벤트 라우팅 활성화를 확인하면 Prefill 캐시 위치를 기록하는 KV Conductor 서비스가 추가됩니다.',
  'models.form.pd.preview.kvEventsProposalRouterVersion':
    'KV 이벤트 라우팅 활성화를 확인하면 Router가 호환되는 버전으로 자동 조정됩니다.',
  'models.form.pd.bindingRequired': '저장하려면 호환되는 PD 계획이 필요합니다.',
  'models.form.pd.recipeDefault': '레시피',
  'models.form.pd.backendDefault': '백엔드 기본값',
  'models.form.pd.userValue': '사용자 설정 재정의',
  'models.form.pd.preview.title': '설정 평가',
  'models.form.pd.preview.satisfied': '호환됨',
  'models.form.pd.preview.reviewWarning':
    '위험 요소가 있습니다. 설정을 확인하세요.',
  'models.form.pd.preview.unresolvable': '설정을 생성할 수 없음',
  'models.form.pd.preview.mismatch': '설정 충돌',
  'models.form.pd.preview.needs_confirmation': '확인 필요',
  'models.form.pd.preview.versionUnconfirmed':
    '사용자 지정 이미지를 사용해 호환성 문제가 발생할 수 있습니다. 설정을 확인하세요.',
  'models.form.pd.preview.versionUnverifiedRange':
    '선택한 버전이 검증 범위를 벗어나 호환성 문제가 발생할 수 있습니다. 설정을 확인하세요.',
  'models.form.pd.preview.sglangEventsEngineUnverified':
    'SGLang KV 이벤트 라우팅은 공식 Runner 이미지에서만 검증되었습니다. 설정을 확인하세요.',
  'models.form.pd.preview.setting.backend': '백엔드',
  'models.form.pd.preview.setting.backend_version': '백엔드 버전',
  'models.form.pd.preview.setting.image_name': '이미지',
  'models.form.pd.preview.setting.run_command': '시작 명령',
  'models.form.pd.preview.setting.backend_parameters': '백엔드 매개변수',
  'models.form.pd.preview.setting.env': '환경 변수',
  'models.form.pd.preview.setting.features': '기능',
  'models.form.pd.preview.reason.versionMismatch':
    '버전 {version}이 요구 사항({constraint})을 충족하지 않아 호환성 문제가 발생할 수 있습니다. 설정을 확인하세요.',
  'models.form.pd.preview.reason.versionMismatchGeneric':
    '선택한 버전이 레시피 요구 사항을 충족하지 않아 호환성 문제가 발생할 수 있습니다. 설정을 확인하세요.',
  'models.form.pd.preview.reason.versionUnverifiedRangeDetail':
    '선택한 버전 {version}이 검증 범위({constraint})를 벗어나 호환성 문제가 발생할 수 있습니다. 설정을 확인하세요.',
  'models.form.pd.preview.reason.requiredImageManifestMismatch':
    '이 레시피에는 검증된 이미지 매니페스트({manifest})가 필요합니다.',
  'models.form.pd.preview.reason.requiredImageManifestMismatchGeneric':
    '이 레시피에는 검증된 이미지 매니페스트가 필요합니다.',
  'models.form.pd.preview.reason.imageInputUnconfirmed':
    '이 모델이 E/P/D에 필요한 이미지 입력을 지원하는지 확인하세요.',
  'models.form.pd.preview.reason.featureUnavailable':
    '이 레시피는 다음 기능을 지원하지 않습니다: {features}.',
  'models.form.pd.preview.reason.featureUnavailableGeneric':
    '이 레시피는 선택한 기능을 지원하지 않습니다.',
  'models.form.pd.preview.reason.backendMismatch':
    '선택한 추론 엔진은 현재 전송 방식을 지원하지 않습니다.',
  'models.form.pd.preview.reason.imageUnresolved':
    '이 역할에서 사용할 수 있는 이미지를 결정하지 못했습니다.',
  'models.form.pd.preview.reason.imageIdentityUnconfirmed':
    '이미지 참조에 확인된 다이제스트 정보가 없습니다.',
  'models.form.pd.preview.reason.sglangGatewayCliUnconfirmed':
    'SGLang Model Gateway의 명령줄 인수를 자동으로 확인하지 못했습니다.',
  'models.form.pd.preview.reason.routerBundleUnconfirmed':
    'Router의 진입점 명령과 지원하는 인수를 자동으로 확인하지 못했습니다.',
  'models.form.pd.preview.reason.connectorDependencyMissing':
    '이미지에 필요한 {transport} 종속 패키지가 없습니다.',
  'models.form.pd.preview.reason.connectorDependencyMissingGeneric':
    '이미지에 필요한 전송 종속 패키지가 없습니다.',
  'models.form.pd.preview.reason.connectorDependencyUnconfirmed':
    '이미지에 {transport} 종속 패키지가 포함되어 있는지 확인하세요.',
  'models.form.pd.preview.reason.connectorDependencyUnconfirmedGeneric':
    '이미지에 필요한 전송 종속 패키지가 포함되어 있는지 확인하세요.',
  'models.form.pd.preview.reason.routerKvEventsDiscoveryUnsupported':
    'Router 버전 {version}은 KV 이벤트 라우팅 검색 프로토콜을 지원하지 않습니다.',
  'models.form.pd.preview.reason.vllmKvEventsPrefillVersionRequired':
    'Router {router}에서 KV 이벤트 라우팅을 활성화하려면 vLLM 0.31.0 이상의 Prefill 이미지가 필요합니다.',
  'models.form.pd.preview.reason.featureCapabilityUnavailable':
    '이미지에 ‘{feature}’ 기능에 필요한 다음 항목이 없습니다: {capabilities}.',
  'models.form.pd.preview.reason.featureCapabilityUnavailableGeneric':
    '현재 이미지가 이 기능의 요구 사항을 충족하지 않습니다.',
  'models.form.pd.preview.reason.pdRequired':
    '먼저 PD 전송 방식을 선택한 후 설정을 평가하세요.',
  'models.form.pd.preview.reason.recipeUnavailable':
    '선택한 분리 역할과 일치하는 게시된 레시피가 없습니다.',
  'models.form.pd.preview.reason.vendorMismatch':
    '클러스터에서 사용할 수 있는 가속기 제조사가 선택한 전송 방식과 일치하지 않습니다.',
  'models.form.pd.preview.reason.multipleVendors':
    '현재 배포에 사용할 가속기 제조사를 선택하세요.',
  'models.form.pd.preview.reason.conductorWorkerUnconfirmed':
    '현재 스케줄링 범위에 라우팅 가능한 IPv4 주소가 있고 KV Conductor 런타임을 지원하는 준비된 노드가 없습니다.',
  'models.form.pd.preview.reason.workerUnconfirmed':
    '현재 스케줄링 범위에 PD 계획 런타임을 지원하는 준비된 노드가 없습니다.',
  'models.form.pd.preview.reason.motorEventsEngineRequirement':
    'Motor KV 이벤트 라우팅에는 공식 vLLM-Ascend {requirement} Runner 이미지가 필요합니다.',
  'models.form.pd.preview.reason.motorEventsEnginePlatform':
    'Motor KV 이벤트 라우팅에는 호환되는 vLLM-Ascend Runner 이미지가 필요합니다. 설정을 확인하세요.',
  'models.form.pd.preview.reason.motorEventsEngineVersion':
    'Motor KV 이벤트 라우팅에는 vLLM-Ascend {requirement} 버전이 필요합니다(현재 버전: {version}). 설정을 확인하세요.',
  'models.form.pd.preview.reason.motorEventsEngineVersionUnconfirmed':
    'vLLM-Ascend 버전이 Motor KV 이벤트 라우팅 요구 사항({requirement})을 충족하는지 확인할 수 없습니다. 설정을 확인하세요.',
  'models.form.pd.preview.reason.motorEventsEngineUnverified':
    'Motor KV 이벤트 라우팅은 공식 vLLM-Ascend Runner 이미지에서만 검증되었습니다. 설정을 확인하세요.',
  'models.form.pd.preview.reason.conductorFeatureCustomTransport':
    '사용자 지정 전송 방식에서 KV Conductor를 사용하려면 Router를 MindIE-Motor로 설정하세요.',
  'models.form.pd.preview.reason.conductorFeatureRequired':
    'KV Conductor를 사용하려면 MindIE-Motor와 함께 KV 이벤트 라우팅을 활성화해야 합니다.',
  'models.form.pd.preview.reason.motorEventsEngineSettingsUnsupported':
    'Motor KV 이벤트 라우팅을 사용하려면 접두사 캐시를 활성화하고 배포의 기본 토크나이저를 사용해야 합니다.',
  'models.form.pd.preview.reason.routerBundlePlatformMismatch':
    '엔진에 내장된 Router 이미지와 호환되는 노드가 없습니다.',
  'models.form.pd.preview.reason.routerImagePlatformMismatch':
    '선택한 Router 이미지가 대상 노드의 아키텍처와 호환되지 않습니다.',
  'models.form.pd.preview.reason.multipleArtifacts':
    '이 역할에 여러 Runner 이미지가 일치합니다. 노드 스케줄링 범위를 좁히세요.',
  'models.form.pd.preview.reason.bundledRouterVersionNotFound':
    '내장 Router 버전 {version}을 사용할 수 없습니다.',
  'models.form.pd.preview.reason.versionNotFound':
    '이 역할은 버전 {version}을 지원하지 않습니다.',
  'models.form.pd.preview.reason.versionNotFoundGeneric':
    '이 역할에는 선택한 버전을 사용할 수 없습니다.',
  'models.form.pd.preview.reason.portConflict':
    '이름이 {port}인 포트가 다른 포트 선언과 충돌합니다.',
  'models.form.pd.preview.reason.portConflictGeneric':
    '이름이 지정된 포트 선언 간에 충돌이 있습니다.',
  'models.form.pd.preview.reason.unsupportedPortScope':
    '이름이 {port}인 포트에는 인스턴스 수준의 범위가 필요합니다.',
  'models.form.pd.preview.reason.unsupportedPortScopeGeneric':
    '이름이 지정된 포트에는 인스턴스 수준의 범위가 필요합니다.',
  'models.form.pd.preview.reason.invalidConnectorOverrideKey':
    '현재 전송 방식과 역할에서는 {key}={value} 설정을 유지해야 합니다.',
  'models.form.pd.preview.reason.invalidConnectorOverride':
    '이 역할에는 --kv-transfer-config JSON 객체를 하나만 지정하세요.',
  'models.form.pd.preview.reason.imageAndVersion':
    '사용자 지정 이미지를 설정하면서 백엔드 버전을 고정할 수 없습니다.',
  'models.form.pd.preview.reason.vllmEventsManagedCommandRequired':
    'vLLM KV 이벤트 라우팅에서 캐시 메타데이터를 노출하려면 관리형 Prefill 시작 명령을 사용해야 합니다.',
  'models.form.pd.preview.reason.vllmEventsEnvUnsupported':
    'vLLM KV 이벤트 라우팅에는 전체 SHA-256 이벤트 해시와 기본 해시 시드가 필요합니다.',
  'models.form.pd.preview.reason.vllmEventsConfigUnsupported':
    '레시피의 KV 발행자, 실시간 엔드포인트, 재생 엔드포인트 및 토픽 설정을 유지하세요.',
  'models.form.pd.preview.reason.vllmEventsParamsUnsupported':
    'vLLM KV 이벤트 라우팅을 사용하려면 Prefill 스케일 아웃, 지표 및 sha256_cbor 캐시를 활성화해야 합니다.',
  'models.form.pd.preview.reason.sglangEventsTokenizerMismatch':
    'SGLang KV 이벤트 라우팅에는 배포의 토크나이저를 사용하고 Radix 캐시를 활성화해야 합니다.',
  'models.form.pd.preview.reason.routerEntrypointUnverified':
    '이 이미지에는 Router 진입점 명령과 명령줄 기능에 대한 검증 기록이 없습니다.',
  'models.form.pd.preview.reason.routerCommandConflict':
    'Router 기본 명령이 {flag} 인수와 충돌합니다.',
  'models.form.pd.preview.reason.routerCommandConflictGeneric':
    'Router 기본 명령이 필수 인수와 충돌합니다.',
  'models.form.pd.preview.reason.unknownPort':
    'Router 명령이 선언되지 않은 포트({port})를 참조합니다.',
  'models.form.pd.preview.reason.unknownPortGeneric':
    'Router 명령이 선언되지 않은 포트를 참조합니다.',
  'models.form.pd.preview.reason.routerIncompatible':
    '선택한 Router가 {router}와의 호환성을 선언하지 않았습니다.',
  'models.form.pd.preview.reason.routerIncompatibleGeneric':
    '선택한 Router가 현재 전송 방식과 호환되지 않습니다.',
  'models.form.pd.preview.reason.motorRouterCommandExecutable':
    'Motor Router 시작 명령은 실행 파일로 시작해야 합니다.',
  'models.form.pd.preview.reason.motorCommandManaged':
    'Motor Coordinator는 플랫폼이 관리하는 설정 및 시작 명령을 사용합니다.',
  'models.form.pd.preview.reason.managedRouterCommandOverride':
    'Router 시작 명령 전체를 직접 지정하는 기능은 사용자 지정 전송 방식에서만 지원됩니다.',
  'models.form.pd.preview.reason.routerImageRequired':
    '사용자 지정 전송 방식에서 MindIE-Motor Router를 사용하려면 이미지 이름을 입력해야 합니다.',
  'models.form.pd.preview.reason.motorArtifactUnverified':
    'Motor에는 검증된 Coordinator 이미지가 필요합니다. 설정을 확인하세요.',
  'models.form.pd.preview.reason.routerCommandRequired':
    '사용자 지정 전송 방식에는 Router 시작 명령을 입력해야 합니다.',
  'models.form.pd.preview.reason.sglangRouterBundleUnverified':
    '네이티브 SGLang Router에는 검증된 실행 파일이 필요합니다.',
  'models.form.pd.preview.reason.routerKvEventsUnverified':
    'KV 이벤트 라우팅에는 검증된 네이티브 vLLM Router 실행 파일이 필요합니다.',
  'models.form.pd.preview.reason.epdNativeRouterRequired':
    'E/P/D에는 --epd-config를 지원하는 검증된 네이티브 vLLM Router가 필요합니다.',
  'models.form.pd.preview.reason.sglangGatewayMissing':
    'SGLang Model Gateway가 포함된 릴리스 이미지를 사용하세요.',
  'models.form.pd.preview.reason.conductorImageInvalid':
    '사용자 지정 백엔드의 KV Conductor에는 이미지 이름을 입력해야 합니다.',
  'models.form.pd.preview.reason.conductorBindingManagedFlag':
    'KV Conductor의 {flag} 옵션에는 {expected} 값을 사용해야 합니다.',
  'models.form.pd.preview.reason.conductorBindingManagedPort':
    'KV Conductor 포트는 TokenFlash가 자동으로 할당합니다.',
  'models.form.pd.preview.reason.conductorArgumentUnsupported':
    '내장 KV Conductor는 {flag} 인수를 지원하지 않습니다.',
  'models.form.pd.preview.reason.conductorArgumentUnsupportedGeneric':
    '내장 KV Conductor는 이 인수를 지원하지 않습니다.',
  'models.form.pd.preview.reason.conductorArgumentOptionPrefix':
    'KV Conductor 인수는 옵션 플래그로 시작해야 합니다.',
  'models.form.pd.preview.reason.conductorArgumentLiteral':
    'KV Conductor 인수에는 리터럴 값을 사용해야 합니다.',
  'models.form.pd.preview.reason.conductorArgumentPlaceholders':
    "KV Conductor 명령의 자리표시자는 '{{worker_ip}}' 및 '{{port}}'만 지원됩니다.",
  'models.form.pd.preview.reason.conductorArgumentPositiveInt':
    'KV Conductor의 {flag} 인수에는 양의 정수가 필요합니다.',
  'models.form.pd.preview.reason.routerCatalogImageUnavailable':
    '{router}와 호환되는 릴리스 이미지가 없습니다.',
  'models.form.pd.preview.reason.routerCatalogImageUnavailableGeneric':
    '호환되는 Router 릴리스 이미지가 없습니다.',
  'models.form.pd.preview.reason.routerCatalogStandaloneImageUnavailable':
    '공개된 {router} 독립 실행형 이미지가 없습니다.',
  'models.form.pd.preview.reason.routerCatalogStandaloneImageUnavailableGeneric':
    '공개된 독립 실행형 Router 이미지가 없습니다.',
  'models.form.pd.preview.reason.routerCatalogImageMultiple':
    '{router}와 호환되는 릴리스 이미지가 여러 개입니다. 노드 스케줄링 범위를 좁히거나 버전을 지정하세요.',
  'models.form.pd.preview.reason.routerCatalogImageMultipleGeneric':
    '호환되는 Router 릴리스 이미지가 여러 개입니다. 노드 스케줄링 범위를 좁히거나 버전을 지정하세요.',
  'models.form.pd.preview.reason.routerCommandParseError':
    '잘못된 Router 시작 명령 형식: {detail}',
  'models.form.pd.preview.reason.conductorCatalogImageUnavailable':
    '호환되는 KV Conductor 릴리스 이미지가 없습니다.',
  'models.form.pd.preview.reason.conductorCatalogImageNotPublished':
    '공개된 KV Conductor 이미지가 없습니다.',
  'models.form.pd.preview.reason.conductorCatalogImageMultiple':
    'KV Conductor와 호환되는 릴리스 이미지가 여러 개입니다. 노드 스케줄링 범위를 좁히거나 버전을 지정하세요.',
  'models.form.pd.preview.reason.conductorVersionUnsupported':
    'KV Conductor는 MindIE-Motor의 버전을 상속하므로 백엔드 버전을 따로 지정할 수 없습니다.',
  'models.form.pd.preview.reason.conductorBackendUnsupported':
    'KV Conductor는 MindIE-Motor의 백엔드를 상속하므로 다른 백엔드를 따로 선택할 수 없습니다.',
  'models.form.pd.preview.reason.conductorImageBlank':
    'KV Conductor 이미지 이름은 비워 둘 수 없습니다.',
  'models.form.pd.preview.reason.conductorImageRouterRequired':
    'KV Conductor를 시작하려면 유효한 MindIE-Motor Router 이미지가 필요합니다.',
  'models.form.pd.preview.reason.conductorImageUnavailable':
    'KV Conductor에는 자동으로 결정된 MindIE-Motor 이미지가 필요합니다. 이미지 이름을 직접 지정할 수도 있습니다.',
  'models.form.pd.preview.reason.conductorCommandExecutableRequired':
    'KV Conductor 시작 명령은 실행 파일로 시작해야 합니다.',
  'models.form.pd.preview.reason.conductorCommandParseError':
    '잘못된 KV Conductor 시작 명령 형식: {detail}',
  'models.form.pd.preview.reason.conductorEnvInvalid':
    "KV Conductor 환경 변수에는 리터럴 값 또는 '{{worker_ip}}' 및 '{{port}}'만 사용할 수 있으며 CPU 격리 설정을 덮어쓸 수 없습니다.",
  'models.form.pd.preview.reason.invalidGpuSelector':
    '잘못된 GPU 선택기: {detail}',
  'models.form.pd.preview.reason.invalidGpuSelectorGeneric':
    'GPU 선택기가 올바르지 않습니다.',
  'models.form.pd.preview.reason.epdRequiresTopology':
    'Encoder 역할을 사용하려면 E/P/D 분리를 선택하세요.',
  'models.form.pd.preview.reason.epdRequiresEncoder':
    'E/P/D에는 Encoder 역할을 하나 설정해야 합니다.',
  'models.form.pd.preview.reason.epdRequiresRouter':
    'E/P/D에는 Router 역할을 하나 설정해야 합니다.',
  'models.form.pd.preview.reason.epdNoRecipe':
    '‘{mode}’ 전송 방식에는 현재 사용 가능한 E/P/D 레시피가 없습니다.',
  'models.form.pd.preview.reason.encoderUnsupportedFeatures':
    'Encoder는 확장 KV 캐시 및 추측 디코딩을 지원하지 않습니다.',
  'models.form.pd.preview.reason.disaggregationLoraUnsupported':
    'PD 분리 배포는 현재 LoRA 어댑터를 지원하지 않습니다.',
  'models.form.pd.preview.reason.disaggregationScheduledScalingUnsupported':
    'PD 분리 배포는 예약된 자동 확장 및 축소를 지원하지 않습니다.',
  'models.form.pd.preview.reason.sglangRouterFamilyPinUnsupported':
    '버전을 고정하기 전에 구체적인 SGLang Router 구성 요소를 선택하세요.',
  'models.form.pd.preview.reason.routerSingleReplica':
    'Router 역할의 복제본 수는 1이어야 합니다.',
  'models.form.pd.preview.reason.conductorSingleReplica':
    'KV Conductor 역할의 복제본 수는 1이어야 합니다.',
  'models.form.pd.preview.reason.conductorCpuOnly':
    'KV Conductor는 CPU만 사용하므로 GPU 또는 모델 엔진 매개변수를 설정할 수 없습니다.',
  'models.form.pd.preview.reason.customCacheUnsupported':
    '사용자 지정 PD 모드와 TokenFlash가 관리하는 확장 KV 캐시는 동시에 활성화할 수 없습니다.',
  'models.form.pd.preview.reason.igwGlobalPolicy':
    '--enable-igw가 활성화된 vLLM Router는 전역 라우팅 정책을 사용합니다. {flags} 대신 --policy를 사용하세요.',
  'models.form.pd.preview.reason.backendCannotDisaggregate':
    '백엔드 {backends}에서는 PD 분리 배포를 지원하지 않습니다.',
  'models.form.pd.preview.reason.roleBackendModeMismatch':
    '‘{role}’ 역할에서 사용하는 백엔드({backend})가 ‘{mode}’ 전송 방식과 호환되지 않습니다.',
  'models.form.roles.encoder': 'Encoder',
  'models.form.pd.backendCommand': '백엔드 명령',
  'models.form.pd.platformBinding': '플랫폼 바인딩',
  'models.form.pd.restoreDefault': '{key} 기본값 복원',
  'models.form.pd.runnerImage': 'Runner에 포함',
  'models.form.pd.imageSource.runner': 'Runner',
  'models.form.pd.imageSource.roleCatalog': '역할별 이미지 카탈로그',
  'models.form.pd.imageSource.standalone': '독립 실행형 이미지',
  'models.form.pd.imageSource.backendVersion': '백엔드 버전',
  'models.form.pd.imageSource.backendDefault': '백엔드 기본값',
  'models.form.pd.imageSource.custom': '직접 설정',
  'models.form.pd.imageSource.motorCatalog': 'MindIE-Motor',
  'models.form.pd.preview.topology': '분리 역할',
  'models.form.pd.preview.kvEvents': 'KV 이벤트 라우팅',
  'models.form.pd.preview.epdUnavailable':
    '이 전송 방식에는 아직 공개된 E/P/D 레시피가 없습니다.',
  'models.form.pd.preview.epdImageUnsupported':
    '자동 감지 결과, 이 모델은 E/P/D에 필요한 이미지 입력을 지원하지 않을 수 있습니다.',
  'models.form.pd.preview.epdRequirements':
    '이미지 입력을 지원하는 모델을 선택하세요.',
  'models.form.pd.preview.legacy': '이 서버는 전송 방식 추천만 제공합니다.',
  'models.form.pd.preview.failed':
    '호환성 검사에 실패했습니다. 다시 시도하세요.',
  'models.form.pd.preview.standaloneImage': '독립 실행형 이미지',
  'models.form.roles.kvConductor': 'KV Conductor',
  'models.form.roles.conductor.scheduletype':
    '이 CPU 역할과 호환되는 노드를 선택하세요. 자동 스케줄링은 노드 레이블을 지원합니다.',
  'models.form.roles.conductor.description':
    'TokenFlash가 이 서비스를 CPU에서 실행해 MindIE-Motor에 필요한 Prefill KV 캐시 위치를 기록합니다.',
  'models.form.roles.conductor.imageSource': '이미지 출처',
  'models.form.roles.conductor.imageAuto': 'MindIE-Motor 이미지 사용(자동)',
  'models.form.roles.conductor.imageAutoHint':
    'MindIE-Motor 이미지를 자동으로 재사용합니다.',
  'models.form.roles.conductor.customImage': '사용자 지정 이미지',
  'models.form.roles.conductor.runCommand.placeholder':
    "비워 두면 기본 진입점 명령을 사용합니다. '{{'worker_ip'}}' 및 '{{'port'}}'는 선택 사항입니다. 생략하면 자동으로 추가되며 입력하면 해당 위치에 값이 적용됩니다.",
  'models.form.roles.conductor.runCommand.tips':
    "선택 사항입니다. 비워 두면 KV Conductor의 기본 시작 명령을 사용합니다. '{{'worker_ip'}}' 및 '{{'port'}}' 템플릿을 사용할 수 있으며 생략하면 TokenFlash가 자동으로 추가합니다.",
  'models.form.roles.router.type': 'Router 유형',
  'models.form.roles.router.imageSource': '이미지 출처',
  'models.form.roles.router.imageAuto': '자동',
  'models.form.roles.router.customImage': '사용자 지정 이미지',
  'models.form.roles.router.imageAutoHint':
    '선택한 PD 방식에 맞춰 이미지를 자동으로 결정합니다.',
  'models.form.roles.router.command.customImage.placeholder':
    '비워 두면 Router의 기본 진입점 명령을 사용합니다. 직접 시작 명령을 입력해 재정의할 수 있습니다.',
  'models.form.roles.router.command.customImage.tips':
    '선택 사항입니다. 비워 두면 이 Router 유형의 기본 진입점 명령을 사용합니다. 사용자 지정 명령으로 재정의할 수 있습니다.',
  'models.form.roles.router.command.motor.placeholder':
    '비워 두면 기본적으로 python3 -m motor.coordinator.main을 실행합니다.',
  'models.form.roles.router.command.motor.tips':
    '선택 사항입니다. 비워 두면 MindIE-Motor Coordinator의 기본 진입점 명령을 사용합니다. coordinator.json은 계속 TokenFlash가 자동 관리합니다.',
  'models.instance.workloads.state.pending': '대기 중',
  'models.instance.workloads.state.running': '실행 중',
  'models.instance.workloads.state.stopped': '중지됨',
  'models.instance.workloads.state.failed': '실패',
  'models.instance.workloads.state.unknown': '알 수 없음',
  'models.instance.workloads.localDPSize': '로컬 DP 수: {count}',
  'models.instance.workloads.logicalDPSize': '논리 DP 수: {count}',
  'models.instance.workloads.apiReady': 'API 준비 완료',
  'models.instance.workloads.apiNotReady': 'API 준비 미완료',
  'models.instance.workloads.apiUnknown': 'API 준비 상태 알 수 없음',
  'models.instance.workloads': '워크로드 / 랭크',
  'models.instance.workloads.pending': '워크로드 등록 대기 중',
  'models.instance.monitor.rank': 'DP {rank} 모니터링',
  'models.instance.monitor.engine': '공유 엔진 모니터링',
  'models.instance.monitor.smg': 'SMG 모니터링({attempt}번째 시도)',
  'models.instance.monitor.logicalDP': '논리 DP 모니터링',
  'models.instance.monitor.logicalRank': '논리 DP {rank} · 공유 엔진',
  'models.instance.monitor.logicalHint':
    '논리 DP로 공유 엔진을 필터링합니다. 기본 dp_rank가 없는 지표는 No data로 표시될 수 있습니다.',
  'models.instance.monitor.target': '노드 {worker}의 R{run} 모니터링',
  'models.form.external.conflict':
    '데이터 병렬 처리의 부하 분산 모드는 하나만 활성화할 수 있습니다.',
  'models.scaling.paused': '일시 중지됨',
  'models.scaling.waiting': '예약된 확장 및 축소 대기 중',
  'models.scaling.resume': '스케줄링 재개',
  'models.scaling.pause.tip':
    '예약 일정을 유지한 채 배포를 일시 중지합니다. 재개하면 현재 시각을 기준으로 일정을 적용합니다.',
  'models.scaling.resume.tip':
    '예약 배포를 재개하면 현재 시각을 기준으로 일정을 적용합니다. 예약 시간대를 벗어나면 목표 복제본 수가 계속 0일 수 있습니다.',
  'models.scaling.manual.confirm':
    '관련 배포의 예약 확장 및 축소를 비활성화합니다. 기준 복제본 수와 규칙은 유지됩니다. 계속하시겠습니까?',
  'models.button.deploy': '모델 배포',
  'models.button.exportYaml': 'YAML 내보내기',
  'models.button.importYaml': 'YAML 가져오기',
  'models.form.yamlFile': 'YAML 파일',
  'models.import.checking': '검증 중…',
  'models.import.hint.nothing': '현재 내용에 가져올 수 있는 배포가 없습니다.',
  'models.import.pickFile': 'YAML 파일 선택',
  'models.import.empty.title': 'YAML 파일 가져오기',
  'models.import.empty.description':
    '배포를 정의한 파일을 선택하세요. 가져오기 전에 현재 설정과 비교해 모든 차이를 표시합니다. 확인한 후에만 변경 사항을 저장합니다.',
  'models.import.cluster.target': '대상 클러스터',
  'models.import.cluster.follow': '파일 설정 따르기',
  'models.import.loaded':
    '배포 {count}개 · {cluster} 클러스터의 현재 상태와 일치',
  'models.import.loaded.hint':
    '이 문서가 {cluster} 클러스터의 현재 상태와 일치하므로 적용할 변경 사항이 없습니다.',
  'models.import.counts':
    '배포 {count}개 · {cluster} 클러스터로 가져오기 · 변경 {changes}건',
  'models.import.parsed': '배포 {count}개',
  'models.import.fieldsDoc': '필드 설명',
  'models.import.nav.invalid': '가져올 수 없음',
  'models.import.scope.whole': '문서 전체',
  'models.import.scope.wholeShort': '전체',
  'models.import.pane.current': '현재 클러스터 상태 · 읽기 전용',
  'models.import.pane.draft': '가져올 내용 · 편집 가능',
  'models.import.pane.absent': '클러스터에 같은 이름의 배포가 없습니다.',
  'models.import.pane.none': '클러스터에 일치하는 배포가 없습니다.',
  'models.import.pane.allNew':
    '모두 새 배포이므로 기존 배포를 대체하지 않습니다.',
  'models.import.pane.waiting': '아직 비교할 내용이 없습니다.',
  'models.import.entry': '{index}번째 배포',
  'models.import.errors.title': '배포 {count}개에 설정 오류가 있습니다.',
  'models.import.errors.position': '{current}/{total}',
  'models.import.errors.previous': '이전 항목',
  'models.import.errors.next': '다음 항목',
  'models.import.summary':
    '새로 만들기 {create}개, 업데이트 {update}개, 변경 없음 {unchanged}개입니다.',
  'models.import.summary.replaces':
    '업데이트하면 기존 설정 전체가 파일 내용으로 대체됩니다.',
  'models.import.action.create': '만들기',
  'models.import.action.update': '업데이트',
  'models.import.action.unchanged': '변경 없음',
  'models.import.yaml.revalidate': '다시 검증',
  'models.import.changes': '변경 {count}건',
  'models.import.blocked':
    '배포 {count}개를 가져올 수 없습니다. 오류를 수정한 후 제출하세요.',
  'models.import.pd.unresolved':
    '가져오기 전에 PD 배포 계획의 사전 검사를 완료하세요.',
  'models.import.pd.title': 'PD 배포 계획 확인',
  'models.import.pd.confirm': '가져올 때 미리 확인한 다음 계획을 저장합니다.',
  'models.import.overwrite.title': '가져오기 확인',
  'models.import.overwrite.confirm':
    '아래 기존 배포 {count}개의 설정 전체가 파일 내용으로 대체됩니다. 파일에 없는 설정은 기본값으로 돌아갑니다.',
  'models.import.overwrite.rest':
    '배포 {create}개를 추가로 생성하며 {unchanged}개는 변경되지 않습니다.',
  'models.import.invalid':
    '파일을 가져올 수 없습니다. 아래 문제를 수정하면 시스템이 다시 검증합니다.',
  'models.title': '모델',
  'models.title.edit': '모델 편집',
  'models.title.duplicate': '모델 복제',
  'models.table.models': '모델',
  'models.table.name': '모델 이름',
  'models.form.source': '소스',
  'models.form.repoid': '저장소 ID',
  'models.form.repoid.desc': '.gguf 형식만 지원합니다.',
  'models.form.filename': '파일 이름',
  'models.form.replicas': '복제본 수',
  'models.form.selector': '선택기',
  'models.form.env': '환경 변수',
  'models.form.configurations': '설정',
  'models.form.tabs.basic': '기본 정보',
  'models.form.tabs.pd': 'PD 분리 설정',
  'models.form.tabs.performance': '성능',
  'models.form.tabs.scheduling': '스케줄링',
  'models.form.tabs.advanced': '고급',
  'models.form.s3address': 'S3 주소',
  'models.form.partialoffload.tips':
    'CPU 오프로드를 활성화하면 GPU 리소스가 부족할 때 TokenFlash가 자동으로 CPU 메모리를 사용합니다. 추론 백엔드가 CPU와 GPU를 함께 사용하거나 CPU만 사용하도록 올바르게 설정했는지 확인하세요.',
  'models.form.distribution.tips':
    '단일 노드의 리소스가 부족할 때 연산의 일부를 하나 이상의 원격 노드로 오프로드할 수 있습니다.',

  'models.instances': '인스턴스',
  'models.table.replicas.edit': '복제본 수 조정',
  'model.form.ollama.model': 'Ollama 모델',
  'model.form.ollamaholder': '모델 이름을 선택하거나 입력하세요.',
  'model.deploy.sort': '정렬',
  'model.deploy.search.placeholder': '<kbd>/</kbd> 키를 눌러 모델 검색',
  'model.form.ollamatips':
    '다음은 TokenFlash에 미리 설정된 Ollama 모델입니다. 원하는 모델을 선택하거나 오른쪽 양식의 ‘{name}’ 입력란에 배포할 모델을 직접 입력하세요.',
  'models.sort.name': '이름',
  'models.sort.size': '크기',
  'models.sort.likes': '좋아요 수',
  'models.sort.trending': '추세',
  'models.sort.downloads': '다운로드 수',
  'models.sort.updated': '업데이트 시각',
  'models.search.result': '결과 {count}개',
  'models.data.card': '모델 소개',
  'models.available.files': '사용 가능한 파일',
  'models.viewin.hf': 'Hugging Face에서 보기',
  'models.viewin.modelscope': 'ModelScope에서 보기',
  'models.architecture': '아키텍처',
  'models.search.noresult': '관련 모델을 찾을 수 없습니다.',
  'models.search.nofiles': '사용 가능한 파일이 없습니다.',
  'models.search.networkerror': '네트워크 연결 오류',
  'models.search.hfvisit': '다음 사이트에 접근할 수 있는지 확인하세요.',
  'models.search.unsupport':
    '현재 지원하지 않는 모델입니다. 배포해도 사용할 수 없을 수 있습니다.',
  'models.form.scheduletype': '스케줄링 방식',
  'models.form.categories': '모델 분류',
  'models.form.scheduletype.auto': '자동',
  'models.form.scheduletype.manual': '수동',
  'models.form.scheduletype.gpu': 'GPU 지정',
  'models.form.scheduletype.gpuType': 'GPU 유형 지정',
  'models.form.scheduletype.auto.tips':
    '현재 리소스 상태에 따라 적합한 GPU에 모델 인스턴스를 자동으로 배포합니다.',
  'models.form.scheduletype.manual.tips':
    '모델 인스턴스를 배포할 GPU를 직접 지정할 수 있습니다.',
  'models.form.gpuallocation': 'GPU 할당',
  'models.form.gpumode.full': 'GPU 전체',
  'models.form.gpumode.slicing': '분할',
  'models.form.gpuType.noSlicedCapacity':
    '이 GPU 유형에는 분할 가능한 용량이 없습니다. 다른 GPU 유형을 선택하세요.',
  'models.form.gpuType.noPartitionProfile':
    '이 GPU 유형에는 사용할 수 있는 분할 프로필이 없습니다. 다른 GPU 유형을 선택하세요.',
  'models.form.manual.schedule': '수동 스케줄링',
  'models.table.gpuindex': 'GPU 인덱스',
  'models.table.vgpu': 'vGPU',
  'models.table.vgpu.slice': 'GPU 메모리 {memory}% / 연산 성능 {cores}%',
  'models.table.backend': '백엔드',
  'models.table.acrossworker': '다중 노드 추론',
  'models.table.cpuoffload': 'CPU 오프로드',
  'models.table.layers': '레이어',
  'models.form.backendSwitch.title': '추론 백엔드를 변경하시겠습니까?',
  'models.form.backendSwitch.description':
    '추론 백엔드를 변경하면 백엔드 매개변수, 사용자 지정 이미지 및 실행 명령이 초기화됩니다. 환경 변수는 지워지거나 새 백엔드의 기본값으로 대체됩니다.',
  'models.form.backend': '백엔드',
  'models.form.backend_parameters': '백엔드 매개변수',
  'models.form.backend_parameters.sglang.parserReplacement':
    'SGLang 1.0에서 이 도구 호출 파서 이름이 제거되었습니다. 대신 {replacement} 항목을 사용하세요.',
  'models.form.backend_parameters.priorityScheduling.tips':
    '엔진에서 우선순위 스케줄링을 활성화합니다. ‘요청 우선순위 활성화’를 켜면 TokenFlash가 우선순위 스케줄링을 활성화한 상태로 엔진을 시작합니다. 여기에서 스케줄링 정책을 지정하면 해당 정책이 우선 적용됩니다.',
  'models.instance.params.configured': '사용자 설정',
  'models.instance.params.autoInjected': '자동으로 삽입되는 매개변수',
  'models.search.gguf.tips':
    'GGUF 모델은 llama-box를 사용합니다(Linux, macOS 및 Windows 지원).',
  'models.search.vllm.tips':
    ' GGUF 형식이 아닌 음성 모델은 vox-box를 사용하고, 그 외의 비GGUF 모델은 vLLM을 사용합니다(x86 Linux만 지원).',
  'models.search.voxbox.tips': '음성 모델을 배포하려면 GGUF 선택을 해제하세요.',
  'models.form.ollamalink':
    '<a href="https://www.ollama.com/library" target="_blank">Ollama 라이브러리</a>에서 찾기',
  'models.form.backend_parameters.llamabox.placeholder':
    '예: --ctx-size=8192(이름과 값은 = 또는 공백으로 구분)',
  'models.form.backend_parameters.vllm.placeholder':
    '예: --max-model-len=8192(이름과 값은 = 또는 공백으로 구분)',
  'models.form.backend_parameters.router.placeholder':
    '예: --prefill-policy=cache_aware(이름과 값은 = 또는 공백으로 구분)',
  'models.form.backend_parameters.sglang.placeholder':
    '예: --context-length=8192(이름과 값은 = 또는 공백으로 구분)',
  'models.form.backend_parameters.vllm.tips':
    '{backend} 매개변수에 대한 자세한 설명은 <a href={link} target="_blank">여기</a>에서 확인하세요.',
  'models.logs.pagination.prev': '이전 {lines}줄',
  'models.logs.pagination.next': '다음 {lines}줄',
  'models.logs.pagination.last': '마지막 페이지',
  'models.logs.pagination.first': '첫 페이지',
  'models.logs.pagination.jump': '지정한 페이지로 이동',
  'models.form.localPath': '로컬 경로',
  'models.form.filePath': '모델 경로',
  'models.form.backendVersion': '백엔드 버전',
  'models.form.backendVersion.tips':
    '{backend} 버전을 {version}으로 고정합니다. 온라인 환경에서는 가상 환경을 자동으로 만들어 해당 버전의 {backend} 패키지를 설치합니다. TokenFlash를 업그레이드해도 백엔드 버전은 그대로 유지됩니다. {link}',
  'models.form.customImage': '사용자 지정 이미지',
  'models.form.customImage.entry': '사용자 지정 이미지 사용…',
  'models.form.customImage.backToVersion': '버전 선택으로 전환',
  'models.form.customImage.tips':
    '카탈로그 버전 대신 사용자 지정 {backend} 이미지를 사용합니다. TokenFlash는 이 이미지를 Runner 카탈로그와 대조해 검증하지 않으므로 대상 장치와 분산 배포 방식을 지원하는지 확인하세요.',
  'models.form.customRunCommand.tips':
    '내장 백엔드에는 실행 파일 이름을 제외한 시작 인수만 입력하세요. TokenFlash가 호스트와 포트를 추가하고 필요한 경우 분산 추론 매개변수도 추가합니다.',
  'models.form.gpuselector': 'GPU 선택기',
  'models.form.backend.llamabox':
    'GGUF 모델용이며 Linux, macOS 및 Windows를 지원합니다.',
  'models.form.backend.vllm':
    'NVIDIA, AMD, Ascend, Hygon, Moore Threads, Iluvatar, MetaX 및 T-Head PPU 장치를 기본 지원합니다.',
  'models.form.backend.voxbox': 'NVIDIA GPU와 CPU만 지원합니다.',
  'models.form.backend.mindie': 'Ascend NPU만 지원합니다.',
  'models.form.backend.sglang':
    'NVIDIA, AMD, Ascend, Moore Threads, MetaX 및 T-Head PPU 장치를 기본 지원합니다.',
  'models.form.search.gguftips':
    'macOS 또는 Windows를 워커 노드로 사용하는 경우 GGUF를 선택하세요. 음성 모델을 검색할 때는 선택을 해제하세요.',
  'models.form.button.addlabel': '레이블 추가',
  'models.filter.category': '분류별 필터링',
  'models.list.more.logs': '더 보기',
  'models.catalog.release.date': '릴리스 날짜',
  'models.localpath.gguf.tips.title': 'GGUF 형식 모델',
  'models.localpat.safe.tips.title': 'safetensors 형식 모델',
  'models.localpath.shared.tips.title': '분할된 GGUF 형식 모델',
  'models.localpath.gguf.tips':
    '모델 파일의 경로를 지정하세요. 예: /data/models/model.gguf',
  'models.localpath.safe.tips':
    '.safetensors 파일과 config.json이 포함된 모델 디렉터리를 지정하세요. 예: /data/models/model',
  'models.localpath.chunks.tips':
    '모델의 첫 번째 분할 파일을 지정하세요. 예: /data/models/model-00001-of-00004.gguf',
  'models.form.replicas.tips':
    '복제본을 여러 개 사용하면 { api } 추론 요청의 부하를 분산할 수 있습니다.',
  'models.table.list.empty': '아직 배포된 모델이 없습니다.',
  'models.table.list.getStart':
    '<span style="margin-right: 5px;font-size: 13px;">클릭 한 번으로</span><span style="font-size: 14px;font-weight: 700">DeepSeek-R1-Distill-Qwen-1.5B</span><span style="margin-left: 5px;font-size: 13px;">배포 후 바로 사용하기</span>',
  'models.table.llamaAcrossworker': 'llama-box 다중 노드 추론',
  'models.table.vllmAcrossworker': 'vLLM 다중 노드 추론',
  'models.form.releases': '릴리스',
  'models.form.moreparameters': '매개변수 설명',
  'models.table.vram.allocated': '할당된 GPU 메모리',
  'models.table.vram.workers': '노드 {n}대',
  'models.instance.workergpu': '노드 {n}대 / GPU {m}개',
  'models.instance.mainworker': '주 노드(Main)',
  'models.instance.worker': '실행 노드',
  'models.instance.workerip': '노드 IP:포트',
  'models.form.backend.warning':
    '현재 백엔드는 GGUF 형식 모델을 지원하지 않습니다. ‘추론 백엔드’에서 GGUF를 지원하는 백엔드를 추가하세요.',
  'models.form.backend.warning.gguf':
    '현재 사용자 지정 백엔드가 GGUF 형식 모델을 지원하는지 확인하세요.',
  'models.form.ollama.warning':
    'Ollama 모델을 배포할 때는 llama-box 백엔드를 사용합니다.',
  'models.form.backend.warning.llamabox':
    'llama-box 백엔드를 사용하려면 모델 파일의 전체 경로를 지정하세요(예: <span style="font-weight: 700">/data/models/model.gguf</span>). 분할된 모델은 첫 번째 분할 파일의 경로를 지정하세요(예: <span style="font-weight: 700">/data/models/model-00001-of-00004.gguf</span>).',
  'models.form.keyvalue.paste':
    '여러 줄의 텍스트를 붙여 넣으세요. 한 줄에 키와 값 한 쌍을 입력하고 키와 값은 = 기호로 구분하세요.',
  'models.form.files': '개 파일',
  'models.table.status': '상태',
  'models.form.validationPolicyUnavailable':
    '엔진 호환성 검사 정책을 불러올 수 없습니다.',
  'models.form.skipEngineValidation': '엔진 호환성 검사 건너뛰기',
  'models.form.skipEngineValidation.tips':
    '해당하는 엔진 호환성 규칙을 경고로 표시합니다. 리소스 및 플랫폼 제한은 계속 적용되며 엔진이 시작되지 않을 수 있습니다.',
  'models.form.roles.inheritModel': '모델 설정 상속',
  'models.engineValidation.warning': '엔진 호환성 경고',
  'models.form.deployAnyway': '그래도 배포',
  'models.form.evaluationBlocked':
    '이 설정으로 배포할 수 없습니다. 모델 매개변수와 사용 가능한 리소스를 확인하세요.',
  'models.form.submit.anyway': '그래도 제출',
  'models.form.evaluating': '모델 호환성 평가 중…',
  'models.form.incompatible': '호환성 문제 감지',
  'models.form.nativeAnthropicApi': '네이티브 Anthropic API',
  'models.form.nativeAnthropicApi.tips':
    '최신 vLLM처럼 추론 서비스가 Anthropic Messages API를 직접 구현한 경우 활성화하세요. 활성화하면 /v1/messages 요청을 그대로 전달합니다. 비활성화해도 /v1/messages를 사용할 수 있지만 먼저 /v1/chat/completions로 변환됩니다.',
  'models.form.restart.onerror': '오류 발생 시 재시작',
  'models.form.restart.onerror.tips':
    '오류가 발생하면 자동으로 복구를 시도합니다.',
  'models.form.requestPriorityMode': '요청 우선순위 활성화',
  'models.form.requestPriorityMode.tips':
    '배포의 각 vLLM / SGLang 엔진에서 우선순위 스케줄링을 활성화합니다. 게이트웨이는 호출자의 우선순위 등급에 따라 요청을 처리합니다. 실행 중인 배포에서 변경하면 인스턴스가 재시작됩니다. vLLM 0.9.2 이상 또는 SGLang 0.5.3 이상이 필요합니다. 이전 버전에서는 우선순위 스케줄링이 활성화되지 않으며 요청에도 우선순위가 적용되지 않습니다.',
  'models.form.check.params': '설정 검증 중…',
  'models.form.check.pdResourceEstimate': '리소스 예상 사용량',
  'models.form.check.passed': '호환성 검사 통과',
  'models.form.check.claims':
    '이 모델에는 GPU 메모리 약 {vram} 및 메모리 약 {ram}이 필요합니다.',
  'models.form.check.claims2': '이 모델에는 GPU 메모리 약 {vram}이 필요합니다.',
  'models.form.check.claims3': '이 모델에는 메모리 약 {ram}이 필요합니다.',
  'models.form.check.claims.group':
    '이 배포 그룹에는 GPU 메모리 약 {vram} 및 메모리 약 {ram}이 필요합니다.',
  'models.form.check.claims.role':
    '{role} × {replicas}: 복제본당 GPU 메모리 약 {vram}',
  'models.form.check.claims.role.total':
    '{role} × {replicas}: GPU 메모리 총 약 {vram}',
  'models.form.check.claims.role.ram':
    '{role} × {replicas}: 메모리 총 약 {ram}',
  'models.form.update.tips':
    '인스턴스를 삭제하고 다시 만들어야 변경 사항이 적용됩니다.',
  'models.table.download.progress': '진행률',
  'models.table.button.apiAccessInfo': 'API 연결 정보',
  'models.table.button.apiAccessInfo.tips':
    '이 모델을 외부 애플리케이션과 연동하려면 아래의 연결 주소, 모델 이름, API 키를 사용하세요. 외부 시스템이 모델 서비스에 연결해 호출하는 데 필요합니다.',
  'models.table.apiAccessInfo.endpoint': '연결 주소',
  'models.table.apiAccessInfo.modelName': '모델 이름',
  'models.table.apiAccessInfo.apikey': 'API 키',
  'models.table.apiAccessInfo.openaiCompatible': 'OpenAI 호환',
  'models.table.apiAccessInfo.anthropicCompatible': 'Anthropic 호환',
  'models.table.apiAccessInfo.jinaCompatible': 'Jina 호환',
  'models.table.apiAccessInfo.gotoCreate': '생성 화면으로 이동',
  'models.search.parts': '파일 {n}개',
  'models.search.evaluate.error': '평가 중 오류 발생: ',
  'models.ollama.deprecated.title': '지원 중단 안내',
  'models.ollama.deprecated.current':
    '<span class="bold-text">v0.6.1 버전:</span> Ollama 모델을 계속 사용할 수 있습니다.',
  'models.ollama.deprecated.upcoming':
    '<span class="bold-text">v0.7.0 버전:</span> UI에서 Ollama 모델 소스가 제거됩니다.',
  'models.ollama.deprecated.following':
    '<span class="bold-text">v0.7.0으로 업데이트한 후에도</span> 기존에 배포한 모델은 계속 정상적으로 작동합니다.',
  'models.ollama.deprecated.issue':
    '<a href="https://www.fanttec.com/" target="_blank" rel="noopener noreferrer">范特科技 공식 사이트</a>',
  'models.ollama.deprecated.notice':
    'v0.6.1부터 Ollama 모델 소스 사용이 권장되지 않습니다. <a href="https://www.fanttec.com/" target="_blank" rel="noopener noreferrer">范特科技 공식 사이트</a>',
  'models.backend.mindie.310p':
    'Ascend 310P는 FP16만 지원하므로 --dtype=float16을 설정해야 합니다.',
  'models.form.gpuCount': '복제본당 GPU 수',
  'models.form.gpuType': 'GPU 유형',
  'models.form.optimizeLongPrompt': '긴 프롬프트 최적화',
  'models.form.enableSpeculativeDecoding': '추측 디코딩 활성화',
  'models.form.check.clusterUnavailable': '현재 클러스터를 사용할 수 없습니다.',
  'models.form.check.otherClustersAvailable':
    '사용 가능한 클러스터는 {clusters}입니다. 클러스터를 전환하세요.',
  'models.button.accessSettings': '접근 설정',
  'models.table.accessScope': '접근 범위',
  'models.table.accessScope.all': '모든 사용자',
  'models.table.userSelection': '사용자 선택',
  'models.button.accessSettings.tips':
    '접근 설정 변경 사항은 1분 후에 적용됩니다.',
  'models.table.userSelection.tips':
    '관리자는 기본적으로 모든 모델에 접근할 수 있습니다.',
  'models.table.filterByName': '사용자 이름으로 필터링',
  'models.table.admin': '관리자',
  'models.table.noselected': '선택한 사용자 없음',
  'models.table.users.all': '모든 사용자',
  'models.table.users.selected': '선택한 사용자',
  'models.table.nouserFound': '사용자를 찾을 수 없습니다.',
  'models.form.performance': '성능',
  'models.form.gpus.notfound': 'GPU를 찾을 수 없습니다.',
  'models.form.gpus.loadFailed': 'GPU 목록을 불러오지 못했습니다.',
  'models.form.extendedkvcache': '확장 KV 캐시 활성화',
  'models.form.chunkSize': '캐시 청크 크기',
  'models.form.maxCPUSize': 'CPU 캐시 최대 사용량(GiB)',
  'models.form.remoteURL': '원격 스토리지 주소',
  'models.form.remoteURL.tips':
    '<a href="https://docs.lmcache.ai/api_reference/configurations.html" target="_blank">설정 문서</a>를 참고해 구성하세요.',
  'models.form.runCommandPlaceholder':
    '예: vllm serve Qwen/Qwen2.5-1.5B-Instruct',
  'models.accessSettings.public': '공개',
  'models.accessSettings.authed': '인증된 사용자',
  'models.accessSettings.allowedUsers': '지정한 사용자',
  'models.accessSettings.public.tips':
    '공개로 설정하면 누구나 인증 없이 접근할 수 있어 데이터가 유출될 위험이 있습니다.',
  'models.table.button.deploy': '지금 배포',
  'models.form.backendVersion.holder': '버전을 입력하거나 선택하세요.',
  'models.form.gpusperreplica': '복제본당 GPU 수',
  'models.form.gpusAllocationType': 'GPU 할당 방식',
  'models.form.gpusAllocationType.auto': '자동',
  'models.form.gpusAllocationType.custom': '직접 설정',
  'models.form.gpusAllocationType.auto.tips':
    '시스템이 복제본당 GPU 수를 자동으로 계산합니다. 기본적으로 선택한 GPU 수를 넘지 않는 2의 거듭제곱을 사용합니다.',
  'models.form.gpusAllocationType.custom.tips':
    '복제본당 GPU 수를 지정할 수 있습니다.',
  'models.mymodels.status.inactive': '중지됨',
  'models.mymodels.status.degrade': '준비 미완료',
  'models.mymodels.status.active': '준비 완료',
  'models.form.kvCache.tips':
    '확장 KV 캐시와 추측 디코딩에는 vLLM 또는 SGLang 엔진이 필요합니다. 호환되는 백엔드를 선택하세요.',
  'models.form.kvCache.tips2': 'vLLM 또는 SGLang 엔진이 필요합니다.',
  'models.form.kvCache.backend': '캐시 백엔드',
  'models.form.kvCache.local': '프로세스 내부 캐시',
  'models.form.kvCache.service.tips':
    '배포와 같은 클러스터에 있고 선택한 백엔드와 호환되는 캐시 서비스만 표시합니다.',
  'models.form.kvCache.shared.compatibleBackends':
    '캐시 서비스에는 vLLM 또는 SGLang 엔진이 필요합니다.',
  'models.kvCache.degraded.tips':
    '이 인스턴스에 공유 캐시가 적용되지 않았습니다.',
  'models.kvCache.endpointDead.tips':
    '인스턴스를 시작할 때 연결한 공유 캐시를 현재 사용할 수 없습니다. 인스턴스를 다시 시작해 복구하세요.',
  'models.kvCache.service': '캐시 서비스',
  'models.kvCache.hitRate': '외부 캐시 적중률({window})',
  'models.kvCache.hitRate.window': '1시간',
  'models.form.scheduling': '스케줄링',
  'models.form.scaling': '예약 확장 및 축소',
  'models.form.scaling.enable': '예약 확장 및 축소 활성화',
  'models.form.scaling.enable.tips':
    '반복되는 시간대에 따라 복제본 수를 조정합니다. 예를 들어 주간에는 늘리고 야간에는 줄일 수 있습니다. 어느 시간대에도 해당하지 않으면 설정한 기준 복제본 수로 돌아갑니다.',
  'models.form.scaling.tz.note':
    '일정에는 서버 공통 시간대(TOKENFLASH_TIMEZONE)가 적용됩니다. 기본값은 서버의 시간대입니다.',
  'models.form.scaling.rules': '규칙',
  'models.form.scaling.cron': 'Cron 표현식',
  'models.form.scaling.useCron': 'CRON 표현식 사용',
  'models.form.scaling.repeat': '반복 주기',
  'models.form.scaling.repeat.daily': '매일',
  'models.form.scaling.repeat.weekdays': '평일(월~금)',
  'models.form.scaling.repeat.weekends': '주말(토·일)',
  'models.form.scaling.repeat.weekly': '매주',
  'models.form.scaling.repeat.monthly': '매월',
  'models.form.scaling.repeat.cron': 'CRON',
  'models.form.scaling.weekdaysLabel': '요일',
  'models.form.scaling.monthdaysLabel': '날짜',
  'models.form.scaling.startTime': '시작 시각',
  'models.form.scaling.endTime': '종료 시각',
  'models.form.scaling.time.hour': '시',
  'models.form.scaling.time.minute': '분',
  'models.form.scaling.crossDay': '다음 날 종료',
  'models.form.scaling.nextDayBadge': '+1일',
  'models.form.scaling.timezone': '시간대',
  'models.form.scaling.tz.all': '모든 일정은 {tz} 시간대를 사용합니다.',
  'models.form.scaling.duration': '지속 시간',
  'models.form.scaling.durationUnit': '시간 단위',
  'models.form.scaling.windowReplicas': '예약 구간 내 복제본 수',
  'models.form.scaling.unit.minutes': '분',
  'models.form.scaling.unit.hours': '시간',
  'models.form.scaling.unit.days': '일',
  'models.form.scaling.startCron': '구간 시작',
  'models.form.scaling.endCron': '구간 종료',
  'models.form.scaling.baseline': '기준 복제본 수',
  'models.form.scaling.baseline.tips':
    '현재 시각이 어떤 예약 구간에도 속하지 않을 때 적용할 복제본 수입니다.',
  'models.form.scaling.baselineNote':
    '위에서 설정한 복제본 수를 기준값으로 사용합니다. 현재 시각이 어느 예약 구간에도 속하지 않을 때 이 값이 적용됩니다.',
  'models.form.scaling.preview.unavailable':
    '이 표현식을 미리 볼 수 없습니다. 원본은 그대로 유지됩니다.',
  'models.form.scaling.draft.title': '저장하지 않은 일정 초안을 확인하세요.',
  'models.form.scaling.draft.discard':
    '초안이 유효한지 확인할 수 없습니다. 계속 편집하거나 변경 사항을 버리고 일정을 비활성화하세요. 변경 사항을 버리면 기존 설정으로 돌아갑니다. 기존 설정이 없으면 일정이 저장되지 않습니다.',
  'models.form.scaling.draft.edit': '계속 편집',
  'models.form.scaling.cron.required': 'cron 표현식을 입력하세요.',
  'models.form.scaling.cron.fiveFields':
    '5개 필드만 지원합니다. 분, 시, 일, 월, 요일 순으로 입력하세요.',
  'models.form.scaling.cron.invalid': '잘못된 cron 표현식입니다.',
  'models.form.scaling.meaning': '요약',
  'models.form.scaling.summary.monthDays': '{days}일',
  'models.form.scaling.freq.minute': '매분',
  'models.form.scaling.freq.hour': '매시간 한 번',
  'models.form.scaling.freq.day': '하루 한 번',
  'models.form.scaling.freq.week': '주 1회',
  'models.form.scaling.freq.month': '월 1회',
  'models.form.scaling.freq.year': '연 1회',
  'models.form.scaling.next': '다음 예약 구간: ',
  'models.form.scaling.current': '현재 예약 구간: ',
  'models.form.scaling.addRule': '규칙 추가',
  'models.form.scaling.removeRule': '규칙 삭제',
  'models.form.scaling.rules.invalid':
    '각 규칙의 cron 표현식, 복제본 수 및 지속 시간을 확인하세요.',
  'models.form.scaling.rules.required':
    '규칙을 하나 이상 추가하거나 예약 확장 및 축소를 비활성화하세요.',
  'models.form.scaling.hint':
    '각 규칙은 시작 시각부터 지정한 시간 동안 해당 복제본 수를 유지합니다. 어느 예약 구간에도 속하지 않으면 위에서 지정한 기준 복제본 수를 사용합니다. 구간이 겹치면 가장 최근에 시작된 구간이 우선합니다.',
  'models.form.scaling.conflict':
    '충돌: 시작 시각({times})이 같은 규칙의 복제본 수가 다릅니다. 복제본 수를 동일하게 설정하거나 시작 시각을 다르게 지정하세요.',
  'models.form.scaling.overlap':
    '중복: 예약 구간({times})이 겹칩니다. 겹치는 동안에는 가장 최근에 시작된 규칙이 우선합니다.',
  'models.form.ramRatio': '시스템 메모리와 GPU 메모리 비율',
  'models.form.ramSize': '메모리 최대 사용량(GiB)',
  'models.form.ramRatio.tips':
    'KV 캐시에 사용할 시스템 메모리와 GPU 메모리의 비율입니다. 예를 들어 2.0으로 설정하면 시스템 메모리에 GPU 메모리의 두 배만큼 데이터를 캐시할 수 있습니다.',
  'models.form.ramSize.tips':
    '시스템 메모리에서 KV 캐시가 사용할 수 있는 최대 용량입니다. 이 값을 설정하면 ‘{content}’ 설정보다 우선합니다.',
  'models.form.chunkSize.tips':
    'KV 캐시 청크 하나에 포함되는 토큰 수입니다. 값을 늘리면 처리량이 높아질 수 있지만 메모리 사용량도 증가합니다.',
  'models.form.mode': '모드',
  'models.form.algorithm': '알고리즘',
  'models.form.draftModel': '초안 모델',
  'models.form.numDraftTokens': '초안 생성 토큰 수',
  'models.form.ngramMinMatchLength': 'N-gram 최소 일치 길이',
  'models.form.ngramMaxMatchLength': 'N-gram 최대 일치 길이',
  'models.form.mode.throughput': '처리량',
  'models.form.mode.latency': '지연 시간',
  'models.form.mode.baseline': '표준',
  'models.form.mode.throughput.tips':
    '동시 요청 수가 많을 때 처리량을 최적화합니다.',
  'models.form.mode.latency.tips':
    '동시 요청 수가 적을 때 응답 지연 시간을 줄이도록 최적화합니다.',
  'models.form.mode.baseline.tips':
    '원본 정밀도로 실행하고 호환성을 우선합니다.',
  'models.form.draftModel.placeholder': '초안 모델을 선택하거나 입력하세요.',
  'models.form.draftModel.tips':
    '로컬 경로(예: /path/to/model)를 입력하거나 Hugging Face 또는 ModelScope에서 모델(예: Tengyunw/qwen3_8b_eagle3)을 선택하세요. 주 모델의 소스에 맞춰 자동으로 선택합니다. 주 모델이 로컬 경로이면 모델 카탈로그에서 사용하는 저장소를 사용합니다. vLLM의 model(--spec-model), SGLang의 --speculative-draft-model-path에 해당합니다.',
  'models.form.algorithm.tips':
    'vLLM의 method(--spec-method), SGLang의 --speculative-algorithm에 해당합니다. 다른 알고리즘은 dflash처럼 백엔드에서 쓰는 이름 그대로 전달합니다. 초안 모델을 지정하면 vLLM이 초안 모델 설정에서 알고리즘을 읽을 수 있습니다.',
  'models.form.numDraftTokens.tips':
    'vLLM의 num_speculative_tokens(--spec-tokens), SGLang의 --speculative-num-draft-tokens에 해당합니다. 비워 두면 백엔드가 결정합니다.',
  'models.form.quantization': '양자화',
  'models.form.backend.custom': '사용자 정의',
  'models.form.rules.nameWithRoute':
    '모델 라우팅을 활성화하면 이름은 영문자로 시작하고 영문자 또는 숫자로 끝나야 합니다. 영문자, 숫자, 마침표(.), 밑줄(_) 및 하이픈(-)만 사용해 63자 이내로 입력하세요.',
  'models.form.rules.name':
    '영문자, 숫자, 마침표(.), 밑줄(_) 및 하이픈(-)만 사용해 63자 이내로 입력하세요. 처음과 끝에는 영문자 또는 숫자가 와야 합니다.',
  'models.catalog.button.explore': '모델 더 찾아보기',
  'models.catalog.precision': '정밀도',
  'models.form.gpuPerReplica.tips': '사용자 지정 값 입력',
  'models.form.generic_proxy': '범용 프록시 활성화',
  'models.form.enableModelRoute': '모델 라우팅 활성화',
  'models.form.enableModelRoute.tips':
    '배포와 이름이 같은 모델 라우트를 만듭니다. 배포 이름은 영문자로 시작해야 합니다.',
  'models.form.generic_proxy.tips':
    '범용 프록시를 활성화하면 OpenAI API 표준에 포함되지 않는 URI 경로에도 접근할 수 있습니다.',
  'models.form.generic_proxy.button': '범용 프록시',
  'models.accessControlModal.includeusers': '사용자 표시',
  'models.table.genericProxy':
    '아래 경로 접두사를 사용하고 요청 헤더의 <span class="bold-text">X-TokenFlash-Model</span> 또는 요청 본문의 model 필드에 모델 이름을 지정해 접근하세요. 이 경로 아래의 모든 요청은 추론 백엔드로 전달됩니다.',
  'models.form.backendVersion.deprecated': '사용 중단 예정',
  'models.accessSettings.public.desc': '누구나 인증 없이 접근할 수 있습니다.',
  'models.accessSettings.authed.tips':
    '플랫폼에서 인증된 모든 사용자가 접근할 수 있습니다.',
  'models.accessSettings.allowedUsers.tips':
    '선택한 사용자만 접근할 수 있습니다.',
  'models.form.backendVersions.tips':
    '다른 버전을 사용하려면 {link} 페이지에서 해당 백엔드를 편집해 버전을 추가하세요.',
  'models.catalog.nogpus.tips':
    '선택한 클러스터에 이 모델과 호환되는 GPU가 없습니다.',
  'models.form.modelfile.notfound':
    '지정한 모델 파일 경로가 TokenFlash 서버 노드에 없습니다. 더 정확한 스케줄링과 배치 결정을 위해 TokenFlash 서버와 워커 노드에서 같은 모델 파일 경로를 사용하는 것이 좋습니다.',
  'models.form.readyWorkers': '준비된 노드',
  'models.form.maxContextLength': '최대 컨텍스트 길이',
  'models.form.backend.helperText':
    '이 커뮤니티 백엔드는 아직 비활성 상태입니다. 배포하면 자동으로 활성화됩니다.',
  'models.table.instance.benchmark': '벤치마크 실행',
  'models.table.modelView': '모델 목록',
  'models.table.instanceView': '인스턴스 목록',
  'models.table.category': '분류',
  'models.instance.currentRun': '현재 실행',
  'models.instance.previousRun': '이전 실행',
  'models.instance.startHistory': '실행 이력',
  'models.instance.startHistory.tips':
    '최근 오류로 자동 재시작되기 직전의 실행 로그를 표시합니다.',
  'models.instance.logs.waiting': '로그 생성 대기 중…',
  'models.instance.logs.waitTimeout':
    '로그 대기 시간이 초과되었습니다. 다시 시도하세요.',
  'models.instance.logs.workerUnreachable': '노드에 연결할 수 없습니다.',
  'models.instance.logs.workerTimeout': '노드 요청 시간이 초과되었습니다.',
  'models.instance.logs.historyUnavailable':
    '선택한 이전 실행의 로그를 더 이상 사용할 수 없습니다.',
  'models.instance.logs.historyChanged':
    '인스턴스가 다시 시작되어 현재 노드에서 앞서 선택한 과거 로그를 계속 읽을 수 없습니다.',
  'models.instance.logs.emptySnapshot': '이번 실행에는 로그 출력이 없습니다.',
  'models.instance.logs.requestFailed': '인스턴스 로그를 읽을 수 없습니다.',
  'models.instance.logs.downloading': '다운로드 중… {size}',
  'models.instance.logs.downloadingPercent': '다운로드 중… {percent}%',
  'models.form.lora.label': 'LoRA 어댑터',
  'models.form.lora.add': 'LoRA 어댑터 추가',
  'models.form.lora.select': 'LoRA 선택',
  'models.form.lora.name': 'LoRA 이름',
  'models.form.lora.rule.empty': '값을 입력하세요.',
  'models.form.lora.rule.duplicate': 'LoRA 이름은 중복될 수 없습니다.',
  'models.catalog.dimensions': '{size}차원',
  'models.catalog.maxTokens': '최대 {size}개 토큰',
  'models.catalog.syncAudio': '음성 및 영상 동기화',
  'models.square.readyTargets': '준비된 대상',
  'models.view.grid': '카드 보기',
  'models.view.list': '목록 보기',
  'models.table.replicas.hint':
    '준비된 복제본 수 / 설정된 복제본 수입니다. 배포를 중지해도 역할별 설정은 유지됩니다.',
  'models.category.llm': '대화 생성',
  'models.category.embedding': '벡터 임베딩',
  'models.category.reranker': '검색 결과 재순위화',
  'models.category.image': '이미지 생성',
  'models.category.video': '동영상 생성',
  'models.category.text_to_speech': '음성 합성',
  'models.category.speech_to_text': '음성 인식',
  'models.category.decision': '의사 결정',
  'models.catalog.builtin': '내장 모델 카탈로그',
  'models.catalog.vision': '비전',
  'models.catalog.tools': '도구 호출',
  'models.catalog.reasoning': '추론',
  'models.catalog.context': '컨텍스트 {size}',
  'models.catalog.source.title': '모델 카탈로그 소스',
  'models.catalog.source.empty.hint':
    '사용자 지정 URL은 공식 모델 카탈로그를 완전히 대체합니다. 문서에 include_platform_entries: true를 지정하면 공식 콘텐츠 위에 추가됩니다.',
  'models.catalog.source.official':
    '이 버전에 포함된 모델 카탈로그를 바탕으로 TokenFlash에서 배포하는 공식 카탈로그를 반영합니다.',
  'models.form.pd.enable': '활성화',
  'models.form.pd.unresolved.vendor_not_in_cluster':
    '클러스터에 {vendor} 가속기가 없습니다(현재 보유: {vendors}).',
  'models.form.pd.unresolved.vendors_unknown':
    '아직 클러스터의 가속기 정보를 읽지 못해 전송 방식을 결정할 수 없습니다.',
  'models.form.pd.unresolved.no_built_in_recipe':
    '{backend} × {vendors} 조합에 맞는 내장 방식이 없습니다. ‘사용자 지정’ 전송 방식에서 연결 매개변수를 직접 지정할 수 있습니다.',
  'models.form.pd.unresolved.multiple_vendors':
    '이 그룹을 실행할 수 있는 가속기 제조사가 여러 곳입니다({vendors}). PD 그룹은 여러 제조사의 장치를 함께 사용할 수 없습니다. 한 곳을 지정하세요.',
  'models.form.pd.unresolved.no_preferred_recipe':
    '적합한 방식이 여러 개이지만 우선 방식으로 지정된 항목이 없습니다.',
  'models.form.pd.unresolved.thisEngine': '이 엔진',
  'models.form.mode.dynamoPd': 'Dynamo P/D 분리',
  'models.form.mode.dynamoPd.tips':
    'NVIDIA GPU 2개를 사용합니다. Dynamo 프런트엔드는 CPU만 사용합니다.',
  'models.form.mode.dynamoSglangPd': 'Dynamo SGLang P/D 분리',
  'models.form.mode.dynamoSglangPd.tips':
    'NVIDIA GPU 2개에서 SGLang Prefill과 Decode를 각각 실행하고 NIXL로 KV 캐시를 전송합니다.',
  'models.form.pd.dynamo.lmcache':
    'Prefill 역할의 ‘런타임 → 사용자 지정 이미지’에 LMCache와 호환되는 이미지를 입력하세요. Prefill 복제본마다 로컬 캐시용으로 호스트 메모리 1GiB를 예약합니다.',
  'models.form.pd.dynamo.requirements':
    'Dynamo 1.7.1에는 P/D 분리, NVIDIA Docker 워커 노드 및 관리자가 설정한 전용 etcd가 필요합니다. Frontend는 CPU만 사용합니다.',
  'models.form.pd.enable.tips':
    '프리필(Prefill)과 디코딩(Decode)을 별도 인스턴스로 나누면 네트워크 홉과 KV 전송이 한 번씩 추가됩니다. 동시 요청 수가 적거나 프롬프트가 짧거나 접두사 캐시 적중률이 매우 높으면 통합 배포가 대체로 더 빠릅니다. 먼저 벤치마크를 실행한 후 결정하는 것이 좋습니다.',
  'models.form.pd.mode': '전송 방식',
  'models.form.pd.mode.tips':
    '연결 매개변수(커넥터, 포트 및 상대 주소)는 선택한 모드에 따라 자동으로 결정되므로 직접 설정할 필요가 없습니다.',
  'models.form.pd.mode.custom.tips':
    '사용자 지정 모드에서는 PD 연결이 자동으로 설정되지 않습니다. 각 역할의 KV 전송 매개변수, 연결 포트 및 상대 주소를 직접 설정하세요.',
  'models.form.pd.mode.backend.mismatch':
    '{targets} 엔진이 필요하지만 현재 엔진은 {backend}입니다. 역할마다 다른 엔진을 사용하려면 ‘사용자 지정’ 모드를 선택하세요.',
  'models.form.pd.mode.runtime.mismatch':
    '{runtime} 가속기가 필요하지만 {scope, select, partition{선택한 파티션} other{현재 클러스터}}에는 {vendors} 장치만 있습니다.',
  'models.form.pd.mode.only.custom':
    '현재 엔진과 가속기 조합에 맞는 내장 레시피가 없습니다. ‘사용자 지정’ 모드에서 커넥터, 포트 및 핸드셰이크 변수를 직접 입력할 수 있습니다.',
  'models.form.pd.vendor': '가속기 제조사',
  'models.form.pd.vendor.tips':
    '현재 클러스터에서 여러 제조사의 가속기로 이 그룹을 실행할 수 있습니다. 제조사마다 KV 전송 경로가 달라 하나의 PD 그룹에서 혼용할 수 없습니다. 배포할 파티션을 선택하세요.',
  'models.form.pd.replicas.moved': 'PD 배포의 복제본 수는 역할별로 설정합니다.',
  'models.form.pd.disabled.gguf':
    'PD 분리는 vLLM / SGLang 엔진만 지원합니다. 현재 모델은 GGUF 형식입니다.',
  'models.form.pd.disabled.backend':
    'PD 분리는 vLLM / SGLang 엔진만 기본 지원합니다. 다른 엔진은 ‘사용자 지정’ 모드에서 사용할 수 있습니다.',
  'models.form.pd.disabled.schedule':
    'PD 배포에서는 아직 예약 확장 및 축소를 지원하지 않습니다. 역할별 복제본 수를 조정하세요.',
  'models.form.pd.igwStagePolicy':
    'IGW는 두 단계 모두 --policy를 사용합니다. 기존 --prefill-policy 및 --decode-policy는 적용되지 않습니다.',
  'models.form.pd.lora.cleared':
    '현재 PD 분리와 LoRA를 동시에 사용할 수 없습니다. LoRA 설정을 비활성화했습니다. 저장 후 적용됩니다.',
  'models.form.pd.scheduling.cleared':
    'PD 배포에서는 역할별로 GPU와 스케줄링 정책을 설정합니다. 모델 수준의 선택을 지웠으므로 필요에 따라 각 역할에서 다시 설정하세요.',
  'models.form.pd.cache.cleared':
    'PD 배포에서는 역할별로 KV 캐시를 설정합니다. 모델 수준의 설정을 지웠으므로 필요한 역할의 설정에서 개별적으로 선택하세요.',
  'models.form.roles': '역할 설정',
  'models.form.roles.prefill': 'Prefill',
  'models.form.roles.decode': 'Decode',
  'models.form.roles.router': 'Router',
  'models.form.roles.override': '직접 설정',
  'models.form.roles.inherited': '상속',
  'models.form.roles.backend.inherit': '상위 설정 상속',
  'models.form.roles.group.backend': '엔진 및 이미지',
  'models.form.roles.group.parameters': '엔진 매개변수 및 환경 변수',
  'models.form.roles.group.scheduling': '리소스 및 스케줄링',
  'models.form.roles.group.backend.tips':
    '변경하지 않으면 모델의 엔진과 이미지를 사용합니다.',
  'models.form.roles.group.scheduling.tips':
    '변경하지 않으면 스케줄러가 위의 토폴로지 선호도에 따라 사용할 가속기를 결정합니다.',
  'models.form.roles.group.cache': '공유 KV 캐시',
  'models.form.roles.replicas': '복제본 수',
  'models.form.roles.router.command.custom.placeholder':
    'Router 명령 전체를 입력하거나 비워 두면 백엔드 정의를 재사용합니다.',
  'models.form.roles.router.command.custom.tips':
    '전체 명령을 입력하거나 선택한 백엔드에 정의된 명령을 재사용하세요.',
  'models.form.roles.router.command.priority':
    '명령 우선순위는 현재 역할 → 백엔드 버전 → 백엔드 기본값 → PD 방식입니다. 상위 설정을 상속해도 상위 추론 명령은 상속하지 않습니다.',
  'models.form.roles.router.command.help': '템플릿 설명 및 예시',
  'models.form.roles.router.command.title': 'Router 명령 템플릿',
  'models.form.roles.router.command.examples': '명령 예시',
  'models.form.roles.router.command.variables': '변수 설명',
  'models.form.roles.router.command.copy': '예시 복사',
  'models.form.roles.router.command.example.current':
    '현재 PD 방식의 시작 명령',
  'models.form.roles.router.command.example.generic':
    '엔드포인트를 하나씩 전달',
  'models.form.roles.router.command.example.join':
    '쉼표로 구분된 엔드포인트 목록',
  'models.form.roles.router.command.example.note':
    '예시 전체를 ‘실행 명령’에 복사하세요. 엔진이 준비되면 P/D 주소가 자동으로 입력됩니다.',
  'models.form.roles.router.command.example.generic.note':
    '사용자 지정 CLI 구문 예시입니다. your-router와 flags를 이미지에 있는 실제 프로그램과 인수로 바꾸세요.',
  'models.form.roles.router.command.vars.workerIp':
    '현재 Router가 실행되는 노드의 IP 주소입니다.',
  'models.form.roles.router.command.vars.port':
    '현재 Router에 할당된 서비스 포트입니다. 서비스가 이 포트에서 수신 대기해야 합니다.',
  'models.form.roles.router.command.vars.ports':
    'Router의 이름이 지정된 포트입니다. 선택한 PD 방식에서 Prometheus 포트를 할당한 경우에만 사용할 수 있습니다.',
  'models.form.roles.router.command.vars.peers':
    '현재 그룹에서 준비된 모든 엔드포인트의 목록입니다. 여러 인스턴스도 포함됩니다. for로 순회하고 for 안의 목록 이름은 중괄호로 감싸지 마세요.',
  'models.form.roles.router.command.vars.peerUrl':
    '루프에서 현재 엔드포인트의 HTTP URL입니다. decode 순회 시 d.url을 사용할 수 있습니다.',
  'models.form.roles.router.command.vars.peerAddress':
    '루프에서 현재 엔드포인트의 IP 주소와 서비스 포트입니다.',
  'models.form.roles.router.command.vars.peerPorts':
    '현재 엔드포인트의 이름이 지정된 포트입니다. bootstrap은 선택한 PD 방식에서 해당 포트를 할당한 경우에만 사용할 수 있습니다.',
  'models.form.roles.router.command.vars.urls':
    '해당 엔드포인트의 URL 문자열 목록입니다. 먼저 join을 적용한 다음 전체 표현식을 출력용 중괄호로 감싸세요. 목록 전체를 직접 출력할 수 없습니다.',
  'models.form.roles.router.command.vars.modelName':
    '배포에서 외부에 서비스를 제공할 때 사용하는 모델 이름입니다.',
  'models.form.roles.router.command.syntax':
    '변수, 단일 단계 for 루프 및 join을 지원합니다. 알 수 없는 변수는 거부되며 런타임 값이 누락되면 시작할 수 없습니다.',
  'models.form.roles.router.command.membership':
    'P/D 엔드포인트를 참조하는 명령은 구성원이 변경될 때 다시 확장되고 Router가 재시작됩니다. 고정 주소는 직접 관리해야 합니다.',
  'models.form.roles.router.routeArgs': '라우팅 인수',
  'models.form.roles.router.routeArgs.tips':
    'Router의 시작 인수가 표시됩니다. 미리 입력된 값은 수정하거나 삭제할 수 있으며 자리표시자는 시작할 때 실제 값으로 바뀝니다.',
  'models.form.roles.router.locality':
    'CPU만 사용합니다. 시스템이 Prefill / Decode와 가까운 노드를 자동으로 선택합니다.',
  'models.form.roles.router.workerAllocation': '노드 할당',
  'models.form.roles.router.workerSelect': '노드 선택기',
  'models.form.roles.router.scheduletype.tips':
    '자동: 노드 선택기와 일치하는 장비 중 이 그룹의 Prefill / Decode를 이미 실행 중인 노드를 우선합니다. 수동: 노드 한 대를 직접 지정합니다.',
  'models.form.roles.router.workerSelector.tips':
    '레이블로 후보를 좁힙니다. 일치하는 장비 중 이 그룹의 Prefill / Decode와 가장 가까운 장비를 우선합니다.',
  'models.form.roles.cache.tips':
    '연결 방식과 우선순위는 시스템이 결정하므로 설정할 필요가 없습니다.',
  'models.form.pd.mode.custom.confirm.title':
    '사용자 지정 모드로 전환하시겠습니까?',
  'models.form.pd.mode.custom.confirm.reason':
    '사용자 지정 모드와 TokenFlash가 관리하는 KV 캐시는 함께 사용할 수 없습니다.',
  'models.form.pd.mode.custom.confirm.effects':
    '전환 후 모델과 모든 역할의 캐시 설정이 다음과 같이 변경됩니다.',
  'models.form.pd.mode.custom.confirm.disable': 'KV 캐시 비활성화',
  'models.form.pd.mode.custom.confirm.clear': '캐시 설정 지우기',
  'models.form.pd.mode.custom.confirm.save':
    '변경 사항은 모델을 저장한 후 적용됩니다.',
  'models.form.pd.mode.custom.confirm.ok': '캐시를 끄고 전환',
  'models.form.roles.cache.custom.conflict':
    '사용자 지정 PD 모드에서는 엔진 매개변수에 --kv-transfer-config를 직접 지정해야 하며 캐시 서비스를 함께 선택할 수 없습니다.',
  'models.state.pending': '대기 중',
  'models.state.pending.noReadyInstances':
    '현재 준비된 인스턴스가 없습니다. 각 인스턴스의 상태에서 자세한 내용을 확인하세요.',
  'models.state.partial': '일부 준비 완료',
  'models.state.running': '실행 중',
  'models.state.error': '오류',
  'models.form.speculativeDecoding': '추측 디코딩',
  'models.pd.tag': 'PD',
  'models.pd.roles.detail': '역할별 상태',
  'models.pd.degraded.cache':
    '일부 구성원에 공유 KV 캐시가 연결되지 않았습니다. 인스턴스를 펼쳐 원인을 확인하세요.',
  'models.pd.degraded.ratio':
    '준비된 구성원 수가 요청한 수보다 적어 현재 줄어든 용량으로 서비스를 제공하고 있습니다.',
  'models.form.roles.override.empty':
    '이 그룹에 입력된 값이 없어 ‘모델 수준 설정 상속’으로 저장됩니다. 사용자 지정 설정을 유지하려면 한 항목 이상 입력하세요.',
  'models.form.pd.mode.cleared':
    'PD 분리를 끄면서 PD 모드를 지웠습니다. 다시 선택하세요.',
  'models.form.pd.engineVersion.below':
    '이 PD 모드가 지원하는 백엔드 버전은 {range}입니다. 선택한 내장 버전은 {version}입니다. 배포할 수는 있지만 시작에 실패하거나 비정상적으로 작동할 수 있습니다.',
  'models.form.pd.inProcessVersion.below':
    'PD와 프로세스 내부 캐시를 함께 사용할 때 지원하는 백엔드 버전은 {range}입니다. 선택한 내장 버전은 {version}입니다. 배포할 수는 있지만 시작에 실패하거나 비정상적으로 작동할 수 있습니다.',
  'models.form.pd.cacheServiceVersion.below':
    'PD와 {provider} 캐시 서비스를 함께 사용할 때 지원하는 백엔드 버전은 {range}입니다. 선택한 내장 버전은 {version}입니다. 배포할 수는 있지만 시작에 실패하거나 비정상적으로 작동할 수 있습니다.',
  'models.pd.degraded.pairing':
    '같은 장비에 배치된 Prefill과 Decode 구성원이 한 쌍도 없어 모든 KV 전송이 네트워크를 거칩니다. RDMA가 없는 환경에서는 보통 분리하지 않을 때보다 느립니다. 한 쌍 이상을 같은 장비에 배치하거나 두 역할 모두 같은 장비의 GPU를 선택하세요.',
  'models.pd.degraded.gather':
    '토폴로지 목표 미달: 구성원이 요구 조건보다 더 넓게 분산되어 있습니다.',
  'models.pd.degraded.scaleOut':
    '엄격 모드에서는 이 그룹이 같은 토폴로지 도메인 내에 있어야 하므로 추가할 구성원이 아직 배치되지 않았습니다. 기존 구성원은 정상적으로 서비스를 제공하며 확장만 중단된 상태입니다. 해당 구성원의 상태 메시지에서 원인을 확인한 후 도메인 내에 여유 공간을 확보하거나 토폴로지 제약을 완화하거나 복제본 수를 원래대로 되돌리세요.',
  'models.pd.degraded.engineVersion':
    '고정한 엔진 버전이 선택한 PD 방식의 지원 범위보다 낮습니다. 자체 빌드 이미지에는 별도 버전 번호가 있을 수 있어 배포는 허용되지만 필요한 기능이 없을 수 있습니다. 예를 들어 SGLang 0.5.7 미만에서는 축소 시 제외된 구성원의 등록을 해제할 수 없어 해당 구성원이 계속 트래픽을 받습니다.',
  'models.pd.degraded.pairingUnverified':
    'TokenFlash가 Prefill과 Decode의 일부 설정이 서로 호환되는지 확인할 수 없습니다. 한 역할에서 --max-model-len, --block-size, --kv-cache-layout 등의 값을 직접 지정하고 다른 역할에서는 엔진 기본값을 사용하는 경우가 흔합니다. 엔진이 값을 자동으로 선택할 때도 발생합니다. 예를 들어 한 역할의 --dtype은 auto이고 다른 역할은 float16인 경우입니다.\n\n배포를 계속할 수 있습니다. 위와 같은 경우에는 TokenFlash에서 검증할 수 있도록 두 역할 모두 해당 매개변수에 구체적인 값을 지정하세요.',
  'models.pd.degraded.pairingTP':
    '구성원에 실제로 할당된 가속기 수로 다시 계산한 유효 텐서 병렬 처리 수준이 이 PD 방식의 요구 사항을 충족하지 않습니다. NIXL에서는 Decode가 Prefill 이상이어야 하며 Ascend Mooncake에서는 Prefill이 Decode 이상이어야 합니다. 가속기를 고정하지 않고 --tensor-parallel-size도 지정하지 않은 역할은 배치 전에 확인할 값이 없어 사전 검사에서 감지할 수 없습니다. 두 역할 모두 --tensor-parallel-size를 설정하거나 요구 사항에 맞는 수의 가속기를 할당하세요.',
  'models.pd.admission.infeasible':
    '현재 가용 연산 자원으로 이 그룹을 배치할 수 없습니다(필요: {required}, 가용: {available}). 복제본 수를 줄이거나 분할 가능한 가속기 유형을 선택하거나 노드를 추가하세요.',
  'models.pd.ratio.waiting':
    '비율 {configured}(현재 {current}, {role} 대기 중)',
  'models.instance.state.initializing': '초기화 중',
  'models.instance.state.pending': '대기 중',
  'models.instance.state.running': '실행 중',
  'models.instance.state.scheduled': '스케줄링 완료',
  'models.instance.state.error': '오류',
  'models.instance.state.downloading': '다운로드 중',
  'models.instance.state.unknown': '알 수 없음',
  'models.instance.state.analyzing': '분석 중',
  'models.instance.state.starting': '시작 중',
  'models.instance.state.unreachable': '연결 불가',
  'models.instance.state.draining': '드레이닝 중',
  'models.instance.draining.tips':
    '인스턴스를 중지하고 있습니다. 모든 워크로드가 중지될 때까지 인스턴스 기록이 유지됩니다.',
  'models.pd.group.restarting.brief': '재시작 중…',
  'models.pd.group.restarting.progress':
    '기존 워크로드가 모두 중지되면 통신 그룹을 다시 구성합니다. 현재 {ready}/{total} 준비 완료.',
  'models.pd.group.restart.confirm':
    '이 변경에는 PD 그룹 전체의 재시작이 필요합니다. 먼저 인스턴스 {total}개를 모두 중지한 뒤 새 설정으로 다시 만듭니다. 이 기간에는 모델을 사용할 수 없습니다.',
  'models.pd.instance.stale':
    '이 인스턴스는 이전 설정으로 실행 중입니다. 그룹 전체를 다시 시작하면 변경 사항이 적용됩니다.',
  'models.pd.stale':
    '설정이 변경되었습니다. 적용하려면 배포를 다시 시작하세요.',
  'models.pd.recreation.paused':
    '설정이 변경되어 오류가 발생한 인스턴스의 자동 재시작과 누락된 인스턴스의 자동 재생성이 일시 중지되었습니다. 배포를 중지하고 모든 인스턴스가 제거될 때까지 기다린 후 배포를 시작해 새 설정을 적용하세요.',
  'models.pd.instance.delete.stale':
    '이 PD 배포의 설정 변경 사항을 적용하려면 재시작해야 합니다. 이 인스턴스를 삭제하면 자동으로 다시 생성되지 않습니다. 배포 전체를 다시 시작해 설정을 적용하고 복제본을 복원하세요.',
  'models.restart.failed': '모델을 다시 시작하지 못했습니다.',
  'models.stale.tag': '재시작 필요',
  'models.pd.group.id': '그룹',
  'models.pd.ratio': '비율',
  'models.form.roles.managed': '시스템 관리',
  'models.form.roles.managed.tips':
    '이 역할을 시작할 때 사용하는 인수와 환경 변수입니다. 미리 입력된 값은 편집하거나 삭제할 수 있습니다.',
  'models.form.roles.managed.params.tips':
    '이 역할의 엔진 시작 인수입니다. 미리 입력된 값은 편집하거나 삭제할 수 있습니다.',
  'models.form.roles.managed.env.tips':
    '이 역할의 환경 변수입니다. 미리 입력된 값은 편집하거나 삭제할 수 있습니다.',
  'models.form.roles.env.mode': '역할 환경 변수 모드',
  'models.form.roles.env.merge': '상속 후 재정의',
  'models.form.roles.env.replace': '이 역할의 변수만 사용',
  'models.form.roles.resources': '리소스',
  'models.form.roles.resources.cpu': 'CPU(코어)',
  'models.form.roles.resources.memory': '메모리(GiB)',
  'models.form.roles.cpuonly': 'CPU만 사용',
  'models.form.gather.title': '토폴로지 선호도',
  'models.form.gather.target.auto': '자동',
  'models.form.gather.target.auto.tips':
    '배치 가능한 위치 중 전송 속도가 가장 빠른 위치 선택',
  'models.form.gather.target.host': '같은 노드',
  'models.form.gather.target.host.tips': 'Prefill / Decode를 같은 노드에 배치',
  'models.form.gather.target.layer': '동일 {layer}',
  'models.form.gather.target.tips':
    '이 그룹의 구성원 간 전송 경로에 필요한 최소 등급입니다. 같은 가속기 도메인 내의 전송은 같은 랙 내의 전송보다 빠르므로 여러 랙에 걸친 도메인도 조건을 충족합니다. Router는 가속기를 사용하지 않아 이 제약에서 제외됩니다.',
  'models.form.gather.unmet': '배치할 수 없는 경우',
  'models.form.gather.unmet.prefer': '그래도 배포',
  'models.form.gather.unmet.prefer.tips':
    '차선의 위치에 배치하고 모델에 ‘토폴로지 목표 미달’ 표시',
  'models.form.gather.unmet.must': '배포 거부',
  'models.form.gather.unmet.must.tips':
    '전송 속도가 더 느린 위치에는 배포하지 않습니다.',
  'models.form.gather.fits': '배치 가능',
  'models.form.gather.fits.domain': '{domain}에 배치 가능',
  'models.form.gather.short':
    '여유가 가장 많은 {domain}의 가용량은 {available}이며 필요한 용량은 {needed}입니다.',
  'models.form.gather.noRoom':
    '이 등급에서는 배치할 수 있는 도메인이 없습니다.',
  'models.form.gather.unknown':
    '노드 {count}대의 용량을 읽을 수 없어 현재 이 사양의 사용 가능 여부를 판단할 수 없습니다.',
  'models.form.gather.declare':
    '클러스터의 ‘토폴로지’에서 랙을 설정하면 더 넓은 범위의 등급을 선택할 수 있습니다.',
  'models.form.gather.largeGroup':
    '이 규모에서는 토폴로지나 위 선택과 무관하게 요청의 최소 약 {percent}%가 같은 장비에서 처리됩니다. 복제본 수로 계산한 하한이며 실제 비율은 그룹이 몇 대의 장비에 분산되는지에 따라 달라집니다. 배포 후 그룹 요약에서 확인할 수 있습니다. KV 전송 지역성을 높이려면 더 작은 분리 그룹을 여러 개 배포하는 방안을 고려하세요.',
  'models.form.gather.spanning':
    '{role} 역할에 가속기 {gpus}개가 필요하지만 이 클러스터에서 한 장비에 탑재된 가속기는 최대 {widest}개입니다. 각 구성원이 장비 전체를 점유하므로 P와 D가 장비를 공유하지 못하며 동일 장비 매칭 비율은 0입니다. KV는 항상 장비 간에 전송되므로 위 토폴로지 등급이 전송 범위를 어느 계층까지 제한하는지 확인하세요.',
  'models.form.gather.checking': '배치할 수 있는 등급 확인 중…',
  'models.form.gather.unavailable':
    '현재 배치할 수 있는 등급을 확인할 수 없어 기본 항목만 표시합니다.',
  'models.form.gather.retry': '다시 시도',
  'models.form.groupSettings': '그룹 수준 설정',
  'models.form.groupSettings.tips':
    '역할별로 구분할 수 없는 설정입니다. 같은 값이 Prefill과 Decode에 모두 적용됩니다.',
  'models.form.gather.goFill': '입력하러 가기',
  'models.form.gather.infeasible.warning':
    '현재 용량으로는 이 그룹을 배포할 수 없습니다. 저장하면 여유 공간이 생길 때까지 대기합니다. ‘가능한 한 가깝게’로 변경하거나 복제본 수 또는 복제본당 가속기 수를 줄이세요. 장비 간에 KV를 전송하면 속도가 느려집니다.',
  'models.pd.membership.dynamic':
    '동적 확장 및 축소를 지원합니다. TokenFlash가 API로 Router 구성원을 갱신하므로 구성원이 변경되어도 Router를 다시 만들 필요가 없습니다.',
  'models.pd.membership.restart':
    '동적 구성원 업데이트를 지원하지 않습니다. 확장 또는 축소, 구성원 재생성이나 재시작 후 TokenFlash가 Router를 자동으로 다시 만듭니다. 이때 서비스가 잠시 중단되고 처리 중인 요청이 끊길 수 있습니다.',
  'models.pd.membership.manual':
    '이 Router는 사용자가 관리합니다. 확장 또는 축소하거나 구성원이 변경되면 구성원 주소와 bootstrap 정보를 갱신하고 필요한 경우 Router를 다시 시작하세요.',
  'models.pd.instance.delete.restart':
    '누락된 구성원을 다시 만든 후 TokenFlash가 Router를 다시 만듭니다. 이때 서비스가 잠시 중단되고 처리 중인 요청이 끊길 수 있습니다.',
  'models.pd.instance.delete.manual':
    'TokenFlash가 누락된 구성원을 다시 만듭니다. 직접 관리하는 Router의 구성원 주소와 bootstrap 정보도 갱신하고 필요한 경우 Router를 다시 시작하세요.',
  'models.pd.membership.updating': 'Router 구성원을 불러오는 중',
  'models.form.volumeMounts': '볼륨 마운트',
  'models.form.volumeMounts.tips.k8s':
    'Kubernetes PVC를 마운트하려면 워크로드 네임스페이스에 이미 존재하는 PVC를 참조해야 합니다.',
  'models.form.volumeMounts.add': '볼륨 마운트 추가',
  'models.form.volumeMounts.type': '마운트 유형',
  'models.form.volumeMounts.type.hostPath': '호스트 경로',
  'models.form.volumeMounts.type.pvc': 'Kubernetes PVC',
  'models.form.volumeMounts.hostPath': '호스트 경로',
  'models.form.volumeMounts.hostPath.rootNotAllowed':
    '루트 디렉터리 /는 호스트 마운트 경로로 사용할 수 없습니다.',
  'models.form.volumeMounts.claimName': 'PVC 이름',
  'models.form.volumeMounts.claimName.invalid':
    'PVC 이름은 DNS-1123 규격을 따라야 합니다.',
  'models.form.volumeMounts.subPath': '하위 경로',
  'models.form.volumeMounts.subPath.invalid':
    '하위 경로는 ..을 포함하지 않는 상대 경로여야 합니다.',
  'models.form.volumeMounts.mountPath': '컨테이너 마운트 경로',
  'models.form.volumeMounts.mountPath.duplicate':
    '컨테이너 마운트 경로는 중복될 수 없습니다.',
  'models.form.volumeMounts.mountPath.reserved':
    '컨테이너 마운트 경로가 시스템 예약 디렉터리와 충돌합니다.',
  'models.form.volumeMounts.path.absolute':
    '경로는 /로 시작하는 절대 경로여야 합니다.',
  'models.form.volumeMounts.path.traversal':
    '경로에 상위 디렉터리 참조(..)를 포함할 수 없습니다.',
  'models.form.volumeMounts.pvc.k8sOnly':
    'Kubernetes 클러스터에서만 PVC를 마운트할 수 있습니다.',
  'models.form.volumeMounts.readOnly': '읽기 전용 마운트',
  'models.form.volumeMounts.role.tips':
    '기본적으로 배포 수준의 볼륨 마운트를 상속합니다. 이 역할에만 적용할 마운트 목록으로 재정의할 수 있습니다.',
  'models.form.volumeMounts.role.inherit': '상속',
  'models.form.volumeMounts.role.override': '덮어쓰기',
  'models.form.volumeMounts.role.overrideEmpty': '빈 목록으로 재정의됨',
  'models.form.volumeMounts.role.inheritingCount':
    '배포 수준의 볼륨 마운트 {count}개를 상속하고 있습니다.',
  'models.form.volumeMounts.role.inheritingNone':
    '배포 수준의 볼륨 마운트를 상속하고 있습니다(미설정).'
};
