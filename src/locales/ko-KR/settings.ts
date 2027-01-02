export default {
  'alertBell.clear': '현재 워커 노드 경보가 없습니다.',
  'alertBell.partial': '일부 워커 노드의 모니터링 데이터가 없습니다.',
  'alertBell.unconfigured': '호스트 데이터 수집이 설정되지 않았습니다.',
  'alertBell.empty': '현재 범위에 관리되는 노드가 없습니다.',
  'alertBell.unavailable': '지금은 노드 경보를 확인할 수 없습니다.',
  'alertBell.loading': '노드 경보를 불러오는 중…',
  'alertBell.notifications': '알림 설정',
  'alertBell.host': '노드 경보',
  'alertBell.viewNode': '노드 보기',
  'alertBell.description':
    '노드 경보는 실시간 모니터링을 기반으로 합니다. 통합 알림은 아래 규칙에서 별도로 설정합니다.',
  'alertBell.firstHundred': '처음 100건만 표시',
  'alertBell.rules': '통합 경보',
  'alertBell.rulesUnavailable': '지금은 통합 경보를 확인할 수 없습니다.',

  'settings.enterValue': '{name} 입력',
  'settings.general.description':
    '배포 기본값, 서버 로그 수준, 벤치마크 보관 파일 및 콘텐츠 업데이트 소스를 관리합니다.',
  'settings.authentication.description':
    'SSO 방식과 사용자 속성 매핑을 설정합니다.',
  'settings.observability.description':
    '트레이스 및 로그 내보내기 대상과 Loki 로그 조회 주소를 설정합니다.',
  'settings.priorityClasses.description':
    '요청 우선순위 등급을 관리합니다. 값이 클수록 우선순위가 높습니다.',
  'settings.general': '일반 설정 및 문제 해결',
  'settings.server_external_url': '서버 외부 접속 주소',
  'settings.server_external_url.description':
    '로그인 콜백과 클러스터 접속에 사용됩니다. 비워 두면 CAS 콜백 주소를 별도로 설정해야 합니다. 모든 서버를 다시 시작하면 적용됩니다.',
  'settings.system_default_container_registry': '시스템 기본 이미지 레지스트리',
  'settings.system_default_container_registry.description':
    '프로토콜을 생략하세요. 비워 두면 기본 레지스트리를 사용합니다. 클러스터 설정이 우선합니다. 이후 배포에 새 레지스트리를 적용하려면 기존 워커 노드를 다시 시작하세요.',
  'settings.general.basic': '일반 설정',
  'settings.troubleshooting': '로그를 통한 문제 해결',
  'settings.debug': '디버그 모드',
  'settings.log_level': '서버 로그 수준',
  'settings.server_logging.description':
    '디버그 모드에서는 DEBUG 또는 TRACE를 사용하고 끄면 INFO로 돌아갑니다. 변경 사항은 몇 초 안에 모든 서버에 동기화되며 워커 노드에는 영향을 주지 않습니다.',
  'settings.invalidExternalUrl':
    '인증 정보, 쿼리 매개변수, 프래그먼트가 없는 HTTPS 기본 URL을 입력하세요.',
  'settings.invalidRegistry':
    '도메인, IP 주소, localhost 또는 포트가 포함된 호스트 이름을 입력하세요. 프로젝트 경로는 추가할 수 있지만 프로토콜과 인증 정보는 포함하지 마세요.',
  'settings.partialSave':
    '일부 설정만 저장되었습니다. 저장되지 않은 항목을 확인한 후 다시 시도하세요.',
  'settings.generalReview':
    '배포 설정의 우선 적용이 해제되었습니다. 기존 설정을 다시 활성화하려면 내용을 확인한 후 저장하세요.',
  'settings.reviewSave': '확인 및 저장',
  'settings.restart_required':
    '새 주소를 적용하려면 모든 서버를 다시 시작하세요.',
  'settings.authentication': '인증 및 SSO',
  'settings.observability': '관측 가능성',
  'settings.trace_export': '트레이스 내보내기',
  'settings.log_export': '로그 내보내기',
  'settings.log_query': 'Loki 쿼리',
  'settings.basic': '기본 정보',
  'settings.identity': 'ID 공급자',
  'settings.mapping': '사용자 속성 매핑',
  'settings.mappingHint':
    'ID 공급자가 반환하는 속성 이름을 입력하세요. 비워 두면 프로토콜 기본 규칙을 따릅니다.',
  'settings.enableSSO': 'SSO 사용',
  'settings.localLogin':
    '로컬 로그인은 계속 사용할 수 있습니다. SSO를 활성화하거나 ID 공급자를 변경하기 전에 다른 브라우저 창에서 로컬 관리자 계정으로 로그인할 수 있는지 확인하세요.',
  'settings.provider': '인증 프로토콜',
  'settings.external_auth_provider_name': '로그인 버튼 이름',
  'settings.external_auth_default_inactive': '새 사용자 기본 비활성화',
  'settings.inactiveHint':
    '새 사용자가 처음 로그인하면 관리자가 계정을 활성화해야 합니다.',
  'settings.oidc_issuer': 'Issuer URL',
  'settings.oidc_client_id': 'Client ID',
  'settings.oidc_client_secret': 'Client Secret',
  'settings.oidc_redirect_uri': '콜백 주소',
  'settings.oidc_pkce': 'PKCE 사용',
  'settings.pkceHint': 'S256 방식으로 인증 코드를 검증합니다.',
  'settings.oidc_skip_userinfo': 'UserInfo 건너뛰기',
  'settings.skipHint': 'ID 토큰에서 사용자 속성을 가져옵니다.',
  'settings.saml_idp_entity_id': 'IdP Entity ID',
  'settings.saml_idp_server_url': 'IdP SSO URL',
  'settings.saml_idp_logout_url': 'IdP 로그아웃 URL',
  'settings.saml_idp_x509_cert': 'IdP 서명 인증서',
  'settings.saml_sp_entity_id': 'SP Entity ID',
  'settings.saml_sp_acs_url': 'SP ACS URL',
  'settings.saml_sp_slo_url': 'SP SLO URL',
  'settings.saml_sp_x509_cert': 'SP 인증서',
  'settings.saml_sp_private_key': 'SP 개인 키',
  'settings.saml_sp_attribute_prefix': '속성 접두사',
  'settings.signing': '싱글 로그아웃 및 SP 서명(선택 사항)',
  'settings.cas_server_url': 'CAS Server URL',
  'settings.cas_callback_url': 'CAS 콜백 주소',
  'settings.cas_validate_endpoint': '티켓 검증 경로',
  'settings.callbackRequired':
    'ID 공급자에 등록한 HTTPS 콜백 주소를 입력하세요. 사이트 도메인을 사용하고 루프백 주소는 피하세요.',
  'settings.registerCallback': '이 주소를 ID 공급자에 등록하세요.',
  'settings.casCallback':
    '이 콜백 주소를 등록하고 동적 매개변수 tokenflash_cas_state를 허용하세요. 콜백 주소와 도메인이 동일한 HTTPS 콘솔에서 CAS 로그인을 시작하세요.',
  'settings.username': '사용자 이름',
  'settings.fullName': '이름',
  'settings.avatar': '프로필 이미지 URL',
  'settings.preview': '로그인 페이지 미리 보기',
  'settings.previewHint':
    '초안을 기준으로 미리 봅니다. 로그인은 시작되지 않습니다.',
  'settings.configured': '설정됨',
  'settings.replace': '교체',
  'settings.keep': '기존 인증 정보 유지',
  'settings.willClear': '저장 시 삭제',
  'settings.newCredential':
    '대상이 변경되었습니다. 인증 정보를 다시 입력하세요. 선택 사항인 인증 정보는 직접 삭제할 수도 있습니다.',
  'settings.enableExport': '외부로 내보내기 사용',
  'settings.enableQuery': '로그 조회 사용',
  'settings.experimental': '실험적 기능',
  'settings.trace_export.direct':
    '배포 설정에 따라 외부 Collector로 직접 전송합니다. 기본 제공 Tempo는 비활성화되었습니다.',
  'settings.trace_export.description':
    '기본 제공 Tempo에 추론 트레이스를 보관하면서 외부 Collector에도 사본을 보냅니다.',
  'settings.log_export.description':
    '필터링하고 민감한 정보를 마스킹한 로그를 외부 Collector로 전송합니다. 진단 도구에서 로그를 조회하려면 Loki 쿼리도 설정해야 합니다.',
  'settings.log_query.description':
    '진단 도구와 AI 어시스턴트가 기존 로그를 조회하는 데 사용됩니다. 로그 내보내기와는 독립적으로 작동합니다.',
  'settings.trace_export.endpoint': 'Collector 주소(OTLP/gRPC)',
  'settings.log_export.endpoint': 'Collector 주소(OTLP/HTTP)',
  'settings.url': 'Loki 쿼리 기본 URL',
  'settings.tls': 'TLS 사용',
  'settings.tlsHint': '신뢰할 수 있는 인증서로 Collector를 검증합니다.',
  'settings.authorization': 'Authorization',
  'settings.externalWarning':
    '활성화하면 모든 조직의 데이터가 이 대상으로 전송됩니다. 신뢰할 수 있는 대상인지 확인하세요.',
  'settings.managed':
    '배포 매개변수가 이 설정 그룹을 관리하므로 이 페이지에서는 읽기만 가능합니다. 배포 설정에서 변경하세요.',
  'settings.upgradeReadOnly':
    '이 서버의 시스템 설정은 읽기 전용입니다. 업그레이드 중이라면 완료 후 읽기 전용 제한이 해제될 때까지 기다리세요.',
  'settings.keyRequired':
    '현재 서버에 유효한 암호화 키가 없습니다. 초안을 테스트하거나 인증 정보가 없는 설정을 저장할 수는 있습니다. 인증 정보를 저장하려면 모든 서버에 동일한 TOKENFLASH_SYSTEM_SETTINGS_KEY를 설정하세요. Helm 사용 시 server.settingsKeySecretName을 지정하세요.',
  'settings.keyUnavailable':
    '시스템 설정 키를 사용할 수 없거나 저장된 인증 정보를 복호화할 수 없습니다. 모든 서버에서 기존 키를 복원한 후 다시 시도하세요. 새 키로는 기존 인증 정보를 복구할 수 없습니다.',
  'settings.readOnly': '읽기 전용',
  'settings.unsaved': '저장되지 않음',
  'settings.discard': '변경 사항 취소',
  'settings.continue': '계속 편집',
  'settings.authentication.test': '연결 확인',
  'settings.validate': '설정 검증',
  'settings.trace_export.test': '테스트 스팬 전송',
  'settings.log_export.test': '테스트 로그 전송',
  'settings.log_query.test': '쿼리 테스트',
  'settings.saved': '설정을 저장했습니다.',
  'settings.stop': '{name} 기능을 비활성화하시겠습니까?',
  'settings.authentication.stop':
    '로그인 페이지에서 SSO 버튼을 숨깁니다. 로컬 로그인에는 영향이 없습니다.',
  'settings.trace_export.stop':
    '트레이스 외부 전송을 중지합니다. 로그 내보내기에는 영향이 없습니다.',
  'settings.log_export.stop':
    '로그 외부 전송을 중지합니다. 트레이스 내보내기에는 영향이 없습니다.',
  'settings.log_query.stop': '진단 도구에서 Loki 로그를 조회할 수 없게 됩니다.',
  'settings.changeTarget': '외부 내보내기 대상 확인',
  'settings.changeIdentity':
    'ID 공급자 또는 사용자 이름 매핑을 변경하시겠습니까?',
  'settings.identityWarning':
    '사용자가 다시 로그인해야 할 수 있습니다. 기존 계정 연결과 충돌하면 저장할 수 없습니다.',
  'settings.identityConflict':
    '이 로그인 프로토콜에 연결된 기존 계정이 있습니다. 원래 ID 공급자와 사용자 이름 매핑을 유지하거나 기존 배포 설정을 계속 사용하세요.',
  'settings.conflict':
    '설정, 관리 소스 또는 버전이 충돌합니다. 새로 고친 후 다시 시도하세요.',
  'settings.loadFailed': '설정을 불러올 수 없습니다.',
  'settings.catalogFailed':
    '지금은 시스템 설정 목록을 불러올 수 없습니다. 페이지를 새로 고친 후 다시 시도하세요.',
  'settings.saveFailed':
    '저장하지 못했습니다. 입력한 내용과 서버 설정을 확인하세요.',
  'settings.checkFields': '빨간색으로 표시된 필드를 확인하세요.',
  'settings.invalidUrl':
    '인증 정보, 쿼리 매개변수, 프래그먼트가 없는 HTTP(S) 주소를 입력하세요.',
  'settings.requiresHttps': 'SSO 주소는 HTTPS를 사용해야 합니다.',
  'settings.requiresTls':
    '인증 정보를 사용하려면 TLS를 활성화하거나 HTTPS를 사용해야 합니다.',
  'settings.pem': 'PEM 형식의 인증서를 입력하세요.',
  'settings.hostPort':
    '호스트 이름과 포트를 입력하세요(예: collector.example.com:4317).',
  'settings.logPath': '전체 로그 수신 경로를 입력하세요(예: /v1/logs).',
  'settings.useAuth': 'Authorization 사용',
  'settings.authTestHint':
    '초안만 확인하고 저장하지 않습니다. 인증 흐름과 속성 매핑을 검증하려면 실제로 로그인해야 합니다.',
  'settings.testHint': '서버에서 초안을 테스트하며 설정은 저장하지 않습니다.',
  'settings.review_required':
    '배포 설정의 우선 적용이 해제되어 기존 설정이 일시 중지되었습니다. 설정을 확인한 후 다시 활성화하고 저장하세요.',
  'settings.trace_export.setup_required':
    '내보내기 전에 관리형 분산 추적을 활성화하세요. Docker에서는 TOKENFLASH_MANAGED_TRACE_EXPORT=true로 설정하고 서버 컨테이너를 다시 만드세요. Helm에서는 tracing.managedExport=true로 설정하고 서버 릴리스를 업그레이드하세요.',
  'settings.log_export.setup_required':
    '내보내기 전에 관리형 로그 수집을 활성화하고 로그 읽기 권한을 부여하세요. Docker에서는 TOKENFLASH_MANAGED_LOG_EXPORT=true로 설정하고 서버 컨테이너를 다시 만드세요. Helm에서는 logging.managedExport=true로 설정하고 서버 릴리스를 업그레이드하세요.',
  'settings.trace_export.forwarder_unavailable':
    '관리형 분산 추적은 활성화되었으나 로컬 트레이스 전달 서비스를 사용할 수 없습니다. 서버 시작 로그와 트레이스 전달 설정을 확인하세요.',
  'settings.log_export.forwarder_unavailable':
    '관리형 로그 수집은 활성화되었으나 로컬 로그 전달 서비스를 사용할 수 없습니다. 서버 시작 로그와 로그 전달 설정을 확인하세요.',
  'settings.exportSaved':
    '설정을 저장했습니다. 몇 초 안에 새 설정을 불러옵니다.',
  'settings.test.oidc.success':
    'OIDC 검색 정보 검증에 성공했습니다. 별도로 로그인하여 인증 정보, 콜백, 사용자 매핑을 검증하세요.',
  'settings.test.oidc.failure':
    'OIDC 확인에 실패했습니다. Issuer URL과 검색 문서의 엔드포인트를 확인하고 서버에서 HTTPS로 ID 공급자에 접속할 수 있는지 확인하세요.',
  'settings.test.saml.success':
    'SAML 설정 및 인증서 검증에 성공했습니다. 별도로 로그인하여 어설션과 사용자 매핑을 검증하세요.',
  'settings.test.saml.failure':
    'SAML 검증에 실패했습니다. IdP 및 SP 설정과 인증서 유효 기간을 확인하고 SP 개인 키가 인증서와 일치하는지 확인하세요.',
  'settings.test.cas.success':
    'CAS 로그인 페이지에 접속할 수 있습니다. 별도로 로그인하여 티켓과 사용자 매핑을 검증하세요.',
  'settings.test.cas.failure':
    'CAS 확인에 실패했습니다. CAS 서비스 주소를 확인하고 서버에서 HTTPS로 로그인 페이지에 접속할 수 있는지 확인하세요.',
  'settings.test.trace_export.success':
    'Collector가 서버에서 전송한 테스트 스팬을 수신했습니다. 이후 저장 단계는 확인하지 않았습니다.',
  'settings.test.trace_export.failure':
    '테스트 스팬 전송에 실패했습니다. OTLP/gRPC 주소, TLS, 인증 정보 및 서버 네트워크 연결을 확인하세요.',
  'settings.test.log_export.success':
    'Collector가 서버에서 전송한 테스트 로그를 수신했습니다. 이후 저장 단계는 확인하지 않았습니다.',
  'settings.test.log_export.failure':
    '테스트 로그 전송에 실패했습니다. 전체 OTLP/HTTP 주소, 인증 정보 및 서버 네트워크 연결을 확인하세요.',
  'settings.test.log_query.success':
    'Loki 쿼리에 성공했습니다. 결과가 비어 있어도 정상입니다.',
  'settings.test.log_query.failure':
    'Loki 쿼리에 실패했습니다. 쿼리 기본 URL, 조회 권한 및 서버 네트워크 연결을 확인하세요.',
  'settings.email': '이메일',
  'settings.invalidLdapUrl': '유효한 ldap:// 또는 ldaps:// 주소를 입력하세요.',
  'settings.external_auth_groups': '사용자 그룹 속성',
  'settings.external_auth_group_sync': '로그인 시 사용자 그룹 동기화',
  'settings.ldap_url': 'LDAP 서버 주소',
  'settings.ldap_starttls': 'StartTLS 사용',
  'settings.ldap_ca_cert': 'LDAP CA 인증서',
  'settings.ldap_bind_dn': '바인드 DN',
  'settings.ldap_bind_password': '바인드 비밀번호',
  'settings.ldap_user_base_dn': '사용자 기본 DN',
  'settings.ldap_user_filter': '사용자 필터',
  'settings.ldap_username_attribute': '사용자 이름 속성',
  'settings.ldap_full_name_attribute': '성명 속성',
  'settings.ldap_email_attribute': '이메일 속성',
  'settings.ldap_group_base_dn': '사용자 그룹 기본 DN',
  'settings.ldap_group_filter': '사용자 그룹 필터',
  'settings.ldap_group_name_attribute': '사용자 그룹 이름 속성',
  'settings.ldap_group_member_attribute': '사용자 그룹 구성원 속성',
  'settings.ldap_group_sync_enabled': 'LDAP 사용자 그룹 동기화 사용'
};
