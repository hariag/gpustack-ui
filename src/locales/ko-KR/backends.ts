export default {
  'backends.title': '백엔드',
  'backend.button.add': '백엔드 추가',
  'backend.button.marketplace': '커뮤니티 마켓',
  'backend.button.browseMarketplace': '커뮤니티 마켓 둘러보기',
  'backend.button.edit': '백엔드 편집',
  'backend.versions': '버전 목록',
  'backend.defaultVersion': '기본 버전',
  'backend.version': '버전',
  'backend.imageName': '이미지 이름',
  'backend.runCommand': '실행 명령',
  'backend.framework': '프레임워크',
  'backend.builtin': '내장',
  'backend.custom': '직접 설정',
  'backend.community': '커뮤니티',
  'backend.isDefault': '기본값',
  'backend.availableFrameworks': '지원 프레임워크',
  'backend.addVersion': '버전 추가',
  'backend.filter.framework': '프레임워크별 필터',
  'backend.export.yaml': 'YAML 내보내기',
  'backend.mode.form': '양식 모드',
  'backend.mode.yaml': 'YAML 모드',
  'backend.form.family': '호환 엔진',
  'backend.form.family.tips':
    '백엔드가 해당 엔진의 시작 매개변수와 분산 추론을 지원하는 경우에만 선택하세요.',
  'backend.form.healthCheckPath': '상태 검사 경로',
  'backend.form.defaultEntrypoint': '기본 이미지 진입점 명령',
  'backend.form.defaultExecuteCommand': '기본 실행 명령',
  'backend.form.defaultExecuteCommand.tips':
    "'{{'model_path'}}', '{{'port'}}', '{{'worker_ip'}}', '{{'model_name'}}' 자리표시자는 배포 시 실제 값으로 대체됩니다.",
  'backend.form.defaultBackendParameters': '기본 백엔드 매개변수',
  'backend.form.flagFormat': '매개변수 형식',
  'backend.form.flagFormat.tips':
    '옵션 이름과 값을 연결하는 형식입니다. 비워 두면 일괄 변환하지 않고 각 매개변수의 기존 형식을 유지합니다.',
  'backend.form.flagFormat.space': '공백으로 구분 (--key value)',
  'backend.form.flagFormat.equal': '등호로 연결 (--key=value)',
  'backend.form.commonParameters': '자주 쓰는 백엔드 매개변수',
  'backend.form.commonParameters.tips':
    '모델 배포 시 선택 가능한 백엔드 매개변수로 표시됩니다.',
  'backend.form.versionConfig': '버전 설정',
  'backend.form.addParameter': '매개변수 추가',
  'backend.form.noVersion': '추가된 버전 없음',
  'backend.noVersion': '버전을 찾을 수 없습니다',
  'backend.versionInfo.autoImage': '실행 시 자동 선택',
  'backend.version.rules.builtin': '이름은 "-custom"으로 끝나야 합니다',
  'backend.version.no.tips':
    '내장 백엔드의 사용자 지정 버전 이름은 "-custom"으로 끝나야 합니다.',
  'backend.backend.rules.custom':
    '사용자 지정 백엔드 이름은 "-custom"으로 끝나야 합니다.',
  'backend.quickConfig': '빠른 설정',
  'backend.version.default.not.exists': '{versions}에 기본 버전이 없습니다.',
  'backend.replaceEntrypoint': '이미지 진입점 명령 재정의',
  'backend.entrypoint': '이미지 진입점 명령',
  'backend.entrypoint.tips':
    '지정하면 이미지에 정의된 ENTRYPOINT를 무시하고 아래 명령으로 컨테이너를 시작합니다.',
  'backend.form.defaultEnvironment': '기본 환경 변수',
  'backend.recommendModels': '추천 모델',
  'backend.filter.source': '출처별 필터',
  'backend.community.title': '커뮤니티 백엔드 마켓',
  'backend.form.add.hint':
    'vLLM, SGLang, MindIE 등 내장 백엔드의 다른 버전이 필요하면 해당 백엔드에 새 버전을 추가하세요. 별도의 사용자 지정 백엔드를 만들 필요가 없습니다.',
  'backend.source.title': '백엔드 출처',
  'backend.source.builtin.title': '내장 백엔드',
  'backend.source.builtin.official':
    'TokenFlash에서 배포하는 내장 백엔드(vLLM, SGLang, MindIE, VoxBox)의 이미지 버전을 따릅니다.',
  'backend.source.community.title': '커뮤니티 백엔드',
  'backend.source.community.official':
    '이 버전에 포함된 커뮤니티 백엔드 목록을 바탕으로 TokenFlash에서 배포하는 공식 목록을 따릅니다.',
  'backend.source.router.title': '내장 라우터',
  'backend.source.router.official':
    'TokenFlash의 PD 분리 배포용 공식 vLLM Router, SGLang Router 및 MindIE-Motor 이미지 버전을 따릅니다. 라우터 버전 카탈로그 자체를 변경하는 경우에만 사용자 지정 URL을 설정하세요. 프라이빗 레지스트리의 이미지만 사용하는 경우에는 필요하지 않습니다.',
  'backend.source.router.empty.hint':
    '사용자 지정 URL은 공식 라우터 버전 카탈로그 전체를 대체합니다. 프라이빗 레지스트리에서 이미지만 가져오려면 레지스트리 또는 네임스페이스를 재정의하세요.',
  'backend.source.router.siblingHint':
    '내장 백엔드에 사용자 지정 runner.py.json 주소가 설정되어 있습니다. 같은 디렉터리의 라우터 카탈로그 주소를 입력할 수 있습니다. {url}',
  'backend.source.router.siblingHint.fill': '입력',
  'backend.yaml.error.unquotedDate':
    '양식 모드로 전환할 때 따옴표 없는 날짜 값은 지원되지 않습니다. 텍스트로 저장하려면 따옴표로 묶으세요.',
  'backend.yaml.error.numericVersionName':
    '숫자로만 된 버전 이름은 따옴표로 묶으세요(예: "24.10").'
};
