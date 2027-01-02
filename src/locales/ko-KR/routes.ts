export default {
  'routes.title': '라우트',
  'routes.button.add': '라우트 추가',
  'routes.table.readyTargets': '라우팅 대상(준비 완료 / 전체)',
  'routes.target.state.active': '활성',
  'routes.target.state.unavailable': '사용 불가',
  'routes.table.routeTargets': '라우팅 대상',
  'routes.table.traffic': '트래픽 비율',
  'routes.table.setAsFallback': '폴백으로 설정',
  'routes.form.target.categoryIncompatible':
    '의사 결정 서비스 대상은 Decision 전용 라우트에서만 사용할 수 있습니다. 이 대상을 교체하거나 제거하세요.',
  'routes.form.target.providerUnavailable':
    '현재 목록에서 선택한 공급자를 확인할 수 없습니다. 목록을 새로 고치거나 이 대상을 교체하세요.',
  'routes.form.target.title': '라우팅 대상',
  'routes.form.target.add': '라우팅 대상 추가',
  'routes.form.target.fallback': '폴백',
  'routes.form.target.weight': '가중치',
  'routes.form.target.remove': '제거',
  'routes.form.target.model': '모델',
  'routes.form.metadata.title': '메타데이터',
  'routes.form.metadata.add': '메타데이터 추가',
  'routes.table.label.fallback': '폴백',
  'routes.form.metadata.size': '매개변수 수',
  'routes.form.metadata.activeSize': '활성 매개변수 수',
  'routes.form.metadata.tags': '태그',
  'routes.form.metadata.maxTokens': '최대 컨텍스트 길이',
  'routes.form.metadata.dimension': '차원 수',
  'routes.form.metadata.license': '라이선스',
  'routes.form.metadata.releaseDate': '릴리스 날짜',
  'routes.form.metadata.languages': '언어',
  'routes.form.metadata.icons': '아이콘',
  'routes.form.metadata.uploadIcon': '아이콘 업로드',
  'routes.form.fallback.warning': '폴백 대상 변경 사항은 1분 후에 적용됩니다.',
  'routes.form.weight.tips': '라우팅 대상의 트래픽 가중치입니다.',
  'routes.lb.routeBy': '라우팅 방식',
  'routes.lb.enablePolicy': '정책 활성화',
  'routes.lb.enablePolicy.tips':
    '끄면 각 대상에 설정한 가중치에 따라 트래픽을 분배합니다. 켜면 아래 정책 플러그인이 대상을 선택하며, 활성화된 플러그인이 없으면 라운드 로빈 방식을 사용합니다.',
  'routes.lb.showWeight': '정책 가중치 표시',
  'routes.lb.showWeight.tips':
    '켜면 각 정책 카드에 가중치가 표시됩니다. 가중치가 높을수록 라우팅 대상 선택에 해당 정책이 더 크게 반영됩니다. 설정하지 않으면 서버 기본값을 사용합니다.',
  'routes.lb.routeBy.weight': '대상 가중치',
  'routes.lb.routeBy.rr': '라운드 로빈',
  'routes.lb.routeBy.rr.tips':
    '활성화된 정책이 없어 요청을 라운드 로빈 방식으로 분배합니다.',
  'routes.table.lbMode': '라우팅 방식',
  'routes.lb.mode.weighted': '대상 가중치',
  'routes.lb.mode.policy': '정책 기반 라우팅',
  'routes.lb.form.mode.weighted': '대상 가중치',
  'routes.lb.form.mode.policy': '정책',
  'routes.lb.form.mode.weighted.tips':
    '가중치에 따라 대상 간에 트래픽을 분배합니다. 각 대상의 가중치는 0보다 커야 합니다.',
  'routes.lb.form.mode.policy.tips':
    '활성화된 정책 플러그인이 대상을 선택합니다. 활성화된 플러그인이 없으면 라운드 로빈 방식을 사용합니다.',
  'routes.lb.mode.invalid': '유효하지 않음',
  'routes.lb.mode.invalid.tooltip':
    '가중치 설정이 혼재하여 게이트웨이가 이 라우트의 요청을 거부합니다. 모든 대상의 가중치를 0보다 크게 설정하거나 모두 0으로 설정하세요.',
  'routes.lb.sessionAffinity': '세션 고정',
  'routes.lb.sessionAffinity.tips':
    '같은 세션의 요청을 동일한 대상으로 전달합니다. 지정한 순서대로 헤더 또는 본문 필드의 세션 키를 확인해 세션을 식별합니다.',
  'routes.lb.sessionKeys':
    '세션 키 목록(순서대로 확인하여 첫 번째 일치 항목 적용)',
  'routes.lb.sessionKeys.source.header': '헤더',
  'routes.lb.sessionKeys.source.bodyKey': '본문 필드',
  'routes.lb.sessionKeys.keyPlaceholder': '키 이름(예: session-id)',
  'routes.lb.sessionKeys.add': '세션 키 추가',
  'routes.lb.sessionKeys.required':
    '세션 고정을 사용하려면 세션 키를 하나 이상 설정하세요.',
  'routes.lb.sessionKeys.keyRequired': '키 이름을 입력하세요.',
  'routes.lb.leastLoad': '처리 중인 요청이 가장 적은 대상 우선',
  'routes.lb.leastLoad.tips':
    '각 대상에서 처리 중인 요청 수를 기준으로 점수를 매겨 요청이 가장 적은 대상으로 우선 전달합니다.',
  'routes.lb.influence': '가중치',
  'routes.lb.weight.mixed':
    '가중치 기반 분배에서는 모든 대상의 가중치가 0보다 커야 합니다. 정책 기반 라우팅을 사용하려면 부하 분산 모드를 변경하세요.',
  'routes.form.target.maxRunningRequests': '최대 동시 요청 수',
  'routes.form.target.maxRunningRequests.tips':
    '이 대상의 인스턴스 하나가 동시에 처리할 수 있는 최대 요청 수입니다. 비워 두면 제한이 없습니다.',
  'routes.form.target.setFallback': '다음으로 설정',
  'routes.form.target.setFallback.tips':
    '이 대상을 폴백으로 설정합니다. 다른 대상이 실패할 때만 시도하며 목록에서의 위치는 바뀌지 않습니다.',
  'routes.form.target.advanced': '고급',
  'routes.form.target.setFallback.pending':
    '먼저 이 대상의 모델이나 공급자를 선택하세요.',
  'routes.lb.systemone': '의사 결정 서비스 라우팅',
  'routes.lb.systemone.tips':
    '작업 난이도에 따라 모델을 선택합니다. 길이를 제한한 각 요청을 모델 선택 질문과 함께 Jev 호환 의사 결정 서비스에 전달하고 결과를 가중 투표에 반영합니다. 결정에 실패하거나, 시간이 초과되거나, 2xx 이외의 응답을 받으면 자동으로 나머지 플러그인을 사용합니다.',
  'routes.lb.systemone.provider': '의사 결정 서비스',
  'routes.lb.systemone.provider.tips':
    '외부 TypeSafe 공급자나 로컬에 배포한 의사 결정 모델(decision 범주에서 실행 중인 배포)을 선택하세요.',
  'routes.lb.systemone.provider.group.local': '로컬 배포',
  'routes.lb.systemone.provider.required': '의사 결정 서비스를 선택하세요.',
  'routes.lb.systemone.provider.unset': '설정되지 않음',
  'routes.lb.systemone.instructions': '의사 결정 지침',
  'routes.lb.systemone.instructions.tips':
    '의사 결정 서비스에 보낼 모델 선택 질문에 덧붙이는 지침입니다.',
  'routes.lb.systemone.instructions.required': '의사 결정 지침을 입력하세요.',
  'routes.lb.systemone.criteria': '모델 평가 기준',
  'routes.lb.systemone.criteria.add': '평가 기준 추가',
  'routes.lb.systemone.criteria.tips':
    '모델 이름 → 기능 설명. 의사 결정 서비스는 이 정보를 바탕으로 각 요청에 적합한 모델을 선택합니다.',
  'routes.lb.systemone.criteria.generate': '라우팅 대상에서 생성',
  'routes.lb.systemone.criteria.modelPlaceholder': '모델 이름',
  'routes.lb.systemone.criteria.descPlaceholder':
    '기능 설명(예: 추론 성능 최상 / 저렴하고 빠름)',
  'routes.lb.systemone.criteria.required':
    '지능형 라우팅을 사용하려면 모델 평가 기준을 하나 이상 설정하세요.',
  'routes.lb.systemone.criteria.empty': '추가한 평가 기준이 없습니다.',
  'routes.lb.systemone.criteria.nameRequired':
    '각 평가 기준의 모델 이름을 입력하세요.',
  'routes.lb.systemone.criteria.valueRequired':
    '각 평가 기준의 기능 설명을 입력하세요.',
  'routes.lb.systemone.criteria.duplicate':
    '평가 기준에 같은 모델 이름을 중복으로 사용할 수 없습니다.',
  'routes.lb.groups.title': '라우팅 대상 그룹',
  'routes.lb.groups.tips':
    '정책 플러그인을 적용하기 전에 요청별로 후보 대상을 좁힙니다. 모든 조건을 충족하는 첫 번째 그룹을 선택하고 이 그룹에 속한 대상만 남깁니다. 새 라우트에는 default 그룹이 자동으로 생성됩니다. 이 그룹은 항상 마지막에 위치하며 다른 그룹과 일치하지 않는 요청을 받습니다.',
  'routes.lb.groups.add': '그룹 추가',
  'routes.lb.groups.remove': '그룹 제거',
  'routes.lb.groups.moveToEnd': '맨 아래로 이동',
  'routes.lb.groups.unnamed': '(이름 없음)',
  'routes.lb.groups.default.tips':
    'default 그룹은 조건 없이 다른 그룹과 일치하지 않는 모든 요청을 받습니다. 편집할 수 없으며 삭제만 가능합니다. 각 대상의 ‘그룹’ 열에서 이 그룹에 포함할 대상을 선택하세요.',
  'routes.lb.groups.default.reserved':
    '‘default’는 자동으로 생성되는 기본 그룹에 예약된 이름입니다. 다른 이름을 입력하세요.',
  'routes.lb.groups.catchAllNotLast':
    '조건이 없는 그룹은 모든 요청과 일치하므로 그 뒤의 그룹은 사용되지 않습니다. 마지막 그룹만 조건을 비워 둘 수 있습니다. 이 그룹에 조건을 추가하거나 맨 아래로 이동하세요.',
  'routes.lb.groups.noMembersRequired':
    '‘{name}’ 그룹에 대상이 없습니다. 각 대상의 ‘그룹’ 열에서 포함할 대상을 선택하거나 이 그룹을 삭제하세요. 대상이 없는 그룹은 저장되지 않습니다.',
  'routes.lb.groups.byModel': '모델 이름으로 그룹화',
  'routes.lb.groups.length': '길이',
  'routes.lb.groups.context': '컨텍스트 길이',
  'routes.lb.groups.context.tips':
    '요청 크기가 이 범위에 속해야 합니다. 요청 본문의 바이트 수 또는 예상 프롬프트 토큰 수를 기준으로 합니다. 토큰 수는 게이트웨이가 토크나이저로 직접 계산하며 바이트 수로 환산하지 않습니다. 측정되지 않은 요청은 일치하지 않습니다. 비워 둔 쪽의 한도는 적용되지 않습니다.',
  'routes.lb.groups.context.add': '컨텍스트 조건 추가',
  'routes.lb.groups.context.remove': '컨텍스트 조건 제거',
  'routes.lb.groups.context.required':
    '컨텍스트 조건의 최솟값과 최댓값 중 하나 이상을 입력하거나 조건을 제거하세요.',
  'routes.lb.groups.context.type.bytes': '바이트',
  'routes.lb.groups.context.type.tokens': '토큰(예상)',
  'routes.lb.groups.nameRequired': '각 그룹의 이름을 입력하세요.',
  'routes.lb.groups.nameInvalid':
    '그룹 이름은 영문 소문자로 시작하고 영문 소문자, 숫자, 하이픈만 사용할 수 있습니다(최대 63자).',
  'routes.lb.groups.duplicate': '그룹 이름은 중복될 수 없습니다.',
  'routes.lb.groups.header': '요청 헤더',
  'routes.lb.groups.header.tips':
    '요청 헤더 조건을 모두 충족해야 합니다. 조건이 없는 그룹은 모든 요청과 일치합니다.',
  'routes.lb.groups.header.add': '요청 헤더 조건 추가',
  'routes.lb.groups.header.remove': '요청 헤더 조건 제거',
  'routes.lb.groups.header.namePlaceholder': '요청 헤더 이름(예: x-tenant)',
  'routes.lb.groups.header.valuePlaceholder': '값',
  'routes.lb.groups.header.nameRequired':
    '각 조건의 요청 헤더 이름을 입력하세요.',
  'routes.lb.groups.header.valueRequired':
    '각 요청 헤더 조건의 값을 입력하세요.',
  'routes.lb.groups.match.exact': '정확히 일치',
  'routes.lb.groups.match.prefix': '접두사 일치',
  'routes.lb.groups.contextMin': '최솟값',
  'routes.lb.groups.contextMax': '최댓값',
  'routes.lb.groups.context.range':
    '최소 컨텍스트 길이는 최대 컨텍스트 길이보다 클 수 없습니다.',
  'routes.lb.groups.tokens.range':
    '최소 토큰 수는 최대 토큰 수보다 클 수 없습니다.',
  'routes.lb.groups.image': '이미지 콘텐츠',
  'routes.lb.groups.image.tips':
    '요청에 이미지가 포함되어 있는지 확인합니다. ‘이미지 없음’도 조건입니다(텍스트 전용 풀). 확인하지 않으려면 조건을 제거하세요.',
  'routes.lb.groups.image.add': '이미지 조건 추가',
  'routes.lb.groups.image.remove': '이미지 조건 제거',
  'routes.lb.groups.image.yes': '이미지 포함',
  'routes.lb.groups.image.no': '이미지 없음',
  'routes.lb.groups.imageShort': '이미지 포함',
  'routes.lb.groups.image.statusYes': '있음',
  'routes.lb.groups.image.statusNo': '없음',
  'routes.lb.groups.lengthUnit.tokens': '토큰',
  'routes.lb.groups.lengthUnit.bytes': '바이트',
  'routes.lb.groups.members': '대상',
  'routes.lb.groups.none': '그룹 없음',
  'routes.lb.groups.noMembers': '대상 없음',
  'routes.lb.groups.name': '이름',
  'routes.lb.groups.namePlaceholder': '영문 소문자, 숫자, 하이픈(예: premium)',
  'routes.lb.groups.editTitle': '그룹 편집',
  'routes.lb.groups.addTitle': '그룹 추가',
  'routes.lb.failoverRetries': '그룹 내 장애 조치 시 대상 재선택 횟수',
  'routes.lb.failoverRetries.tips':
    '요청이 실패할 때 같은 그룹의 다른 대상으로 전환할 수 있는 횟수입니다. 기본값인 0이면 첫 시도에 실패한 후 바로 폴백 대상으로 전환합니다. 같은 대상을 두 번 시도하지 않으므로 최대 횟수는 그룹 내 대상 수에 따라 제한됩니다.',
  'routes.lb.fallbackFailoverRetries': '장애 조치 시 폴백 대상 재선택 횟수',
  'routes.lb.fallbackFailoverRetries.tips':
    '폴백 대상에 적용되는 별도의 재선택 한도입니다. 그룹 내에서 이미 사용한 횟수와 관계없이 폴백 단계부터 다시 계산합니다. 기본값인 0이면 폴백 대상을 한 번만 시도합니다.',
  'routes.form.target.inGroups': '그룹',
  'routes.form.target.inGroups.add': '그룹에 추가',
  'routes.form.target.inGroups.allJoined': '모든 그룹에 추가됨',
  'routes.form.target.inGroups.fallback':
    '폴백 대상은 그룹 라우팅에서 제외되며 다른 대상이 실패한 경우에만 시도합니다.',
  'routes.form.target.fallbackShort': '폴백'
};
