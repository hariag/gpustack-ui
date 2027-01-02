export default {
  'catalog.hub.hfMirror': 'Hugging Face 미러',
  'catalog.hub.hfMirrorHint':
    '공개 모델의 전체 저장소만 다운로드하며 배포 시 버전을 자동으로 고정합니다. 미러 요청에는 액세스 토큰이 포함되지 않습니다. 현재 GGUF 및 단일 파일 배포는 지원하지 않습니다.',
  'catalog.hub.hfMirrorFiles': '미러 미지원',
  'catalog.hub.hfMirrorFilesHint':
    '미러는 전체 저장소 배포만 지원합니다. GGUF 또는 다른 단일 파일을 배포하려면 모델 카탈로그에서 HF_ENDPOINT를 끄고 모델과 파일을 다시 선택하세요.',
  'catalog.hub.hfMirrorRevisionError': '저장소 버전을 고정할 수 없습니다',
  'catalog.hub.hfMirrorRevisionHint':
    '미러에서 유효한 커밋을 반환하지 않았습니다. 다시 시도하거나 모델 카탈로그에서 HF_ENDPOINT를 끄고 플랫폼 기본 소스를 사용하세요.',
  'catalog.hub.hfMirrorScope':
    '현재 브라우저의 내 계정과 현재 조직에만 적용됩니다. 끄면 플랫폼 설정을 따릅니다.',
  'catalog.hub.hfMirrorWriteError':
    '미러 설정을 저장할 수 없습니다. 로그인 상태와 브라우저 저장 권한을 확인하세요.',
  'catalog.hub.builtinSources': '내장 모델 저장소 소스 설정',
  'catalog.hub.chooseVersion': '버전 지정',
  'catalog.hub.notSupported': '현재 지원되지 않음',
  'catalog.hub.versionHint':
    '이 이미지는 고정 버전이 필요합니다. 게시된 태그나 SHA256 다이제스트를 입력하세요. latest는 사용할 수 없습니다.',
  'catalog.hub.versionInput': '이미지 태그 또는 sha256:…',
  'catalog.hub.badVersion':
    '유효한 고정 태그 또는 sha256: 뒤에 소문자 16진수 64자리를 입력하세요.',
  'catalog.hub.unsupportedFamily':
    '현재 vLLM 및 SGLang의 표준 Model-Free NIM 이미지만 지원합니다. 이 이미지 계열은 아직 배포할 수 없습니다.',
  'catalog.hub.invalidReference':
    '이미지 레지스트리 경로나 버전 형식이 지원되지 않습니다. 원본 주소를 확인하세요.',
  'catalog.hub.domestic': '중국 내 소스',
  'catalog.hub.unclassified': '식별 대기 중',
  'catalog.hub.lockRevision': '저장소 버전 고정',
  'catalog.hub.lockImpact':
    '고정한 커밋의 전체 저장소를 다운로드합니다. 각 복제본은 단일 노드에서 실행되며 노드 간 추론은 자동으로 꺼집니다. 다중 역할, 프리필 및 디코딩 분리, LoRA, 추측 디코딩은 지원하지 않습니다.',
  'catalog.hub.lockConflict':
    '현재 설정이 버전 고정과 충돌합니다. 전체 저장소 배포를 사용하고 다중 역할, 프리필 및 디코딩 분리, LoRA, 추측 디코딩을 끄거나 버전 고정을 해제하세요.',
  'catalog.hub.reservedRevision':
    'TOKENFLASH_SOURCE_REVISION 환경 변수를 제거하세요. 저장소 버전은 ‘저장소 버전 고정’에서만 설정할 수 있습니다.',
  'catalog.hub.loaded': '{count}개 불러옴',
  'catalog.hub.builtin': '시스템 내장',
  'catalog.hub.visit': '{name} 열기',
  'catalog.hub.searchImage': '이미지 이름 또는 주소',
  'catalog.hub.searchRepo': '모델 이름 또는 저장소 ID',
  'catalog.hub.images': 'NVIDIA NIM 이미지 · nvcr.io',
  'catalog.hub.emptyImages':
    '현재 카탈로그에 사용 가능한 NVIDIA NIM 이미지가 없습니다.',
  'catalog.hub.emptyRepo': '현재 소스에 사용 가능한 모델이 없습니다.',
  'catalog.hub.copyImage': '이미지 주소 복사',
  'catalog.hub.copyRepo': '저장소 ID 복사',
  'catalog.hub.image': '실행 이미지',
  'catalog.hub.details': '모델 세부 정보',
  'catalog.hub.imageDetails': '이미지 세부 정보',
  'catalog.hub.author': '게시자',
  'catalog.hub.tags': '태그',
  'catalog.hub.categories': '작업 유형',
  'catalog.hub.license': '라이선스',
  'catalog.hub.updated': '업데이트 시각',
  'catalog.hub.downloads': '다운로드 수',
  'catalog.hub.notes': '배포 안내',
  'catalog.hub.unavailable':
    '유효한 저장소 ID 또는 전체 이미지 주소가 없습니다. 카탈로그를 새로 고친 후 다시 시도하세요.',
  'catalog.hub.mismatch':
    '배포 소스 또는 선택한 파일이 변경되었습니다. 카탈로그로 돌아가 다시 선택하세요.',
  'catalog.hub.detailError':
    '세부 정보를 불러올 수 없습니다. 다시 시도하거나 카탈로그를 새로 고치세요.',
  'catalog.hub.platformRecipes': '플랫폼 레시피',
  'catalog.hub.nimRecipes': 'NIM 서비스 레시피'
};
