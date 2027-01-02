export default {
  'playground.provider.external': '외부 공급자',
  'playground.provider.notice':
    '이전 메시지를 포함한 대화 내용이 외부 공급자에 전송되며 요금이 발생할 수 있습니다.',
  'playground.provider.params':
    '공급자에서 현재 매개변수를 지원하지 않습니다. 모델과 생성 설정을 확인하세요.',
  'playground.provider.credential':
    '공급자 인증에 실패했습니다. 관리자에게 공급자 API 키 확인을 요청하세요.',
  'playground.provider.balance':
    '공급자 계정의 잔액이 부족합니다. 관리자에게 문의하세요.',
  'playground.provider.denied':
    '이 모델에 대한 접근 권한이 없습니다. 관리자에게 문의하세요.',
  'playground.provider.model':
    '공급자에서 모델을 찾을 수 없습니다. 모델 이름과 서비스 주소를 확인하세요.',
  'playground.provider.rate':
    '공급자의 호출 빈도 제한에 도달했습니다. 잠시 후 다시 시도하세요.',
  'playground.provider.timeout':
    '공급자의 응답 시간이 초과되었습니다. 잠시 후 다시 시도하세요.',
  'playground.provider.failed':
    '공급자에서 요청을 처리하지 못했습니다. 잠시 후 다시 시도하세요.',
  'playground.ocr.task': '인식 작업',
  'playground.ocr.task.placeholder': '추출할 텍스트, 표 또는 필드를 설명하세요',
  'playground.ocr.prompt.plain':
    '이미지에서 읽을 수 있는 모든 글자를 원문의 언어와 읽는 순서에 맞게 추출하세요. 설명 없이 일반 텍스트만 출력하세요.',
  'playground.ocr.prompt.markdown':
    '원문의 언어, 제목 계층, 목록 및 표 구조를 유지하면서 문서를 Markdown으로 변환하세요.',
  'playground.ocr.prompt.tables':
    '모든 표를 원문에 나오는 순서대로 추출해 각 표를 Markdown 형식으로 출력하세요. 열 제목과 각 셀의 내용을 유지하세요.',
  'playground.ocr.prompt.json':
    '문서 내용을 유효한 JSON 형식으로 추출하세요. 원문의 필드 이름과 값을 그대로 유지하고 JSON만 출력하세요.',
  'playground.ocr.template': '작업 템플릿',
  'playground.ocr.template.plain': '일반 텍스트 추출',
  'playground.ocr.template.markdown': '문서 구조 유지',
  'playground.ocr.template.tables': '표 추출',
  'playground.ocr.template.json': '구조화된 데이터 추출',
  'playground.ocr.input': '입력 파일',
  'playground.ocr.upload':
    '클릭하여 업로드하거나 파일을 여기로 끌어다 놓으세요',
  'playground.ocr.preview': '파일 미리 보기',
  'playground.ocr.pages': '인식할 페이지',
  'playground.ocr.pagesHint': '예: 1-3,5. 비워 두면 처음 8페이지를 인식합니다.',
  'playground.ocr.page': '{page}페이지',
  'playground.ocr.fileLimit': '이미지 최대 8장 또는 PDF 1개, 합계 32MiB 이하',
  'playground.ocr.imageLimit': '이미지 최대 8장, 합계 32MiB 이하',
  'playground.ocr.result': '인식 결과',
  'playground.ocr.recognizing': '인식 중',
  'playground.ocr.clear': '모두 지우기',
  'playground.ocr.recognize': '인식 시작',
  'playground.ocr.stop': '중지',
  'playground.ocr.parameters': '인식 설정',
  'playground.ocr.imageMode': '이미지 모드',
  'playground.ocr.return_markdown': 'Markdown 반환',
  'playground.ocr.return_layout_json': '레이아웃 JSON 반환',
  'playground.ocr.formula': '수식 인식',
  'playground.ocr.table': '표 인식',
  'playground.ocr.error.request':
    '인식에 실패했습니다. 모델과 입력 파일을 확인하세요.',
  'playground.ocr.error.render':
    '파일을 미리 볼 수 없습니다. 파일 형식이나 페이지 범위를 확인하세요.',
  'playground.ocr.error.format': '이 모델에서 지원하지 않는 파일 형식입니다.',
  'playground.ocr.result.empty':
    '파일을 업로드하고 인식을 시작하면 여기에 결과가 표시됩니다.',
  'playground.ocr.result.rendered': '미리 보기',
  'playground.ocr.result.layout': '레이아웃',
  'playground.ocr.result.raw': '원문',
  'playground.ocr.result.no_layout': '레이아웃 좌표가 반환되지 않았습니다.',
  'playground.ocr.system': '시스템 프롬프트',
  'playground.ocr.systemHint': '출력 언어, 형식 또는 규칙 지정(선택 사항)',
  'playground.ocr.fit': '너비에 맞춤',
  'playground.ocr.actual': '실제 크기',
  'playground.ocr.save': '결과 다운로드',
  'playground.ocr.generation': '생성 매개변수',
  'playground.ocr.mineru':
    '문서 레이아웃을 자동으로 분석해 텍스트, 표, 수식을 추출합니다.',
  'playground.ocr.empty':
    '배포된 OCR 모델을 선택하면 인식을 시작할 수 있습니다. 먼저 파일을 업로드해 미리 볼 수도 있습니다.',
  'playground.audio.operation': '작업',
  'playground.audio.operation.transcription': '음성 전사',
  'playground.audio.operation.vad': 'FSMN-VAD',
  'playground.audio.operation.punctuation': 'CT-PUNC',
  'playground.audio.operation.diarization': 'CAM++',
  'playground.audio.usage.transcription.title': '음성 전사',
  'playground.audio.usage.transcription.description':
    '오디오 파일을 업로드하거나 직접 녹음해 음성을 텍스트로 변환하고 구간별 결과를 확인합니다.',
  'playground.audio.usage.transcription.output':
    '전사 텍스트 또는 타임스탬프가 포함된 구간별 결과',
  'playground.audio.usage.vad.title': '음성 활동 감지',
  'playground.audio.usage.vad.description':
    '오디오에서 음성 구간을 감지하고 각 구간의 시작 및 종료 시각을 표시합니다.',
  'playground.audio.usage.vad.output': '음성 구간 JSON',
  'playground.audio.usage.punctuation.title': '문장 부호 복원',
  'playground.audio.usage.punctuation.description':
    '문장 구분이 없는 텍스트를 입력하면 자동으로 문장을 나누고 문장 부호를 추가합니다.',
  'playground.audio.usage.punctuation.output': '문장 부호가 포함된 텍스트',
  'playground.audio.usage.diarization.title': '화자 분리',
  'playground.audio.usage.diarization.description':
    '음성 구간을 화자별로 나누어 각 화자의 발화 구간을 확인합니다.',
  'playground.audio.usage.diarization.output': '화자별 발화 구간 JSON',
  'playground.audio.usage.input': '입력',
  'playground.audio.usage.output': '출력',
  'playground.audio.usage.endpoint': '엔드포인트',
  'playground.audio.example.load': '예제 불러오기',
  'playground.audio.enhance': '전사 품질 개선',
  'playground.audio.dedup': '중복 구간 제거',
  'playground.audio.diagnostics': '진단 정보 반환',
  'playground.audio.speakerEmbedding': '화자 벡터 반환',
  'playground.audio.speakerEmbedding.result': '화자 벡터',
  'playground.audio.hotword': '인식 우선 단어',
  'playground.audio.hotword.description':
    '한 줄에 한 단어씩 입력하세요. 예: 范特科技',
  'playground.audio.postprocessHotwords': '우선 단어 오인식 교정',
  'playground.audio.postprocessHotwords.description':
    '한 줄에 하나씩 원래 단어=>바꿀 단어 형식으로 입력하세요',
  'playground.audio.responseFormat': '응답 형식',
  'playground.audio.timestampGranularities': '타임스탬프 단위',
  'playground.audio.chunkSize': '청크 길이(초)',
  'playground.audio.operation.text.placeholder':
    '문장 부호를 복원할 텍스트를 입력하세요',
  'playground.audio.operation.text.required': '처리할 텍스트를 입력하세요.',
  'playground.audio.operation.audio.required':
    '오디오 파일을 업로드하거나 녹음하세요.',
  'playground.audio.source': '오디오 입력',
  'playground.audio.textSource': '텍스트 입력',
  'playground.audio.run': '처리 시작',
  'playground.audio.unsupported':
    '이 작업에는 음성 처리 확장 기능을 지원하는 FunASR 모델이 필요합니다. 매개변수 패널에서 모델을 변경하세요.',
  'playground.audio.empty': '처리 결과가 여기에 표시됩니다.',
  'playground.audio.upload': '오디오 업로드',
  'playground.audio.result': '처리 결과',
  'playground.audio.details': '구간',
  'playground.audio.text': '텍스트',
  'playground.audio.error':
    '처리에 실패했습니다. 입력과 모델 상태를 확인하세요.',
  'playground.audio.recording.https':
    '녹음하려면 HTTPS로 접속해야 합니다. 현재는 오디오 파일을 업로드할 수 있습니다.',
  'playground.audio.recording': '녹음 중',
  'playground.video.extraParams': '사용자 지정 매개변수(JSON)',
  'playground.video.extraParams.tips':
    '모델별 매개변수를 JSON 객체로 입력하세요. 비워 두어도 됩니다.',
  'playground.video.extraParams.invalid':
    '유효한 JSON 객체를 입력하거나 비워 두세요.',
  'playground.video.extraParams.conflict':
    '다음 매개변수는 양식에서 설정합니다: {keys}.',
  'playground.video.cancelGeneration': '생성 취소',
  'playground.video.clearRecord': '기록 지우기',
  'playground.video.clearTitle': '이 브라우저의 동영상 기록을 지우시겠습니까?',
  'playground.video.clearConfirm':
    '이 브라우저에 저장된 동영상 ID와 매개변수를 지웁니다. 현재 작업과 동영상 미리 보기는 이 페이지에 남아 있습니다.',
  'playground.video.cacheUnavailable':
    '브라우저에 저장된 동영상 기록에 접근할 수 없습니다.',
  'playground.video.task.t2va': '텍스트로 동영상 생성',
  'playground.video.task.fl2va': '첫 프레임과 마지막 프레임으로 동영상 생성',
  'playground.video.task.ref2va': '참고 자료로 동영상 생성',
  'playground.video.tasks.preview': '동영상 미리 보기',
  'playground.video.tasks.playbackError':
    '이 브라우저에서 동영상을 재생할 수 없습니다.',
  'playground.video.loading': '동영상 불러오는 중…',
  'playground.video.tasks.status.queued': '대기 중',
  'playground.video.tasks.status.in_progress': '생성 중',
  'playground.video.tasks.status.completed': '완료',
  'playground.video.tasks.status.failed': '실패',
  'playground.video.tasks.status.cancelled': '취소됨',
  'playground.video.tasks.status.expired': '만료됨',
  'playground.params.aspectRatio': '화면 비율',
  'playground.params.modelDefault': '모델 기본값',
  'playground.image.compare.invalidParameters':
    '다음 매개변수를 확인하세요: {fields}.',
  'playground.image.compare.applyFailed':
    '다음 모델에 매개변수를 적용할 수 없습니다: {models}.',
  'playground.system.tips': '여기에 시스템 메시지를 입력하세요',
  'playground.title': '체험 센터',
  'playground.system': '시스템',
  'playground.systemMessage': '시스템 메시지',
  'playground.user': '사용자',
  'playground.assistant': 'AI 어시스턴트',
  'playground.newMessage': '새 메시지',
  'playground.viewcode': '코드 보기',
  'playground.model': '모델',
  'playground.parameters': '매개변수',
  'playground.viewcode.info':
    '아래 코드를 사용하면 현재 프롬프트와 설정을 애플리케이션에 적용할 수 있습니다.',
  'playground.completion': '자동 완성',
  'playground.prompt': '프롬프트',
  'playground.timeToFirstToken': '첫 토큰 출력 시간',
  'playground.timePerOutputToken': '토큰당 생성 시간',
  'playground.tokenusage': '토큰 사용량',
  'models.openinplayground': '체험 센터에서 열기',
  'playground.tokenoutput': '출력',
  'playground.cachehitrate': '캐시 적중률',
  'playground.cached': '캐시 적중',
  'playground.cachewrite': '캐시 쓰기',
  'playground.params.temperature.tips':
    '출력의 무작위성을 조절합니다. 온도가 낮을수록 비슷한 결과가 나오며, 0에 가까우면 같은 응답이 반복될 수 있습니다.',
  'playground.params.maxtokens.tips':
    '생성할 수 있는 최대 토큰 수입니다. 입력 토큰과 생성 토큰의 합은 모델의 컨텍스트 길이를 초과할 수 없습니다.',
  'playground.params.topp.tips':
    '누적 확률로 후보를 제한해 출력의 다양성을 조절합니다. 0.5로 설정하면 확률이 높은 토큰부터 누적 확률이 50% 이상이 될 때까지 선택한 후 그중에서 샘플링합니다.',
  'playground.params.seed.tips':
    '시드를 지정하면 동일한 시드와 매개변수로 요청할 때 최대한 같은 결과가 나오도록 샘플링합니다. 결과가 항상 같다고 보장되지는 않습니다.',
  'playground.params.stop.tips':
    '미리 정의하거나 직접 지정한 문자열입니다. 이 문자열이 나타나면 모델이 토큰 생성을 중단합니다.',
  'playground.viewcode.tips':
    '{here}에서 API 키를 확인하세요. 환경 변수나 비밀 관리 도구를 통해 애플리케이션에 키를 전달하세요.',
  'playground.viewcode.here': '여기',
  'playground.delete.img': '이미지 삭제',
  'playground.img.upload': '이미지 업로드',
  'playground.img.upload.success': '업로드 완료',
  'playground.img.upload.error': '업로드 실패',
  'playground.toolbar.clearmsg': '메시지 모두 지우기',
  'playground.toolbar.autoplay': '자동 재생',
  'playground.toolbar.prompts': '프롬프트',
  'playground.toolbar.compare2Model': '모델 2개 비교',
  'playground.toolbar.compare3Model': '모델 3개 비교',
  'playground.toolbar.compare4Model': '모델 4개 비교',
  'playground.toolbar.compare6Model': '모델 6개 비교',
  'playground.input.holder': '<kbd>/</kbd> 키를 눌러 입력 시작',
  'playground.input.prompt.holder': '<kbd>/</kbd> 키를 눌러 프롬프트 입력',
  'playground.input.keyword.holder': '<kbd>/</kbd> 키를 눌러 쿼리 입력',
  'playground.input.text.holder': '<kbd>/</kbd> 키를 눌러 텍스트 입력',
  'playground.compare.apply': '적용',
  'playground.compare.applytoall': '모든 모델에 적용',
  'playground.composer.send': '보내기',
  'playground.composer.keys': 'Enter로 전송, Shift + Enter로 줄 바꿈',
  'playground.fields.temperature': '온도 · Temperature',
  'playground.fields.maxTokens': '최대 출력 토큰 수',
  'playground.fields.topP': '누적 확률 샘플링 · Top P',
  'playground.fields.frequency': '빈도 페널티',
  'playground.fields.presence': '존재 페널티',
  'playground.fields.reasoning': '추론 강도',
  'playground.fields.seed': '시드',
  'playground.fields.stop': '중지 시퀀스',
  'playground.sample.document': '예제 양식 · 중국어',
  'playground.sample.audio': '예제 대화 · 중국어',
  'playground.sample.error': '예제를 불러오지 못했습니다. 다시 시도하세요.',
  'playground.starter.knowledge': '추론 입문',
  'playground.starter.code': '지표 계산',
  'playground.starter.translation': '서비스 공지',
  'playground.embedding.emptyChart':
    '문서를 2개 이상 제출하면 임베딩 벡터의 분포를 여기에서 비교할 수 있습니다.',
  'playground.embedding.emptyJson':
    '문서를 제출하면 여기에 임베딩 벡터가 JSON 형식으로 표시됩니다.',
  'playground.availability.empty': '사용 가능한 {type} 모델이 없습니다.',
  'playground.availability.deploy':
    '모델 카탈로그에서 모델을 선택해 배포한 후 실행되면 이 목록을 새로 고치세요.',
  'playground.availability.access':
    '관리자에게 모델 상태와 접근 권한을 확인한 후 목록을 새로 고치세요.',
  'playground.availability.error': '모델 목록을 불러오지 못했습니다.',
  'playground.availability.retry':
    '잠시 후 다시 시도하세요. 입력한 내용은 유지됩니다.',
  'playground.model.noavailable': '사용 가능한 모델 없음',
  'playground.model.noavailable.tips':
    '먼저 모델을 배포하세요. 임베딩 전용 모델은 사용할 수 없습니다.',
  'playground.params.counts': '개수',
  'playground.params.quality': '품질',
  'playground.params.style': '스타일',
  'playground.params.size': '크기',
  'playground.params.voice': '목소리',
  'playground.params.format': '형식',
  'playground.params.speed': '재생 속도',
  'playground.params.language': '언어',
  'playground.params.width': '너비',
  'playground.params.height': '높이',
  'playground.params.custom': '직접 설정',
  'playground.params.empty.tips': '생성된 이미지가 여기에 표시됩니다.',
  'playground.video.empty.tips': '생성된 동영상이 여기에 표시됩니다.',
  'playground.video.generating': '생성 중…',
  'playground.video.taskUnsupported':
    '이 배포에는 현재 체험 센터에서 실행할 수 있는 작업이 없습니다. 모델 구성을 확인하거나 API에서 참고 자료를 지정해 생성하세요.',
  'playground.video.firstFrame': '첫 프레임',
  'playground.video.lastFrame': '마지막 프레임',
  'playground.video.media.uploadImage': '이미지 업로드',
  'playground.video.keyframes.required':
    '첫 프레임과 마지막 프레임 중 하나 이상을 지정하세요.',
  'playground.video.references': '참고 자료',
  'playground.video.references.required':
    '참고 자료의 URL을 입력하거나 파일을 업로드하세요.',
  'playground.video.references.visualRequired':
    '참고 이미지나 동영상을 하나 이상 추가하세요.',
  'playground.video.media.image': '이미지',
  'playground.video.media.video': '동영상',
  'playground.video.media.audio': '오디오',
  'playground.video.media.url': 'HTTP(S) URL 입력',
  'playground.video.media.invalid': '유효한 HTTP 또는 HTTPS URL을 입력하세요.',
  'playground.video.media.formats': '{formats}, 파일당 최대 {size}MiB',
  'playground.params.refImage': '참고 이미지',
  'playground.params.refImage.tips':
    '이미지 URL을 입력하거나 PNG 또는 JPEG 이미지를 업로드하세요.',
  'playground.params.refImage.invalid':
    '유효한 HTTP 또는 HTTPS 이미지 URL을 입력하세요.',
  'playground.params.standard': '표준',
  'playground.params.hd': 'HD',
  'playground.params.style.vivid': '생생하게',
  'playground.params.style.natural': '자연스럽게',
  'playground.embedding.documents': '문서',
  'playground.embedding.addtext': '문서 추가',
  'playground.embedding.inputyourtext': '텍스트 입력 또는 이미지 추가',
  'playground.embedding.output': '출력',
  'playground.embedding.chart': '차트',
  'playground.document.label': '문서 {index}',
  'playground.document.clear': '문서 {index} 내용 지우기',
  'playground.document.delete': '문서 {index} 삭제',
  'playground.document.upload': '문서 {index}에 이미지 업로드',
  'playground.rerank.clearQuery': '쿼리 지우기',
  'playground.rerank.query': '쿼리',
  'playground.rerank.rank': '순위',
  'playground.rerank.score': '점수',
  'playground.rerank.query.holder': '쿼리 입력',
  'playground.rerank.topN.placeholder': '비워 두면 모두 반환',
  'playground.rerank.topN.tips':
    '관련성이 높은 순서로 반환할 최대 문서 수입니다. 비워 두면 모든 문서를 반환합니다.',
  'playground.image.prompt': '프롬프트 입력',
  'playground.audio.textinput': '텍스트 입력',
  'playground.audio.texttospeech': '텍스트를 음성으로',
  'playground.audio.speechtotext': '음성을 텍스트로',
  'playground.audio.texttospeech.tips': '생성된 음성이 여기에 표시됩니다.',
  'playground.audio.speechtotext.tips':
    '오디오 파일을 업로드하거나 녹음을 시작하세요.',
  'playground.audio.enablemic':
    '녹음하려면 브라우저에서 마이크 접근을 허용하세요.',
  'playground.audio.enablemic.doc': '참고 문서',
  'playground.audio.startrecord': '녹음 시작',
  'playground.audio.stoprecord': '녹음 중지',
  'playground.audio.generating.tips': '생성된 텍스트가 여기에 표시됩니다.',
  'playground.audio.uploadfile.tips':
    '오디오 파일을 업로드하세요. 지원 형식: {formats}.',
  'playground.input.multiplePaste': '일괄 입력',
  'playground.input.multiplePaste.tips':
    '이 기능을 켜면 여러 줄의 텍스트를 붙여 넣을 때 줄마다 별도의 입력 항목이 생성됩니다.',
  'playground.audio.button.generate': '텍스트 생성',
  'playground.multiple.on': '사용',
  'playground.multiple.off': '끄기',
  'playground.image.params.sampler': '샘플링 방법',
  'playground.image.params.schedule': '스케줄링 방식',
  'playground.image.params.samplerSteps': '샘플링 단계 수',
  'playground.image.params.seed': '시드',
  'playground.image.params.randomseed': '무작위 시드',
  'playground.image.params.negativePrompt': '네거티브 프롬프트',
  'playground.image.params.cfgScale': '프롬프트 가이던스 강도',
  'playground.image.params.custom': '고급',
  'playground.image.params.custom.tips': 'API 형식',
  'playground.image.params.openai': 'OpenAI 호환',
  'playground.embedding.handler.tips': '높이 조절',
  'playground.embedding.pcatips1':
    '주성분 분석(PCA)은 임베딩 벡터의 차원을 줄여 시각화를 용이하게 합니다.',
  'playground.embedding.pcatips2':
    '그래프에서 점 사이의 거리는 해당 문서 간의 유사도를 나타냅니다. 점이 가까울수록 유사도가 높습니다.',
  'playground.audio.button.play': '재생',
  'playground.audio.button.download': '다운로드',
  'playground.audio.button.stop': '중지',
  'playground.image.prompt.random': '무작위 프롬프트',
  'playground.audio.button.fast': '빨리 감기',
  'playground.audio.button.slow': '느리게 재생',
  'playground.audio.generating': '생성 중',
  'playgorund.audio.voice.error':
    '현재 목소리를 사용할 수 없습니다. 모델이 초기화 중일 수 있습니다. 잠시 후 새로 고치세요.',
  'playground.params.size.description':
    '생성할 수 있는 이미지의 최대 크기는 모델 배포 매개변수에 따라 결정됩니다. <a href="https://www.fanttec.com/" target="_blank" rel="noopener noreferrer">范特科技 공식 웹사이트</a>',
  'playground.documents.verify.embedding': '문서를 2개 이상 입력하세요.',
  'playground.documents.verify.rerank': '문서 내용을 입력하세요.',
  'playground.image.guidance.tip':
    '가이던스 강도는 이미지의 품질과 다양성에 영향을 줍니다.',
  'playground.image.cfg_scale.tip':
    '분류기 없는 가이던스(CFG) 강도는 이미지가 프롬프트를 따르는 정도에 영향을 줍니다.',
  'playground.image.strength.tip':
    '값이 클수록 원본 이미지가 더 많이 변경됩니다.',
  'playground.image.edit.tips':
    '클릭하거나 이미지를 이 영역으로 끌어다 놓아 업로드하세요',
  'playground.image.saveMask': '마스크 저장',
  'playground.image.negativeMask': '마스크 반전',
  'playground.image.brushSize': '브러시 크기',
  'playground.image.download': '이미지 다운로드',
  'playground.image.generate': '이미지 생성',
  'playground.image.edit': '이미지 편집',
  'playground.image.fitview': '화면에 맞춤',
  'playground.chat.aithought': '사고 과정',
  'playground.chat.thinking': '생각 중…',
  'playground.image.mask.uploaded': '마스크를 업로드했습니다.',
  'playground.image.mask.upload':
    '마스크를 업로드한 후에는 더 이상 그릴 수 없습니다.',
  'playground.params.frequency_penalty.tips':
    '-2.0에서 2.0 사이의 값입니다. 양수로 설정하면 이미 나온 토큰이 자주 등장할수록 더 큰 페널티를 적용해 같은 내용이 그대로 반복될 가능성을 낮춥니다.',
  'playground.params.presence_penalty.tips':
    '-2.0에서 2.0 사이의 값입니다. 양수로 설정하면 이전에 한 번이라도 등장한 토큰에 페널티를 적용해 새로운 주제가 나올 가능성을 높입니다.',
  'playground.image.origin': '원본 이미지',
  'playground.image.mask': '마스크',
  'playground.image.negativeMask.tips':
    '1. 선택하면 마스크를 더 이상 그릴 수 없습니다. 먼저 마스크를 그린 후 선택하세요.\n2. 마스크 이미지를 업로드하면 새 마스크를 생성할 수 없습니다.',
  'playground.model.noavailable.tips2':
    '원하는 모델이 표시되지 않으면 정상 실행 중인지, 올바르게 분류되었는지 확인하세요. 분류가 잘못된 경우 모델을 편집해 카테고리를 직접 변경하세요.',
  'playground.rerank.query.validate': '쿼리를 입력하세요.',
  'playground.image.generate.error':
    '오류가 발생해 이미지를 생성하지 못했습니다.',
  'playground.uploadfile.sizeError':
    '파일 크기가 업로드 한도를 초과했습니다. 최대 크기는 {size}입니다.',
  'playground.uploadImage.url.invalid':
    '이미지를 직접 가리키는 URL을 입력하세요(예: https://…/image.png). 취소하려면 Esc 키를 누르세요.',
  'playground.uploadImage.url.holder': '이미지 URL 입력',
  'playground.uploadImage.url.button': 'URL로 이미지 추가',
  'playground.params.duration': '길이(초)',
  'playground.params.resolution': '해상도',
  'playground.params.taskType': '작업 유형',
  'playground.params.instructions': '지시 사항',
  'playground.params.instructions.tips': '목소리 스타일 및 감정 지시 사항',
  'playground.params.maxTokens': '최대 생성 토큰 수',
  'playground.params.refAudio': '참조 오디오',
  'playground.params.refAudio.tips':
    '참조 오디오의 URL을 입력하거나 오디오 파일을 업로드하세요.',
  'playground.params.refAudio.text':
    '참조 오디오 전사문(인컨텍스트 학습 모드용)',
  'playground.params.refAudio.vectorMode':
    '화자 임베딩만 사용(인컨텍스트 학습 사용 안 함)',
  'playground.params.streamMode': '스트리밍 출력 사용',
  'playground.speech.rules.refAudio':
    '참조 오디오 전사문을 입력하거나 화자 임베딩만 사용하도록 설정하세요.',
  'playground.decision.state': '상태',
  'playground.decision.state.tooltip':
    '의사 결정의 근거가 되는 상황을 일반 텍스트, JSON 객체 또는 배열(예: 채팅 메시지)로 설명하세요.',
  'playground.decision.state.invalidJson':
    '유효하지 않은 JSON입니다: {message}',
  'playground.decision.state.required': '상태를 입력하세요.',
  'playground.decision.run.noModel': '먼저 모델을 선택하세요.',
  'playground.decision.run': '의사 결정 실행',
  'playground.decision.run.scope':
    '현재 상태와 모든 질문을 바탕으로 의사 결정을 수행합니다.',
  'playground.decision.answers.expand': '답변 펼치기',
  'playground.decision.answers.collapse': '답변 접기',
  'playground.decision.answers.resize': '답변 영역 높이 조절',
  'playground.decision.answers.resize.tooltip':
    '드래그하거나 화살표 키를 사용해 높이를 조절하세요.',
  'playground.decision.questions': '질문',
  'playground.decision.questions.type.choice': '선택형 질문',
  'playground.decision.questions.type.score': '평점형 질문',
  'playground.decision.questions.type.noul': '예/아니요 질문',
  'playground.decision.questions.format': '서식 지정',
  'playground.decision.questions.invalidJson':
    '유효하지 않은 JSON입니다: {message}',
  'playground.decision.questions.notObject': '질문은 JSON 객체여야 합니다.',
  'playground.decision.answers': '답변',
  'playground.decision.answers.placeholder':
    '실행하면 여기에 의사 결정 결과가 표시됩니다.',
  'playground.decision.answers.empty': '응답에 답변이 포함되어 있지 않습니다.',
  'playground.decision.answer.choice': '선택',
  'playground.decision.answer.score': '점수',
  'playground.decision.answer.confidence': '신뢰도',
  'playground.decision.images.upload': '이미지',
  'playground.decision.images.copyPlaceholder': '자리표시자 복사',
  'playground.decision.images.notReferenced': '참조되지 않음',
  'playground.decision.assets': '에셋',
  'playground.decision.assets.tooltip':
    'assets 맵으로 전송되는 이미지입니다. state 또는 questions(지시 사항, 평가 기준)의 문자열에서 자리표시자(예: img-1)로 참조할 수 있습니다.',
  'playground.decision.assets.empty':
    '에셋이 없습니다. 이미지를 업로드하면 img-N으로 참조할 수 있습니다.',
  'playground.decision.assets.deletedStillReferenced':
    '에셋에서 삭제했으나 질문에 {placeholders} 참조가 남아 있습니다. 필요한 경우 질문을 수정하세요.',
  'playground.decision.error.incompatibleImageParam':
    '현재 추론 엔진은 이미지 매개변수 "{field}"를 지원하지 않습니다. 업로드한 이미지를 삭제한 후 다시 시도하거나 지원되는 이미지 입력 형식을 확인하세요.',
  'playground.decision.error.incompatibleImageInput':
    '현재 추론 엔진은 이 요청의 이미지 입력 형식을 지원하지 않습니다. 업로드한 이미지를 삭제한 후 다시 시도하거나 지원되는 이미지 입력 형식을 확인하세요.',
  'playground.tool': '도구',
  'playground.tools.title': '도구',
  'playground.tools.tips':
    '도구를 활성화하면 기본 예제는 대화에 나온 숫자로 브라우저에서 계산을 수행합니다. 사용자 지정 함수의 반환값은 직접 입력해야 합니다.',
  'playground.tools.example.token_throughput': '토큰 처리량',
  'playground.tools.example.cache_hit_rate': '캐시 적중률',
  'playground.tools.example.mean_latency': '평균 요청 처리 시간',
  'playground.decision.confidenceHint':
    '신뢰도는 모델이 별도로 반환하는 점수입니다. 아래 백분율은 각 선택지의 상대 확률로, 신뢰도와 다를 수 있습니다.',
  'playground.tools.examples': '예시',
  'playground.tools.definition': '정의',
  'playground.tools.tag.builtin': '내장',
  'playground.tools.tag.custom': '직접 설정',
  'playground.tools.modal.addTitle': '함수 추가',
  'playground.tools.modal.editTitle': '함수 편집',
  'playground.tools.modal.customHint':
    "OpenAI 함수의 JSON Schema('{' name, description, parameters '}')를 작성하거나 오른쪽에서 예제를 선택해 수정하세요.",
  'playground.tools.error.empty': '도구 정의 JSON을 입력하세요.',
  'playground.tools.error.invalidJson': 'JSON 형식 오류: {message}',
  'playground.tools.error.mustBeObject': '도구 정의는 JSON 객체여야 합니다.',
  'playground.tools.error.invalidType':
    '도구의 "type"은 "function"이어야 합니다.',
  'playground.tools.error.missingFunction':
    '도구 정의에 "function" 객체가 포함되어야 합니다.',
  'playground.tools.error.invalidName':
    '함수의 "name"은 필수 항목입니다. 영문자, 숫자, 밑줄, 하이픈만 사용할 수 있습니다(최대 64자).',
  'playground.tools.error.duplicateName':
    '"{name}"이라는 이름의 도구가 이미 있습니다.',
  'playground.tools.error.invalidParameters':
    '함수의 "parameters"는 JSON Schema 객체여야 합니다.',
  'playground.tools.error.invalidDescription':
    '함수의 "description"은 문자열이어야 합니다.',
  'playground.tools.error.invalidStrict':
    '함수의 "strict"는 불리언 값이어야 합니다.',
  'playground.tools.error.schemaMustBeObject':
    '{field} 필드는 객체여야 합니다.',
  'playground.tools.error.schemaMustBeObjectType':
    '{field} 필드의 값은 "object"여야 합니다.',
  'playground.tools.error.schemaInvalidType':
    '{field} 필드에는 유효한 JSON Schema 유형(string, number, integer, boolean, object, array, null) 또는 해당 유형의 배열을 지정해야 합니다.',
  'playground.tools.error.schemaMustBeString':
    '{field} 필드는 문자열이어야 합니다.',
  'playground.tools.error.schemaMustBeBoolean':
    '{field} 필드는 불리언 값이어야 합니다.',
  'playground.tools.error.schemaMustBeNumber':
    '{field} 필드는 숫자여야 합니다.',
  'playground.tools.error.schemaMustBePositiveNumber':
    '{field} 필드는 양수여야 합니다.',
  'playground.tools.error.schemaMustBeNonNegativeInteger':
    '{field} 필드는 0 이상의 정수여야 합니다.',
  'playground.tools.error.schemaMustBeStringArray':
    '{field} 필드는 문자열 배열이어야 합니다.',
  'playground.tools.error.schemaMustBeNonEmptyArray':
    '{field} 필드는 비어 있지 않은 배열이어야 합니다.',
  'playground.tools.error.schemaMustBeSchemaArray':
    '{field} 필드는 스키마 객체가 하나 이상 포함된 배열이어야 합니다.',
  'playground.tools.error.schemaInvalidItems':
    '{field} 필드는 스키마 객체 또는 스키마 객체의 배열이어야 합니다.',
  'playground.tools.error.schemaInvalidAdditionalProperties':
    '{field} 필드는 불리언 값 또는 스키마 객체여야 합니다.',
  'playground.tools.error.schemaTooDeep':
    '{field} 필드가 최대 중첩 깊이를 초과했습니다.',
  'playground.tools.error.emptyMockOutput': '모의 도구 반환값을 입력하세요.',
  'playground.tools.status.calling': '호출 중…',
  'playground.tools.status.completed': '완료',
  'playground.tools.status.error': '오류',
  'playground.tools.status.awaiting': '모의 반환값 대기 중',
  'playground.tools.arguments': '호출 인수',
  'playground.tools.result': '반환 결과',
  'playground.tools.mockOutput': '모의 도구 반환값',
  'playground.tools.mockOutput.hint':
    'JSON 또는 텍스트 형식으로 모의 반환값을 입력하면 대화가 계속됩니다.',
  'playground.tools.submitOutput': '도구 결과 제출'
};
