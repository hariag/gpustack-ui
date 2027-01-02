export default {
  'clusters.yaml.container_namespace':
    '워커, 러너 및 런타임 기본 이미지의 네임스페이스',
  'clusters.yaml.worker_ifname':
    '워커 주소에 사용할 네트워크 인터페이스입니다. 지정하지 않으면 자동으로 감지됩니다.',
  'clusters.yaml.benchmark_dir': '벤치마크 파일 디렉터리',
  'clusters.yaml.benchmark_max_duration_seconds':
    '벤치마크 1회당 제한 시간(초)',
  'clusters.yaml.benchmark_image_repo': '벤치마크 러너 이미지 저장소',
  'clusters.yaml.gateway_namespace': '게이트웨이의 Kubernetes 네임스페이스',
  'clusters.yaml.intro':
    '워커 설정 예시입니다. 적용할 항목의 주석만 해제하세요.',
  'clusters.yaml.paths': '디렉터리',
  'clusters.yaml.images': '컨테이너 이미지',
  'clusters.yaml.network': '서비스 및 네트워크',
  'clusters.yaml.device':
    '워커에서 사용하는 네트워크 인터페이스를 지정하세요. 서비스와 메트릭에는 서로 다른 포트를 사용하세요.',
  'clusters.yaml.reserve': '시스템에 예약할 메모리와 GPU 메모리(GiB)',
  'clusters.yaml.tls': '서버 인증서 검증을 활성화된 상태로 유지하세요.',
  'clusters.yaml.monitor': '모니터링 및 프록시',
  'clusters.yaml.chart':
    '위 양식에 없는 항목만 여기에서 Helm 값으로 지정하세요.',
  'clusters.yaml.merge':
    '자동으로 생성된 설정을 덮어씁니다. 목록은 전체가 교체됩니다.',
  'clusters.yaml.scope':
    '최상위 키는 TokenFlash에 적용됩니다. Operator 설정은 tokenflash-operator 아래에 작성하세요.',
  'clusters.yaml.component':
    '클러스터에 별도로 설치된 구성 요소만 설치 대상에서 제외하세요.',
  'clusters.yaml.warning':
    'Operator를 시작하려면 Kueue와 Node Feature Discovery의 CRD가 필요합니다.',
  'clusters.yaml.loss':
    '이 릴리스에서 설치한 구성 요소를 비활성화하면 Workload와 ClusterQueue 등의 리소스가 삭제될 수 있습니다.',
  'clusters.yaml.invalidPort':
    'worker_port와 worker_metrics_port는 1~65535 범위의 정수로 지정하세요.',
  'clusters.yaml.samePort':
    '서비스와 메트릭의 포트 번호가 같을 수 없습니다. 기본값은 각각 10150과 10151입니다.',
  'clusters.yaml.debug': '디버그 로그 활성화',
  'clusters.yaml.cache_dir': '캐시 디렉터리',
  'clusters.yaml.log_dir': '로그 디렉터리',
  'clusters.yaml.bin_dir': '실행 파일 디렉터리',
  'clusters.yaml.system_default_container_registry': '기본 컨테이너 레지스트리',
  'clusters.yaml.image_name_override': '컨테이너 이미지 이름 재정의',
  'clusters.yaml.image_repo': '컨테이너 이미지 저장소',
  'clusters.yaml.gateway_mode': '게이트웨이 모드',
  'clusters.yaml.gateway_kubeconfig': '게이트웨이 kubeconfig 파일 경로',
  'clusters.yaml.service_discovery_name': '서비스 검색 이름',
  'clusters.yaml.huggingface_token': 'Hugging Face 액세스 토큰',
  'clusters.yaml.insecure_tls':
    '서버 인증서 검증을 건너뜁니다. 일반적으로 이 옵션을 끈 상태로 유지하세요.',
  'clusters.yaml.disable_worker_metrics': '워커 메트릭 수집 비활성화',
  'clusters.yaml.kv_transfer_ifname':
    'NIXL KV 전송에 사용할 기본 인터페이스입니다(예시 ens5f0). 개별 워커 설정이 우선합니다.',
  'clusters.yaml.worker_port': '워커 서비스 포트(기본값 10150)',
  'clusters.yaml.worker_metrics_port': '워커 메트릭 포트(기본값 10151)',
  'clusters.yaml.service_port_range':
    '추론 서비스 포트 범위(기본값 40000-40063)',
  'clusters.yaml.ray_port_range': 'Ray 포트 범위(기본값 41000-41999)',
  'clusters.yaml.system_reserved': '시스템 예약 메모리',
  'clusters.yaml.ram': '예약 메모리(GiB)',
  'clusters.yaml.vram': '예약 GPU 메모리(GiB)',
  'clusters.yaml.pipx_path': 'pipx 실행 파일 경로',
  'clusters.yaml.tools_download_base_url': '도구 다운로드 기본 URL',
  'clusters.yaml.proxy_mode': '추론 요청 연결 모드',
  'clusters.yaml.legacy': '더 이상 사용되지 않으며 설정해도 적용되지 않습니다.',
  'clusters.yaml.chartPort':
    'worker.port와 worker.metricsPort는 1~65535 범위의 정수로 지정하세요.',
  'clusters.yaml.chartSamePort':
    'Helm 값을 적용하면 서비스와 메트릭 포트가 같아집니다. 노드 설정과 Helm 값을 모두 확인하세요.',
  'clusters.title': '클러스터',
  'clusters.table.provider': '공급자',
  'clusters.table.deployments': '배포',
  'clusters.button.add': '클러스터 추가',
  'clusters.button.addCredential': '자격 증명 추가',
  'clusters.button.editCredential': '클라우드 자격 증명 편집',
  'clusters.filterBy.cluster': '클러스터별 필터',
  'clusters.add.cluster': '{cluster} 클러스터 추가',
  'clusters.edit.cluster': '{cluster} 편집',
  'clusters.provider.custom': '직접 설정',
  'clusters.button.register': '클러스터 등록',
  'clusters.button.addNodePool': '노드 풀 추가',
  'clusters.button.add.credential': '{provider} 자격 증명 추가',
  'clusters.credential.title': '클라우드 자격 증명',
  'clusters.credential.filter.allProviders': '모든 제조사',
  'clusters.credential.signinToCreate':
    '아직 {name} 계정이 없으신가요? <a href="{link}" target="_blank">로그인 또는 가입</a> 후 생성하세요.',
  'clusters.credential.token': '액세스 토큰',
  'clusters.workerpool.region': '리전',
  'clusters.workerpool.zone': '가용 영역',
  'clusters.workerpool.instanceType': '인스턴스 유형',
  'clusters.workerpool.replicas': '복제본 수',
  'clusters.workerpool.batchSize': '배치 크기',
  'clusters.workerpool.osImage': '운영 체제 이미지',
  'clusters.workerpool.volumes': '스토리지 볼륨',
  'clusters.workerpool.format': '파일 시스템 형식',
  'clusters.workerpool.size': '용량(GiB)',
  'clusters.workerpool.title': '노드 풀',
  'clusters.workerpool.cloudOptions': '클라우드 설정 추가',
  'clusters.workerpool.volumes.add': '스토리지 볼륨 추가',
  'clusters.create.provider.self': '자체 구축 환경',
  'clusters.create.provider.cloud': '클라우드 환경',
  'clusters.create.steps.selectProvider': '환경 선택',
  'clusters.create.configBasic': '기본 설정',
  'clusters.create.execCommand': '명령 실행',
  'clusters.create.supportedGpu': '지원 GPU',
  'clusters.create.skipfornow': '지금은 건너뛰기',
  'clusters.create.noImages': '사용 가능한 이미지 없음',
  'clusters.create.noInstanceTypes': '사용 가능한 인스턴스 유형 없음',
  'clusters.create.noRegions': '사용 가능한 리전 없음',
  'clusters.workerpool.batchSize.desc':
    '노드 풀에서 동시에 생성할 노드 수입니다.',
  'clusters.create.addworker.tips':
    '아래 명령을 실행하기 전에 <a href={link} target="_blank">사전 요구 사항</a>을 충족하는지 확인하세요.',
  'clusters.create.addCommand.tips':
    '추가할 노드에서 아래 명령을 실행하여 클러스터에 가입시키세요.',
  'clusters.create.addCommand.k8s.tips':
    '등록할 Kubernetes 클러스터에서 아래 명령을 실행하여 Kubernetes 리소스를 생성하고 클러스터를 등록하세요.',
  'clusters.create.addCommand.k8s.version.warning':
    'Kubernetes 1.23 이상이 필요합니다. GPU 서비스를 사용하려면 Kubernetes 1.27 이상이 필요합니다.',
  'cluster.create.checkEnv.tips':
    '아래 명령으로 환경이 준비되었는지 확인하세요.',
  'clusters.create.register.tips':
    '추가할 Kubernetes 클러스터에서 아래 명령을 실행하여 노드를 클러스터에 추가하세요.',
  'cluster.provider.comingsoon': '출시 예정',
  'clusters.addworker.nvidiaNotes-01':
    '노드에 아웃바운드 IP 주소가 여러 개라면 <span class="bold-text">WORKER_IP</span>에 사용할 IP를 지정하세요. <span class="bold-text">hostname -I | xargs -n1</span> 명령으로 확인할 수 있습니다.',
  'clusters.addworker.nvidiaNotes-02':
    '노드에 모델 디렉터리가 이미 있으면 해당 경로를 지정하여 마운트할 수 있습니다.',
  'clusters.addworker.hygonNotes':
    '<span class="bold-text">/opt/hyhal</span> 또는 <span class="bold-text">/opt/dtk</span>가 없으면 해당 Hygon 설치 경로를 가리키는 심볼릭 링크를 생성하세요.\n  <span class="desc-fill line-6">ln -s /path/to/hyhal /opt/hyhal</span>\n  <span class="desc-fill line-6">ln -s /path/to/dtk /opt/dtk</span>',
  'clusters.addworker.corexNotes':
    '<span class="bold-text">/usr/local/corex</span> 디렉터리가 없으면 Iluvatar CoreX SDK 설치 경로를 가리키는 심볼릭 링크를 생성하세요.\n    <span class="bold-text">ln -s /path/to/corex /usr/local/corex</span>',
  'clusters.addworker.metaxNotes':
    '<span class="bold-text">/opt/mxdriver</span> 또는 <span class="bold-text">/opt/maca</span> 디렉터리가 없으면 MetaX 드라이버 및 SDK 설치 경로를 가리키는 심볼릭 링크를 생성하세요.\n    <span class="desc-fill">ln -s /path/to/mxdriver /opt/mxdriver</span>\n    <span class="desc-fill">ln -s /path/to/maca /opt/maca</span>',
  'clusters.addworker.cambriconNotes':
    '<span class="bold-text">/usr/local/neuware</span> 디렉터리가 없으면 Cambricon 설치 경로를 가리키는 심볼릭 링크를 생성하세요.\n  <span class="bold-text">ln -s /path/to/neuware /usr/local/neuware</span>',
  'clusters.addworker.hygonNotes-02':
    '장치가 감지되지 않으면 <span class="bold-text">--env ROCM_SMI_LIB_PATH=/opt/hyhal/lib</span> 옵션을 제거해 보세요.',
  'clusters.addworker.ascendNotes':
    'Ascend A5(Ascend 950)를 사용하는 경우 <span class="bold-text">--volume /:/host:ro</span>를 추가해 호스트 루트 디렉터리 <span class="bold-text">/</span>를 컨테이너에 읽기 전용으로 마운트하세요. 그러면 TokenFlash가 호스트에 있는 <span class="bold-text">/etc/hccl_rootinfo.json</span>, <span class="bold-text">/lib/route.conf</span>, <span class="bold-text">/etc/hixlep</span> 등의 설정을 확인할 수 있습니다. Host RoCE 사용 시 현재 런타임(예: 0.2.10)에서 해당 디렉터리를 자동으로 마운트하지 않으면 수동 읽기 전용 마운트 <span class="bold-text">--volume /etc/hixlep:/etc/hixlep:ro</span>를 유지하세요.',
  'clusters.addworker.selectCluster': '클러스터 선택',
  'clusters.addworker.selectCluster.tips':
    '<span class="bold-text">Docker 이외</span>의 클러스터는 클러스터 페이지에서 등록하거나 노드 풀을 관리하세요.',
  'clusters.addworker.selectGPU': 'GPU 제조사 선택',
  'clusters.addworker.selectGPU.multiTag': '복수 선택 가능',
  'clusters.addworker.selectHardware': '하드웨어 유형 선택',
  'clusters.addworker.selectHardware.subtitle':
    '이 클러스터에 워커를 배포할 모든 하드웨어 유형을 선택하세요',
  'clusters.addworker.cpuNode.tips':
    'GPU가 없는 모든 노드에 워커를 배포합니다. 제어 영역과 GPU 노드가 같은 클러스터에 있고 CPU 노드에 워커를 실행하지 않으려면 선택하지 마세요.',
  'clusters.addworker.noWorkerSelected.error':
    '하드웨어 유형을 하나 이상 선택하세요. CPU 노드와 GPU 제조사를 모두 선택하지 않으면 워커가 배포되지 않습니다.',
  'clusters.addworker.checkEnv': '환경 점검',
  'clusters.addworker.checkEnv.cpuOnlyTips':
    'CPU 전용 클러스터를 등록하고 있습니다. 아래 명령으로 Kubernetes 클러스터에 준비된 노드가 하나 이상 있는지 확인하세요.',
  'clusters.addworker.specifyArgs': '매개변수 지정',
  'clusters.addworker.dtkVersion': 'DTK 버전',
  'clusters.addworker.runCommand': '명령 실행',
  'clusters.addworker.specifyWorkerIP': '노드 IP',
  'clusters.addworker.detectWorkerIP': '노드 IP 자동 감지',
  'clusters.addworker.specifyWorkerAddress': '노드 외부 주소',
  'clusters.addworker.detectWorkerAddress': '노드 외부 주소',
  'clusters.addworker.detectWorkerAddress.tips':
    '지정하지 않으면 노드 IP를 사용합니다.',
  'clusters.addworker.externalIP.tips':
    'VPC 또는 사설망에서 실행 중이라면 TokenFlash 서버에서 접근 가능한 노드의 외부 주소를 지정하세요.',
  'clusters.addworker.enterWorkerIP': '노드 IP 입력',
  'clusters.addworker.enterWorkerIP.error': '노드 IP를 입력하세요',
  'clusters.addworker.enterWorkerAddress': '노드 외부 주소 입력',
  'clusters.addworker.enterWorkerAddress.error': '노드 외부 주소를 입력하세요',
  'clusters.addworker.kvTransferInterface.tips':
    '내장 vLLM NIXL 및 SGLang NIXL 배포에 적용됩니다. 네트워크 인터페이스가 여러 개라면 KV 전송에 사용할 인터페이스를 지정하세요.',
  'clusters.addworker.findRdmaPorts': 'RDMA 포트 조회',
  'clusters.addworker.rdmaPorts.tips':
    '노드 호스트에서 이 명령을 실행하고 KV 전송에 사용할 활성 HCA 포트를 입력하세요. 여러 포트는 쉼표로 구분하세요.',
  'clusters.addworker.extraVolume': '추가 볼륨 마운트',
  'clusters.addworker.cacheVolume': '캐시 볼륨 마운트',
  'clusters.addworker.cacheVolume.tips':
    '모델 캐시 디렉터리를 직접 지정하려면 마운트할 경로를 입력하세요.',
  'clusters.addworker.configSummary': '설정 요약',
  'clusters.addworker.gpuVendor': 'GPU 제조사',
  'clusters.addworker.workerIP': '노드 IP',
  'clusters.addworker.workerExternalIP': '노드 외부 주소',
  'clusters.addworker.notSpecified': '지정되지 않음',
  'clusters.addworker.autoDetect': '자동 감지',
  'clusters.addworker.extraVolume.holder':
    '예: /data/models (경로는 /로 시작하며 여러 경로는 쉼표로 구분)',
  'clusters.addworker.cacheVolume.holder': '예: /data/cache (경로는 /로 시작)',
  'clusters.addworker.vendorNotes.title': '{vendor} 장치 유의 사항',
  'clusters.addworker.amdNotes-01':
    '<span class="bold-text">/opt/rocm</span> 디렉터리가 없으면 ROCm 설치 경로를 가리키는 심볼릭 링크를 생성하세요.\n    <span class="bold-text">ln -s /path/to/rocm /opt/rocm</span>',
  'clusters.addworker.amdNotes-02':
    '호스트에서 여러 ROCm 버전을 관리하는 경우 장치 감지 오류를 방지하려면 <span class="bold-text">/opt/rocm/lib</span>를 마운트해야 합니다.',
  'clusters.addworker.message.success_single':
    '클러스터에 새 노드 {count}대를 추가했습니다.',
  'clusters.addworker.message.success_multiple':
    '클러스터에 새 노드 {count}대를 추가했습니다.',
  'clusters.create.serverUrl': 'TokenFlash 서버 URL',
  'clusters.create.workerConfig': '노드 설정',
  'clusters.chartValues.title': '차트 값(YAML)',
  'clusters.chartValues.tip':
    'TokenFlash Helm 차트의 원래 키를 사용하며 서버에서 계산한 값 위에 그대로 병합합니다. 위에 별도 필드가 없는 기능도 차트와 하위 차트에서 지원하면 여기에서 설정할 수 있습니다. 예를 들어 클러스터에 이미 있는 구성 요소를 끌 수 있습니다. Helm과 마찬가지로 목록은 추가되지 않고 전체가 교체됩니다.',
  'clusters.chartValues.reapply.tip':
    '클러스터 설정을 저장해도 Kubernetes는 변경되지 않습니다. ‘클러스터 등록’에서 매니페스트를 다시 받아 적용하세요. 클러스터 내부의 Job이 매니페스트 설정을 실제 릴리스 설정과 비교하여 차이가 있을 때만 업그레이드합니다.',
  'clusters.chartValues.doc.chart': '차트 값',
  'clusters.chartValues.doc.operator': 'Operator 차트',
  'clusters.chartValues.error.invalidYaml': 'YAML 형식 오류: {reason}',
  'clusters.chartValues.error.notJson':
    '{path} 값이 문자열, 숫자, 불리언, 목록 또는 매핑에 해당하지 않습니다. YAML에서 날짜 또는 바이너리로 해석되어 그대로 전달할 수 없습니다. 텍스트를 유지하려면 따옴표로 묶으세요.',
  'clusters.chartValues.error.unsafeInteger':
    '{path}의 정수가 정확하게 표현할 수 있는 범위를 초과했습니다. YAML 구문 분석 시 이미 반올림되어 다른 값이 전송됩니다. 원래 숫자를 유지하려면 따옴표로 묶으세요.',
  'clusters.chartValues.error.notMapping':
    '차트 값에는 YAML 키-값 매핑을 사용해야 합니다. 단일 값이나 배열은 사용할 수 없습니다.',
  'clusters.edit.registration.changed.tip':
    '노드 등록 시 적용되는 설정을 변경했습니다. 변경 사항을 적용하려면 대상 클러스터에서 등록 명령을 다시 실행하세요.',
  'clusters.addworker.containerName': '워커 컨테이너 이름',
  'clusters.addworker.containerName.tips': '워커 컨테이너의 이름을 지정하세요.',
  'clusters.addworker.dataVolume': 'TokenFlash 데이터 볼륨',
  'clusters.addworker.dataVolume.tips':
    'TokenFlash의 데이터 저장 경로를 지정하세요.',
  'clusters.table.ip.internal': '내부',
  'clusters.table.ip.external': '외부',
  'clusters.form.serverUrl.tips':
    '노드에서 TokenFlash 서버에 직접 접근할 수 없으면 접근 가능한 외부 서버 주소를 지정하세요. 예: {example}',
  'clusters.form.setDefault': '기본값으로 설정',
  'clusters.form.setDefault.tips': '배포 시 사용할 기본 클러스터입니다.',
  'clusters.addworker.noClusters': '사용 가능한 Docker 클러스터가 없습니다',
  'clusters.create.steps.complete.tips': '클러스터를 생성했습니다.',
  'clusters.create.steps.complete': '완료',
  'clusters.create.steps.configure': '설정',
  'clusters.create.dockerTips1': '다음으로 이 클러스터에 노드를 추가하세요.',
  'clusters.create.dockerTips2':
    '이 단계를 건너뛰고 나중에 클러스터 목록에서 추가할 수도 있습니다.',
  'clusters.create.k8sTips1': '다음으로 기존 Kubernetes 클러스터를 등록하세요.',
  'clusters.create.k8sTips2':
    '이 단계를 건너뛰고 나중에 클러스터 목록에서 등록할 수도 있습니다.',
  'clusters.addworker.theadNotes':
    '<span class="bold-text">/usr/local/PPU_SDK</span> 디렉터리가 없으면 T-Head PPU SDK 설치 경로를 가리키는 심볼릭 링크를 생성하세요. <span class="bold-text">ln -s /path/to/PPU_SDK /usr/local/PPU_SDK</span>',
  'clusters.addworker.theadNotes-02':
    'T-Head PPU는 CDI(Container Device Interface)를 통해 장치를 연결합니다. CDI 사양을 생성할 수 있도록 <span class="bold-text">/var/run/cdi</span> 디렉터리를 사용할 수 있는지 확인하세요.',
  'clusters.addworker.intelNotes':
    'Intel GPU는 Docker의 CDI(Container Device Interface)를 통해 장치를 연결합니다. Docker에서 CDI를 활성화하고 사양을 생성할 수 있도록 <span class="bold-text">/var/run/cdi</span> 디렉터리를 준비하세요. CDI 정책은 워커 전체에 적용되므로 여러 제조사의 장치가 있는 호스트(예: Intel + NVIDIA)에서는 <span class="bold-text">nvidia-ctk</span> 등의 도구로 다른 제조사의 CDI 사양도 생성하세요.',
  'clusters.addworker.denglinNotes':
    'Denglin GPU에는 <span class="bold-text">dlrt</span> 컨테이너 런타임이 필요합니다. 워커를 추가하기 전에 Docker에 등록하세요. DLRT가 워커 컨테이너에 DLML과 장치 노드를 주입합니다.',
  'clusters.addworker.nvidiaNotes':
    'TokenFlash 내장 추론 백엔드에는 <span class="bold-text">CUDA 12.8</span> 이상이 필요합니다. NVIDIA 드라이버가 <span class="bold-text">570</span> 이상인지 확인하세요.',
  'clusters.volume.confirmExistingPath':
    '이 클러스터에 등록된 데이터 볼륨이 없습니다. 각 노드의 실제 데이터 디렉터리를 확인하고 호스트 경로를 입력하세요. 설정을 저장해도 파일은 이동하지 않습니다.',
  'clusters.volume.title': '볼륨 마운트',
  'clusters.volume.name': '볼륨 이름',
  'clusters.volume.mountPath': '컨테이너 내부 경로',
  'clusters.volume.mountPath.format': '경로는 /로 시작해야 합니다',
  'clusters.volume.readOnly': '읽기 전용',
  'clusters.volume.sourceType': '스토리지 소스',
  'clusters.volume.sourceType.hostPath': '호스트 경로',
  'clusters.volume.sourceType.pvc': '영구 볼륨 클레임(PVC)',
  'clusters.volume.sourceType.configMap': '컨피그맵(ConfigMap)',
  'clusters.volume.hostPath.path': '호스트 경로',
  'clusters.volume.hostPath.type': '경로 유형',
  'clusters.volume.hostPath.type.directory': '디렉터리',
  'clusters.volume.hostPath.type.directoryOrCreate': '디렉터리(없으면 생성)',
  'clusters.volume.hostPath.type.file': '파일',
  'clusters.volume.hostPath.type.fileOrCreate': '파일(없으면 생성)',
  'clusters.volume.hostPath.type.socket': '소켓',
  'clusters.volume.hostPath.type.charDevice': '문자 장치',
  'clusters.volume.hostPath.type.blockDevice': '블록 장치',
  'clusters.volume.pvc.claimName': 'PVC 이름',
  'clusters.volume.pvc.readOnly': '읽기 전용',
  'clusters.volume.configMap.name': 'ConfigMap 이름',
  'clusters.volume.configMap.optional': '선택 사항',
  'clusters.volume.add': '볼륨 마운트 추가',
  'clusters.systemDefaultContainerRegistry.title': '기본 컨테이너 레지스트리',
  'clusters.systemDefaultContainerRegistry.tip':
    '이 클러스터의 TokenFlash 이미지를 찾는 데 사용할 기본 레지스트리입니다. 지정하지 않으면 서버 기본값을 사용합니다.',
  'clusters.systemDefaultContainerRegistry.dockerHubUnreachable':
    '{provider} 인스턴스에서 Docker Hub에 접근할 수 없습니다. 미러 주소 또는 프라이빗 레지스트리를 입력하세요.',
  'clusters.k8sOptions.title': 'Kubernetes 배포 옵션',
  'clusters.imageCredentials.title': '레지스트리 자격 증명',
  'clusters.imageCredentials.add': '자격 증명 추가',
  'clusters.imageCredentials.registry': '레지스트리 주소',
  'clusters.imageCredentials.username': '사용자 이름',
  'clusters.imageCredentials.password': '비밀번호',
  'clusters.nodeSelector.title': '노드 선택기',
  'clusters.nodeSelector.tip':
    '각 워커 DaemonSet의 Pod에 nodeSelector로 적용합니다. 레이블이 일치하는 노드에서만 워커가 실행됩니다.',
  'clusters.operatorImage.title': 'Operator 이미지',
  'clusters.operatorImage.tip':
    'TokenFlash Operator의 컨테이너 이미지를 재정의합니다. 비워 두면 서버 기본값을 사용합니다.',
  'clusters.namespace.title': '네임스페이스',
  'clusters.namespace.tip':
    '클러스터 매니페스트 생성 시 사용할 Kubernetes 네임스페이스입니다. 비워 두면 tokenflash-system을 사용합니다.',
  'clusters.clusterType.title': '클러스터 유형',
  'clusters.modelService.title': '모델 서비스',
  'clusters.modelService.tip':
    '모델 API 공개 및 토큰 기반 서비스 등 대규모 모델 추론과 API 제공에 적합합니다.',
  'clusters.gpuInstances.title': 'GPU 서비스',
  'clusters.gpuInstances.tip':
    '대화형 개발, 학습 작업, 사용자 지정 실행 환경 등 필요에 따라 GPU 컴퓨팅 리소스를 할당하는 데 적합합니다.',
  'clusters.gpuInstances.staticAddress': 'GPU 서비스 고정 접속 주소',
  'clusters.gpuInstances.staticAddress.tip':
    'Operator가 클러스터의 GPU 인스턴스에 접근할 때 사용하는 고정 주소입니다(예: LoadBalancer VIP). 기본값은 빈칸이며 호스트 IP로 접속 주소를 생성합니다. 변경 사항은 새로 만든 인스턴스에만 적용되며 기존 인스턴스 주소는 바뀌지 않습니다.',
  'clusters.gpuInstances.derivedFromNode': '노드에서 인스턴스 유형 자동 생성',
  'clusters.gpuInstances.derivedFromNode.tip':
    'Operator가 노드 하드웨어에 따라 인스턴스 유형과 해당 대기열을 자동으로 생성할지 설정합니다. 켜면 노드 사양별로 인스턴스 유형을 만듭니다. 끄면 리소스 사양만 동기화하며 모든 인스턴스 유형은 관리자가 직접 정의해야 합니다. 기본값은 켜짐입니다.',
  'clusters.gpuInstances.mixedOnNode': '노드별 혼합 인스턴스 유형 허용',
  'clusters.gpuInstances.mixedOnNode.tip':
    '같은 노드에서 가속기 유형과 CPU 전용 유형을 모두 제공할 수 있는지 설정합니다. 켜면 노드가 지원 가능한 모든 유형에 포함됩니다. 끄면 가속기 노드는 가속기 유형만, CPU 전용 노드는 범용 유형만 제공합니다. 기본값은 켜짐입니다.',
  'clusters.gpuInstances.setting.enabled': '사용',
  'clusters.gpuInstances.setting.disabled': '사용 안 함',
  'clusters.gpuInstances.setting.unmanaged':
    '관리하지 않음(클러스터 자체 설정 유지)',
  'clusters.topology.title': '토폴로지 설정',
  'clusters.topology.load.failed': '토폴로지를 불러오지 못했습니다.',
  'clusters.topology.save.failed': '저장하지 못했습니다.',
  'clusters.topology.preview.failed': '이 매핑으로 미리 볼 수 없습니다.',
  'clusters.topology.preview.noWorkers':
    '이 클러스터에는 아직 노드가 없습니다.',
  'clusters.topology.preview.capacity':
    '노드 {workers}대 · GPU {gpus}개 · 미할당 {free}',
  'clusters.topology.cluster': '클러스터',
  'clusters.topology.discard.ok': '변경 사항 취소',
  'clusters.topology.field.region': '리전',
  'clusters.topology.field.zone': '가용 영역',
  'clusters.topology.field.room': '전산실',
  'clusters.topology.field.row': '랙 열',
  'clusters.topology.field.rack': '랙',
  'clusters.topology.field.switch': '액세스 스위치',
  'clusters.topology.field.acceleratorDomain': '가속기 도메인',
  'clusters.topology.field.host': '호스트',
  'clusters.topology.field.region.tips': '클라우드 리전 또는 데이터 센터',
  'clusters.topology.field.zone.tips': '클라우드 가용 영역 또는 전산실',
  'clusters.topology.field.room.tips': '전산실',
  'clusters.topology.field.row.tips': '랙이 속한 열',
  'clusters.topology.field.rack.tips': '랙',
  'clusters.topology.field.switch.tips':
    '직접 입력하거나 Topograph 등의 도구로 기록',
  'clusters.topology.field.acceleratorDomain.tips':
    '장치에서 보고하지 않을 경우 직접 입력',
  'clusters.topology.overview.workers': '노드 {count}대',
  'clusters.topology.overview.domains': '{field} {count}개',
  'clusters.topology.overview.unfilled':
    '노드 {count}대에 {field} 값이 없습니다',
  'clusters.topology.previewing': '● 미리 보는 중',
  'clusters.topology.previewing.long':
    '● 미리 보는 중 · 기본 패널에 저장되지 않은 매핑이 표시됩니다',
  'clusters.topology.view.table': '표',
  'clusters.topology.view.tree': '트리',
  'clusters.topology.search.placeholder': '호스트 검색',
  'clusters.topology.columns': '열 설정',
  'clusters.topology.columns.fields': '토폴로지 계층',
  'clusters.topology.columns.manage': '계층 관리',
  'clusters.topology.columns.mapping': '계층 관리',
  'clusters.topology.batch.button': '계층 값 설정',
  'clusters.topology.batch.title': '계층 값 설정',
  'clusters.topology.batch.selected': '{count}대 선택됨',
  'clusters.topology.batch.field': '토폴로지 계층',
  'clusters.topology.batch.value': '레이블 값',
  'clusters.topology.batch.value.placeholder': '레이블 값 선택 또는 입력',
  'clusters.topology.batch.labelKey': '레이블: {key}',
  'clusters.topology.batch.summary':
    '노드 {count}대의 {field} 값을 {value}(으)로 설정합니다',
  'clusters.topology.batch.noWritableLayers':
    '설정 가능한 계층이 없습니다. 먼저 ‘계층 관리’에서 레이블 키를 설정하세요.',
  'clusters.topology.batch.clearHint':
    '입력한 레이블을 제거하면 계층 값이 다른 후보 레이블이나 장치가 보고한 값으로 돌아갈 수 있습니다.',
  'clusters.topology.batch.clearSummary':
    '노드 {count}대에서 이 계층에 기록한 레이블을 제거합니다.',
  'clusters.topology.batch.clearExisting':
    '노드 {count}대의 레이블을 제거합니다: {names}',
  'clusters.topology.batch.overwrite':
    '노드 {count}대의 기존 값을 덮어씁니다: {names}',
  'clusters.topology.batch.overwriteAuto':
    '노드 {count}대에서 장치가 보고한 값을 덮어씁니다',
  'clusters.topology.batch.more': '{names} 등 총 {count}대',
  'clusters.topology.batch.apply': '{count}대에 적용',
  'clusters.topology.toast.setOne':
    '{host}의 {field} 값을 {value}(으)로 설정했습니다',
  'clusters.topology.toast.clearedOne': '{host}의 {field} 값을 지웠습니다',
  'clusters.topology.toast.set':
    '노드 {count}대의 {field} 값을 {value}(으)로 설정했습니다',
  'clusters.topology.toast.cleared': '노드 {count}대의 {field} 값을 지웠습니다',
  'clusters.topology.toast.firstWrite': '이후 스케줄링에만 영향',
  'clusters.topology.undo': '실행 취소',
  'clusters.topology.undo.done': '실행 취소됨',
  'clusters.topology.undo.failed': '실행 취소 실패: {reason}',
  'clusters.topology.cell.fill': '{field} 입력',
  'clusters.topology.cell.unfilled': '계층 값 미설정',
  'clusters.topology.cell.noKeys.tips':
    '먼저 ‘계층 관리’에서 해당 계층의 레이블 키를 설정하세요.',
  'clusters.topology.cell.aria': '{field}, {state}, {host}',
  'clusters.topology.state.unfilled': '미입력',
  'clusters.topology.state.discovered.aria': '{value}, 장치 보고값',
  'clusters.topology.state.override.aria':
    '{value}, 직접 입력한 값으로 덮어쓰기',
  'clusters.topology.state.discovered.tips':
    '장치가 보고한 값입니다({key}). 직접 입력하면 이 값을 덮어씁니다.',
  'clusters.topology.state.override.tips':
    '직접 입력한 값입니다. 지우면 장치가 보고한 값({value})으로 돌아갑니다.',
  'clusters.topology.state.user.tips': '출처 레이블: {key}',
  'clusters.topology.override.confirm':
    '장치가 보고한 값입니다. 직접 입력하면 이 값을 덮어씁니다.',
  'clusters.topology.override.ok': '덮어쓰기',
  'clusters.topology.value.count': '{count}대',
  'clusters.topology.value.create': '“{value}” 만들기',
  'clusters.topology.value.clear': '지우기',
  'clusters.topology.value.empty':
    '선택할 값이 없습니다. 레이블 값을 입력하세요.',
  'clusters.topology.column.menu': '{field} 열 메뉴',
  'clusters.topology.column.fillUnfilled':
    '값이 없는 노드 {count}대에 일괄 입력…',
  'clusters.topology.column.fillBySwitch':
    '액세스 스위치별로 입력({count}개 그룹)…',
  'clusters.topology.source.user': '직접 입력',
  'clusters.topology.source.discovered': '자동',
  'clusters.topology.source.node': 'Kubernetes 노드',
  'clusters.topology.host.online': '온라인',
  'clusters.topology.host.offline': '오프라인',
  'clusters.topology.tree.byLayer': '계층별',
  'clusters.topology.tree.byField': '{field}별',
  'clusters.topology.tree.expandAll': '모두 펼치기',
  'clusters.topology.tree.collapseAll': '모두 접기',
  'clusters.topology.tree.unfilled': '미설정',
  'clusters.topology.tree.unmatched.tips':
    '이 계층에 해당하는 레이블 값을 찾을 수 없는 노드입니다.',
  'clusters.topology.tree.candidateKeys': '후보 레이블 키(하나만 설정해도 됨)',
  'clusters.topology.tree.more': '외 {count}대',
  'clusters.topology.tree.hostCapacity': 'GPU {gpus}개 · 미할당 {free}개',
  'clusters.topology.mapping.title': '계층 관리',
  'clusters.topology.mapping.intro':
    '후보 레이블 키를 기준으로 노드 레이블에서 계층 값을 읽습니다. 키를 위에서부터 확인해 처음으로 비어 있지 않은 값을 사용합니다.',
  'clusters.topology.mapping.keysPriority': '후보 레이블 키(우선순위순)',
  'clusters.topology.mapping.classified': '식별된 노드 {classified} / {total}',
  'clusters.topology.mapping.noKeys': '레이블 키 미설정',
  'clusters.topology.mapping.noKeys.add': '레이블 키 미설정(클릭하여 추가)',
  'clusters.topology.layer.builtin': '[내장]',
  'clusters.topology.layer.labelKeys': '레이블 키',
  'clusters.topology.layer.addKey': '후보 키 추가',
  'clusters.topology.layer.insert': '계층 삽입',
  'clusters.topology.layer.rename': '이름 바꾸기',
  'clusters.topology.layer.rename.tips':
    '표시 이름만 변경합니다. 계층 ID, 레이블 키 및 모델에 저장된 토폴로지 선호도 설정은 그대로 유지됩니다. 비워 두면 기본 이름으로 돌아갑니다. 계층 ID: ',
  'clusters.topology.layer.rename.taken':
    '같은 계층 구조의 다른 단계에서 이미 사용하는 이름입니다.',
  'clusters.topology.layer.disable': '비활성화',
  'clusters.topology.layer.disabled': '(비활성)',
  'clusters.topology.layer.enable': '활성화',
  'clusters.topology.layer.inUse': '모델에서 이 계층을 사용 중입니다',
  'clusters.topology.layer.inUse.tips':
    '다음 모델의 토폴로지 선호도에 이 계층이 지정되어 있어 삭제하면 제약 조건이 사라집니다. 먼저 해당 모델을 수정하세요. 대상 모델: {models}',
  'clusters.topology.layer.name': '이름',
  'clusters.topology.advanced.hostKeys': '내장, 노드 이름 기준',
  'clusters.topology.advanced.locked':
    'TokenFlash 전용 키입니다. 표에서 직접 입력한 값이 이 키에 저장됩니다. 삭제하거나 이동할 수 없습니다.',
  'clusters.topology.advanced.suggestions': '감지된 레이블 키',
  'clusters.topology.advanced.suggestion':
    '노드 {workers}대 · 값 {values}개 · 추정 필드: {field}',
  'clusters.topology.advanced.discard':
    '저장하지 않은 계층 변경 사항을 버리시겠습니까?',
  'clusters.topology.advanced.discard.tips':
    '이번에 변경한 계층과 후보 레이블 키는 저장되지 않습니다.',
  'clusters.topology.advanced.discard.cancel': '계속 편집',
  'clusters.topology.advanced.saved':
    '저장했습니다. 이후의 스케줄링에만 적용되며 실행 중인 그룹은 재배치되지 않습니다.',
  'clusters.topology.keys.workerLabels': '노드 레이블',
  'clusters.topology.keys.placeholder': '레이블 키 입력 또는 선택',
  'clusters.topology.keys.invalid':
    '올바른 Kubernetes 레이블 키가 아닙니다(접두사 최대 253자, 이름 최대 63자, 영숫자 및 - _ . 사용).',
  'clusters.topology.keys.usage':
    '노드 {count}대에 이 레이블 키가 있습니다(값 {values}개).',
  'clusters.topology.keys.exists': '이미 추가된 키입니다.',
  'clusters.topology.custom.title': '계층 추가',
  'clusters.topology.custom.insertHere': '여기에 계층 삽입',
  'clusters.topology.custom.name.placeholder': '계층 이름',
  'clusters.topology.custom.name.required': '이름을 입력하세요.',
  'clusters.topology.custom.name.taken':
    '이미 사용 중이거나 예약된 이름입니다.',
  'clusters.topology.custom.name.tips': '배포 양식의 선택 항목에 표시됩니다.',
  'clusters.topology.custom.position': '계층 구조 내 위치',
  'clusters.topology.custom.slot.insert': '여기에 삽입',
  'clusters.topology.custom.slot.placeholder': '새 계층',
  'clusters.topology.custom.slot.explain':
    '{parent} 하나에 여러 {name} 항목이 있고, {name} 하나에 여러 {child} 항목이 있습니다.',
  'clusters.topology.custom.slot.explain.top':
    '{name} 하나에 여러 {child} 항목이 있습니다.',
  'clusters.topology.custom.keys.tips':
    '사용자 지정 계층에는 전용 키가 없습니다. 표에서 직접 입력하려면 값을 저장할 키를 첫 번째로 지정하세요.',
  'clusters.topology.custom.referenced':
    '‘{name}’ 계층을 삭제할 수 없습니다. 다음 모델의 KV 전송 지역성 설정에서 이 계층을 참조합니다.',
  'clusters.table.gpuLoad': 'GPU 사용률',
  'clusters.table.vramLoad': 'GPU 메모리 사용률',
  'clusters.table.cpuLoad': 'CPU 사용률',
  'clusters.table.ramLoad': '메모리 사용률',
  'clusters.load.avg': '평균',
  'clusters.load.peak': '최고치',
  'clusters.load.onlineGpus': '온라인 GPU',
  'clusters.load.liveSnapshot': '실시간 부하 스냅샷',
  'clusters.load.liveSnapshotHelp':
    '클러스터에서 준비된 노드의 리소스 사용률과 용량 대비 부하를 실시간으로 집계합니다.',
  'clusters.load.noGpus': '이 클러스터에 GPU가 없습니다.',
  'clusters.load.noReadyWorkers': '준비된 노드가 없습니다.',
  'clusters.monitoring.historyHelp':
    '데이터 출처: Prometheus가 클러스터 내 접근이 허용된 노드에서 수집한 하드웨어 모니터링 표본',
  'clusters.monitoring.helpValues':
    '범례 오른쪽에는 마지막 유효 측정값이 표시됩니다. —는 유효한 데이터가 없음을 뜻하며, 0은 실제 측정값입니다.',
  'clusters.monitoring.helpAvgPeak':
    '개별 장치의 부하가 평균에 가려지지 않도록 GPU별, 노드별로 평균과 최댓값을 집계합니다.',
  'clusters.monitoring.vramCapacity': 'GPU 메모리 용량',
  'clusters.monitoring.ramCapacity': '호스트 메모리 용량',
  'clusters.monitoring.gpuUtilHelp':
    '선택한 기간의 클러스터 평균 GPU 사용률과 개별 GPU의 최대 사용률입니다.',
  'clusters.monitoring.vramUtilHelp':
    '선택한 기간의 클러스터 평균 GPU 메모리 사용률과 개별 GPU의 최대 메모리 사용률입니다.',
  'clusters.monitoring.vramCapacityHelp':
    '선택한 기간의 클러스터 전체 GPU 메모리 실사용량과 총 물리 용량을 비교합니다.',
  'clusters.monitoring.cpuUtilHelp':
    '클러스터 노드의 평균 CPU 사용률과 개별 노드의 최대 CPU 사용률입니다.',
  'clusters.monitoring.ramUtilHelp':
    '클러스터 노드의 평균 메모리 사용률과 개별 노드의 최대 메모리 사용률입니다.',
  'clusters.monitoring.ramCapacityHelp':
    '클러스터 전체 노드의 메모리 실사용량과 총 물리 메모리 용량을 비교합니다.',
  'clusters.monitoring.gpuSectionHelp':
    '클러스터 전체의 GPU 및 GPU 메모리 사용률 추이입니다. 개별 GPU에 부하가 집중되는지 확인할 수 있도록 평균과 최댓값을 함께 표시합니다.',
  'clusters.monitoring.hostSectionHelp':
    '클러스터 전체의 호스트 CPU 및 메모리 사용률 추이입니다. 개별 노드에 부하가 집중되는지 확인할 수 있도록 평균과 최댓값을 함께 표시합니다.',
  'clusters.state.ready': '준비 완료',
  'clusters.state.pending': '대기 중',
  'clusters.state.provisioning': '프로비저닝 중',
  'clusters.state.provisioned': '프로비저닝 완료',
  'clusters.load.workerSnapshot':
    '실시간 부하 · 준비된 노드가 보고한 데이터 집계',
  'clusters.monitoring.historyMissing':
    '현재 서비스에서 클러스터의 과거 지표를 제공하지 않습니다(HTTP 404).',
  'clusters.monitoring.loadError': '모니터링 데이터를 불러오지 못했습니다.'
};
