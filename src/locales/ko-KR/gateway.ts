export default {
  'gateway.audit.operations.excluded': '제외된 작업',
  'gateway.comingSoon.title': '출시 예정',
  'gateway.comingSoon.subtitle':
    '{name} 기능은 개발 중입니다. 완료되면 이 페이지에서 사용할 수 있습니다.',
  'gateway.audit.filter.caller': '사용자 / API 키',
  'gateway.audit.filter.route': '라우트',
  'gateway.audit.filter.model': '모델',
  'gateway.audit.filter.provider': '공급자',
  'gateway.audit.filter.cluster': '클러스터',
  'gateway.audit.filter.method': '요청 메서드',
  'gateway.audit.filter.uri': 'URI(* 및 ? 와일드카드 지원)',
  'gateway.audit.filter.tagValue': '값(* 및 ? 와일드카드 지원)',
  'gateway.audit.filter.tag': '태그로 필터링',
  'gateway.audit.filter.tagTruncated':
    '선택한 범위에 포함된 태그 중 일부만 표시됩니다. 원하는 값을 입력해 필터링할 수도 있습니다.',
  'gateway.audit.requestId': '요청 ID',
  'gateway.audit.col.tags': '태그',
  'gateway.audit.col.request': '요청',
  'gateway.audit.col.uri': 'URI',
  'gateway.audit.col.status': '상태',
  'gateway.audit.apiKey': 'API 키: {name}',
  'gateway.audit.apiKeyDeleted': '삭제됨 · API 키: {name}',
  'gateway.audit.col.caller': '호출자',
  'gateway.audit.col.route': '라우트',
  'gateway.audit.col.modelProvider': '모델 / 공급자',
  'gateway.audit.col.tokens': '사용량',
  'gateway.audit.col.tokens.shares':
    '입력(캐시 미스) {input} · 캐시 적중 {cached} · 출력 {output}',
  'gateway.audit.col.tokens.tip':
    '입력 토큰(괄호 안은 캐시 적중) / 출력 토큰입니다. 색상 막대는 캐시 미스, 캐시 적중, 출력의 비율을 나타냅니다. 멀티미디어 요청은 이미지 수와 픽셀 수, 동영상 수와 길이, TTS 문자 수 또는 STT 음성 길이로 표시합니다.',
  'gateway.audit.col.images.tip': '이미지 {images}장 / {pixels}픽셀',
  'gateway.audit.col.videos.tip': '동영상 {videos}개 / {seconds}초',
  'gateway.audit.col.videosWithSize.tip':
    '동영상 {videos}개 / {seconds}초 · {width}×{height}',
  'gateway.audit.col.audioSpeech.tip': 'TTS: {characters}자',
  'gateway.audit.col.audioTranscription.tip': 'STT: {seconds}초',
  'gateway.audit.col.duration': '소요 시간',
  'gateway.audit.col.duration.tip':
    '요청 처리 시간 / {ttft}(첫 응답까지 걸린 시간)입니다. 두 번째 줄에는 {tps}(첫 토큰 이후 초당 토큰 수로 나타낸 디코딩 속도)가 표시됩니다. 스트리밍 관련 지표는 스트리밍 요청에만 표시됩니다.',
  'gateway.audit.col.tps': 'tokens/s',
  'gateway.audit.col.ttft.tip':
    '{ttft}: 요청이 들어온 시점부터 첫 응답 조각을 받을 때까지의 시간입니다. 스트리밍 요청에만 표시됩니다.',
  'gateway.audit.col.ttft': 'TTFT',
  'gateway.audit.upstreamResponseId': '응답 ID: {id}',
  'gateway.audit.provider': '공급자: {name}',
  'gateway.audit.cluster': '클러스터: {name}',
  'gateway.audit.status.allOf': '{status} 전체',
  'gateway.audit.status.ok': '성공',
  'gateway.audit.status.failed': '실패',
  'gateway.audit.archived': '아카이브됨',
  'gateway.audit.link': '감사 내역 보기',
  'gateway.priorityClasses.unsupported':
    '현재 백엔드 버전에서는 요청 우선순위 등급을 지원하지 않습니다. 백엔드를 업그레이드한 후 설정하세요.',
  'gateway.priorityClasses.add': '등급 추가',
  'gateway.priorityClasses.edit': '등급 편집',
  'gateway.priorityClasses.delete.tips':
    '사용자 또는 API 키에 할당된 등급은 삭제할 수 없습니다. 먼저 다른 등급을 할당하세요.',
  'gateway.priorityClasses.filter.name': '이름으로 검색',
  'gateway.priorityClasses.builtin': '내장',
  'gateway.priorityClasses.table.name': '등급',
  'gateway.priorityClasses.table.value': '값',
  'gateway.priorityClasses.form.rule.name':
    '영문 소문자로 시작해야 하며 a-z, 0-9, - 및 _만 사용해 최대 32자까지 입력할 수 있습니다.',
  'gateway.priorityClasses.form.name.placeholder': '영문 소문자(예: realtime)',
  'gateway.priorityClasses.form.value.description':
    '-100에서 100 사이의 값을 지정합니다. 값이 클수록 우선순위가 높으며 기준값은 0입니다. 같은 값을 여러 등급에 할당할 수 없습니다.',
  'gateway.priorityClasses.default': '기본값',
  'gateway.priorityClasses.setDefault': '기본값으로 설정',
  'gateway.priorityClasses.builtin.urgent':
    '대기열 최우선: 가장 먼저 처리해야 하는 실시간 대화형 요청입니다. 꼭 필요한 경우에만 부여하세요.',
  'gateway.priorityClasses.builtin.elevated':
    '기준보다 높음: 지연 시간에 민감한 온라인 서비스에 사용합니다.',
  'gateway.priorityClasses.builtin.baseline':
    '기준: 우선순위를 지정하지 않은 요청에 적용되며 신규 사용자에게 기본으로 부여됩니다.',
  'gateway.priorityClasses.builtin.deferred':
    '기준보다 낮음: 대기열에서 기다려도 되는 요청에 사용합니다.'
};
