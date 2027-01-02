export default {
  'providers.title': '공급자',
  'providers.button.add': '공급자 추가',
  'providers.button.clone': '공급자 복제',
  'providers.row.renderError': '이 항목을 표시할 수 없습니다.',
  'providers.form.tokens.savedTokenlessWarning':
    '이 공급자에 저장된 API 키가 없습니다. 현재 모델을 불러오거나 테스트하려면 키가 필요합니다. 모델을 직접 추가할 수도 있습니다.',
  'providers.table.builtin': '내장',
  'providers.table.providerName': '공급자',
  'providers.table.models': '모델',
  'providers.table.proxy': '프록시',
  'providers.form.tokens.title': 'API 키',
  'providers.form.tokens.add': 'API 키 추가',
  'providers.form.models.add': '모델 추가',
  'providers.form.proxy.enable': '프록시 사용',
  'providers.form.proxy.url': '프록시 URL',
  'providers.form.proxy.timeout': '프록시 시간 제한(초)',
  'providers.form.customConfig': '사용자 지정 설정',
  'providers.form.model.test': '테스트',
  'providers.form.model.test.tips': '연결 테스트(LLM만 지원)',
  'providers.form.target.placeholder': '공급자/모델',
  'providers.form.fallback.token': '예비 API 키',
  'providers.form.custombeckendUrl': '사용자 지정 기본 URL',
  'providers.form.claudeCustomUrl': '사용자 지정 API 주소',
  'providers.form.claudeCustomUrl.tips':
    '입력하면 이 공급자는 Anthropic 프로토콜(/v1/messages)만 제공하며 OpenAI 형식의 요청은 변환되지 않습니다. 비워 두면 OpenAI 프로토콜을 통해 api.anthropic.com에 접속합니다.',
  'providers.form.qwenDomain': '사용자 지정 도메인',
  'providers.form.qwenDomain.tips':
    '선택 사항입니다. 도메인은 Alibaba Cloud Model Studio(DashScope) 콘솔의 워크스페이스에서 확인할 수 있습니다(예: maas.aliyuncs.com). 기본 도메인 dashscope.aliyuncs.com에서는 호환 모드 이미지 생성 API가 제공되지 않으므로 이미지 모델에는 워크스페이스 도메인을 입력하세요.',
  'providers.form.qwenDomain.imageNotice':
    'image 카테고리의 모델을 선택했습니다. 기본 도메인 dashscope.aliyuncs.com에서는 호환 모드 이미지 생성 API를 제공하지 않습니다. 위의 사용자 지정 도메인에 DashScope 워크스페이스 도메인을 입력하세요. 지정하지 않으면 이미지 요청에서 404 오류가 발생합니다.',
  'providers.form.more': '외 {count}개',
  'providers.form.addAll': '모두 추가',
  'providers.form.rules.models': '모델을 하나 이상 선택하세요.',
  'providers.form.rules.tokens': '유효한 API 키를 입력하세요.',
  'providers.form.rules.model': '모델을 선택하세요.',
  'providers.form.rules.absoluteHttpUrl':
    '프로토콜을 포함한 전체 URL을 입력하세요. 포트가 있으면 함께 입력하세요. 예: https://gateway.example.com:8080',
  'providers.form.rules.openaiCustomUrl':
    '프로토콜과 경로를 포함한 전체 URL을 입력하세요. 예: https://gateway.example.com:8080/v1',
  'providers.form.rules.claudeCustomUrl.credentials':
    'URL에 사용자 이름, 비밀번호 등의 인증 정보를 포함할 수 없습니다. 모든 요청의 Host 헤더로 전송될 수 있습니다. 액세스 키는 공급자의 API 키 필드에 입력하세요.',
  'providers.form.rules.claudeCustomUrl.query':
    '이 URL에는 오리진과 선택적 경로 접두사만 지정할 수 있습니다. 쿼리 문자열(?…)과 프래그먼트(#…)는 무시됩니다.',
  'providers.form.rules.qwenDomain':
    '도메인 이름만 입력하세요. 443 이외의 포트를 사용하는 경우 포트도 포함하세요. 예: maas.aliyuncs.com 또는 my-gateway.example.com:8443',
  'providers.form.model.duplicate': '같은 모델이 이미 있습니다.',
  'providers.table.registerRoute': '라우트 등록',
  'providers.form.azureServiceUrl': 'Azure OpenAI 서비스 URL',
  'providers.form.ollamaServerHost': 'Ollama 서버 주소',
  'providers.form.ollamaServerPort': 'Ollama 서버 포트',
  'providers.form.hunyuanAuthId': 'Hunyuan 인증 ID',
  'providers.form.hunyuanAuthKey': 'Hunyuan 인증 키',
  'providers.form.cloudflareAccountId': 'Cloudflare 계정 ID',
  'providers.form.targetLang': '번역 대상 언어',
  'providers.form.modelVersion': '모델 버전',
  'providers.form.tritonDomain': 'Triton Server 도메인',
  'providers.form.modelVersion.tips':
    'Triton Server에서 사용할 모델 버전을 지정합니다.',
  'providers.form.tritonDomain.tips':
    'Triton Server에 배포된 모델로 요청을 보낼 때 사용할 도메인입니다.',
  'providers.form.awsRegion': 'AWS 리전',
  'providers.form.systemoneEndpoint': '사용자 지정 기본 URL',
  'providers.form.systemoneEndpoint.tips':
    '선택 사항입니다. Jev 호환 의사 결정 서비스의 기본 URL을 경로 없이 입력하세요(예: http://jev.example.com:8010). 비워 두면 TypeSafe 관리형 서비스 https://api.typesafe.ai 를 사용합니다.',
  'providers.form.decision': '의사 결정',
  'providers.form.decisionTest.tips':
    '의사 결정 서비스를 한 번 호출해 주소, 토큰, 의사 결정 경로를 함께 확인합니다.'
};
