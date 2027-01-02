export default {
  'nim.profile': 'NIM 프로필(선택 사항)',
  'nim.profileHint':
    '기본적으로 자동 매칭됩니다. 현재 이미지에서 list-model-profiles로 확인한 ID 또는 이름을 입력할 수도 있습니다.',
  'nim.invalidProfile': '유효한 NIM 프로필 ID 또는 이름을 입력하세요.',
  'nim.memoryPercent': 'GPU 메모리 사용률(%)',
  'nim.memoryHint': '비워 두면 이미지 기본값을 사용합니다.',
  'nim.invalidMemory':
    'GPU 메모리 사용률은 1~100 사이의 정수여야 하며 vLLM 내장 설정에만 적용됩니다.',
  'nim.wrongOwner':
    '현재 레시피와 클러스터의 소속 조직이 다릅니다. 클러스터가 속한 조직으로 전환한 후 레시피를 선택하거나 게시하세요.',
  'nim.invalidImage':
    '고정 태그 또는 SHA-256 다이제스트가 지정된 NIM 이미지를 입력하세요. latest는 사용할 수 없습니다.',
  'nim.invalidRecipe':
    '레시피 버전을 사용할 수 없습니다. 조직, 엔진, 상태 및 다이제스트를 확인하세요.',
  'nim.invalidModel':
    '조직 이름/저장소 이름 또는 로컬 모델 디렉터리의 절대 경로를 입력하세요.',
  'nim.invalidRevision': '커밋 ID는 40자리 16진수여야 합니다.',
  'nim.invalidFile': '비어 있지 않은 1MiB 이하의 UTF-8 YAML 파일을 선택하세요.',
  'nim.incompatible':
    '사전 검사를 통과하지 못했습니다. 모델 및 클러스터 설정을 확인하세요.',
  'nim.capacity':
    '클러스터에 필요한 복제본을 모두 배치할 수 없습니다. 리소스를 조정하거나 클러스터를 전환하세요.',
  'nim.stale':
    '설정 또는 조직이 변경되었습니다. 새로고침한 후 사전 검사를 다시 실행하세요.',
  'nim.upload': 'YAML 업로드',
  'nim.remoteURL': '공개 YAML 파일 주소(HTTPS)',
  'nim.remoteHint':
    '공개 직접 링크, 특정 커밋으로 고정된 Git 원본 파일 링크 또는 NGC 다운로드 링크를 사용하세요. 토큰은 포함하지 마세요.',
  'nim.newVersion': '새 버전으로 저장',
  'nim.add': 'NIM 레시피 만들기',
  'nim.publish': '버전 게시',
  'nim.check': '레시피 검증',
  'nim.versionInfo': '버전 정보',
  'nim.version': '레시피 버전',
  'nim.engine': '추론 엔진',
  'nim.description': '버전 설명',
  'nim.yaml': '레시피 파일',
  'nim.validated':
    '검증을 통과했습니다. SHA-256을 확인하세요. 게시한 후에도 별도 배포가 필요합니다.',
  'nim.local': '로컬 모델 디렉터리',
  'nim.dedicated': '모델 전용 NIM',
  'nim.review': 'NIM 배포 확인',
  'nim.deploy': 'NVIDIA NIM 배포',
  'nim.checkDeployment': '배포 사전 검사',
  'nim.runtime': '인스턴스 및 이미지',
  'nim.noCluster':
    '준비된 클러스터가 없습니다. 먼저 클러스터와 워커 노드를 확인하세요.',
  'nim.invalidName':
    '영문자, 숫자, 마침표, 밑줄 및 하이픈만 사용할 수 있습니다. 영문자 또는 숫자로 시작하고 끝나야 합니다.',
  'nim.cluster': '배포 대상 클러스터',
  'nim.mirrorHint':
    '엔진과 버전은 유지하면서 사용 권한이 있는 비공개 이미지로 변경할 수 있습니다.',
  'nim.distributionHint':
    '이미지를 가져올 때 451이 반환되면 사용 권한을 확인한 후 배포업체에서 제공한 전체 이미지 주소를 입력하세요.',
  'nim.distributors': 'NVIDIA 중국 유통 채널',
  'nim.image': 'NIM 이미지 주소',
  'nim.checkpoint': '모델 가중치',
  'nim.source': '가중치 소스',
  'nim.repository': '모델 저장소 ID',
  'nim.localHint':
    '대상 노드가 이 절대 경로의 디렉터리를 읽을 수 있어야 합니다.',
  'nim.revision': '가중치 커밋 ID(선택 사항)',
  'nim.revisionHint':
    '저장소 전체를 다운로드합니다. 비워 두면 소스의 기본 버전을 사용합니다.',
  'nim.dedicatedHint':
    '전용 이미지는 내장 설정을 사용합니다. 가중치의 모델과 정밀도가 이미지에 맞는지 확인하세요. 시작할 때 NVIDIA 서비스에 접근할 수 있습니다.',
  'nim.recipe': 'NIM 레시피',
  'nim.mode': '설정 방식',
  'nim.auto': '이미지 내장 설정',
  'nim.library': '게시된 버전 선택',
  'nim.temporary': '임시 YAML',
  'nim.temporaryHint':
    '사전 검사 시 본인만 볼 수 있는 임시 스냅샷을 저장합니다. 배포할 때 이 스냅샷을 읽습니다.',
  'nim.requires': '해당 기본 이미지를 사용하세요 · ',
  'nim.noRecipe': '이 엔진에서 사용할 수 있는 게시된 레시피가 없습니다.',
  'nim.scheduling': '리소스 및 서비스',
  'nim.category': '모델 유형',
  'nim.unsupportedCategory': '이미지에서 지원하는 유형을 선택하세요 · ',
  'nim.devices': 'GPU 지정',
  'nim.automatic': '자동 스케줄링',
  'nim.deviceHint':
    '비워 두면 자동으로 스케줄링합니다. GPU를 직접 선택하면 각 복제본은 같은 노드에 있는 GPU를 동일한 수만큼 사용합니다. 할당 가능한 GPU 메모리는 스케줄러의 추정치입니다.',
  'nim.deviceError':
    'GPU 목록을 가져올 수 없습니다. 자동 스케줄링은 계속 사용할 수 있습니다.',
  'nim.invalidDevices':
    '같은 노드의 CUDA GPU를 선택해 각 복제본에 같은 수로 할당되도록 하세요.',
  'nim.chooseCategory':
    '이미지에 모델 유형이 명시되지 않았습니다. 실제 가중치에 맞게 선택하세요.',
  'nim.replicas': '복제본 수',
  'nim.route': '모델 라우트 만들기',
  'nim.noRoute': '라우트를 만들지 않음',
  'nim.ready': '배포 사전 검사 통과',
  'nim.verification':
    '제출 후 리소스를 사용하게 됩니다. 배포 목록에서 이미지 가져오기, 가중치 로드, 준비 상태 프로브 및 첫 추론 결과를 확인하세요.',
  'nim.unpinned': '소스 기본 버전 사용, 커밋 고정 안 됨',
  'nim.notEstimated':
    '복제본 배치 미리 보기가 반환되지 않았습니다. 실제 할당은 스케줄링 결과에 따라 결정됩니다.',
  'nim.noPermission': '현재 조직의 관리 권한이 필요합니다.',
  'nim.status': '상태',
  'nim.disabled': '비활성화됨',
  'nim.published': '게시됨',
  'nim.created': '게시 일시',
  'nim.actions': '작업',
  'nim.enableHint': '새 배포에서 이 버전을 사용하도록 허용하시겠습니까?',
  'nim.disableHint':
    '이 버전을 비활성화하고 새 배포에서 사용하지 못하도록 차단하시겠습니까?',
  'nim.search': '이름, 버전, 엔진 또는 다이제스트 검색',
  'nim.snapshotHint':
    '게시된 버전은 읽기 전용입니다. 수정할 때는 새 버전으로 저장하세요.',
  'nim.publishSuccess':
    '레시피 버전을 게시했습니다. 아직 배포되지는 않았습니다.',
  'nim.submitted': '배포를 요청했습니다. 배포 목록에서 진행 상황을 확인하세요.'
};
