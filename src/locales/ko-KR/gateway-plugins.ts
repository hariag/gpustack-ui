export default {
  'tf.policy.input_limit': '입력 길이 제한',
  'tf.policy.input_limit.hint':
    '모델 입력 텍스트와 검색 매개변수의 문자 수를 셉니다. 상한을 넘는 요청은 전송 전에 거부합니다.',
  'tf.policy.keyword_block': '금칙어 차단',
  'tf.policy.keyword_block.hint':
    '모델 입력, 도구 인수 및 검색 결과를 검사합니다. 금칙어가 하나라도 포함되면 차단합니다.',
  'tf.policy.pii_mask': '개인정보 마스킹',
  'tf.policy.pii_mask.hint':
    '텍스트의 이메일 주소나 중국 본토 휴대전화 번호를 가립니다. 키와 민감한 검색 매개변수는 기본 보안 정책에 따라 계속 차단됩니다.',
  'tf.policy.output_limit': '생성 길이 상한',
  'tf.policy.output_limit.hint':
    '추론 프로토콜에 맞춰 모델이 생성할 수 있는 토큰 수를 제한합니다. 요청에서 더 작은 값을 지정하면 해당 값을 유지합니다.',
  'tf.policy.temperature': '샘플링 온도 상한',
  'tf.policy.temperature.hint':
    '요청에서 샘플링 온도를 지정한 경우에만 적용됩니다. 생략하면 모델의 기본 설정이 유지됩니다.',
  'tf.policy.mcp_read_only': '읽기 전용 도구만 허용',
  'tf.policy.mcp_read_only.hint':
    '플랫폼이 승인한 읽기 전용 도구만 허용합니다. 별도의 읽기 전용 제한이 유지되므로 이 항목을 꺼도 쓰기 작업은 허용되지 않습니다.',
  'tf.policy.mcp_tool_block': '특정 도구 사용 중지',
  'tf.policy.mcp_tool_block.hint':
    '지정한 도구를 검색 목록에서 제외하고, 클라이언트가 캐시된 이름으로 직접 호출하는 것도 차단합니다.',
  'tf.policy.mcp_result_limit': '도구 응답 크기',
  'tf.policy.mcp_result_limit.hint':
    '검색 결과의 바이트 수를 제한합니다. 한도를 넘으면 오류를 반환합니다. 플랫폼의 최대 허용 크기는 64 KiB입니다.',
  'tf.policy.tokens': '최대 생성 토큰 수',
  'tf.policy.maximum': '샘플링 온도 상한',
  'tf.policy.characters': '문자 수',
  'tf.policy.kilobytes': '응답 크기(KiB)',
  'tf.policy.words': '차단 항목',
  'tf.policy.email': '이메일 주소',
  'tf.policy.phone': '중국 본토 휴대전화 번호',
  'tf.policy.mcp': 'MCP 도구',
  'tf.policy.model': '모델 추론',
  'tf.policy.shared': '추론 및 MCP',
  'tf.policy.all': '모든 정책',
  'tf.policy.history': '버전 기록',
  'tf.policy.allow': '허용',
  'tf.policy.denyTools': '숨길 도구',
  'tf.policy.published': '새 버전을 게시했습니다.',
  'tf.policy.invalid':
    '규칙 매개변수를 확인하거나 최신 버전을 다시 불러온 후 재시도하세요.',
  'tf.policy.enabled': '정책 활성화',
  'tf.policy.cancel': '취소',
  'tf.policy.preview': '변경 사항 미리 보기',
  'tf.policy.publish': '게시',
  'tf.policy.confirm':
    '이 변경 사항은 플랫폼 전체에서 정책 적용 대상인 요청에 영향을 줍니다. 게시하시겠습니까?',
  'tf.policy.platform': '플랫폼 전체',
  'tf.policy.floor': '플랫폼의 기본 읽기 전용 제한은 유지됩니다.',
  'tf.policy.synthetic': '시뮬레이션 예시',
  'tf.policy.safeSample':
    '가상 데이터를 사용하세요. 시뮬레이션 중에는 실제 모델이나 외부 서비스를 호출하지 않습니다.',
  'tf.policy.before': '현재 설정',
  'tf.policy.after': '변경 후',
  'tf.policy.refresh': '새로 고침',
  'tf.policy.failed':
    '플러그인 정책을 불러올 수 없습니다. 잠시 후 새로고침하세요.',
  'tf.policy.guard': '기본 보안 정책은 항상 적용됩니다.',
  'tf.policy.guardHint':
    '아래 정책의 활성화 여부와 관계없이 작업 공간 격리, 권한 확인, 외부 통신 제한 및 도구 사용 감사는 항상 적용됩니다.',
  'tf.policy.active': '활성 정책',
  'tf.policy.version': '현재 버전',
  'tf.policy.noHistory': '아직 게시된 정책이 없습니다.',
  'tf.policy.actor': '게시자',
  'tf.policy.restore': '복원할 버전',
  'tf.policy.confirmRestore':
    '선택한 설정으로 새 버전을 게시하시겠습니까? 이전에 부여된 권한은 복원되지 않습니다.',
  'tf.policy.current': '현재 적용 중',
  'tf.policy.reset': '초기 설정 복원',
  'tf.policy.on': '활성화됨',
  'tf.policy.off': '비활성화됨',
  'tf.policy.template': '기본 제공 템플릿',
  'tf.policy.configure': '설정',
  'tf.policy.coverage':
    '기본 백엔드의 텍스트 추론 API와 승인된 MCP 호출에 적용됩니다. 독립 프록시 직접 연결, 클라이언트 자체 도구 및 플랫폼을 거치지 않는 트래픽은 적용 대상에서 제외됩니다.'
};
