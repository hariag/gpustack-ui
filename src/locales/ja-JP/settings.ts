export default {
  'alertBell.clear': '現在、ワーカーノードのアラートはありません',
  'alertBell.partial': '一部のワーカーノードで監視データが不足しています',
  'alertBell.unconfigured': 'ホストのデータ収集は未設定です',
  'alertBell.empty': 'この範囲には管理対象のノードがありません',
  'alertBell.unavailable': '現在、ノードのアラートを取得できません',
  'alertBell.loading': 'ノードのアラートを取得中…',
  'alertBell.notifications': '通知設定',
  'alertBell.host': 'ノードのアラート',
  'alertBell.viewNode': 'ノードを表示',
  'alertBell.description':
    'ノードのアラートはリアルタイム監視に基づきます。一括通知は下のルールで別途設定します。',
  'alertBell.firstHundred': '先頭の 100 件のみ表示',
  'alertBell.rules': '一括アラート',
  'alertBell.rulesUnavailable': '現在、一括アラートを取得できません',

  'settings.enterValue': '{name}を入力してください',
  'settings.general.description':
    'デプロイのデフォルト値、サーバーのログレベル、ベンチマークのアーカイブ、コンテンツの更新元を管理します。',
  'settings.authentication.description':
    'シングルサインオンとユーザー属性のマッピングを設定します。',
  'settings.observability.description':
    'トレースとログの送信先、ログ検索用の Loki URL を設定します。',
  'settings.priorityClasses.description':
    'リクエストの優先度クラスを管理します。値が大きいほど優先度が高くなります。',
  'settings.general': '一般設定とトラブルシューティング',
  'settings.server_external_url': 'サーバーの外部アクセス URL',
  'settings.server_external_url.description':
    'ログイン時のコールバックとクラスターへのアクセスに使用します。空欄の場合は CAS のコールバック URL を別途設定してください。すべてのサーバーを再起動すると反映されます。',
  'settings.system_default_container_registry':
    'システムのデフォルトイメージレジストリ',
  'settings.system_default_container_registry.description':
    'スキームを省略してください。空欄の場合はデフォルトのレジストリを使用します。クラスター設定が優先されます。今後のデプロイに反映するには、既存のワーカーノードを再起動してください。',
  'settings.general.basic': '一般設定',
  'settings.troubleshooting': 'ログを使ったトラブルシューティング',
  'settings.debug': 'デバッグモード',
  'settings.log_level': 'サーバーのログレベル',
  'settings.server_logging.description':
    'デバッグモードでは DEBUG または TRACE を使用し、オフにすると INFO に戻ります。変更は数秒ですべてのサーバーに反映され、ワーカーノードには影響しません。',
  'settings.invalidExternalUrl':
    '認証情報、クエリ、フラグメントを含まない HTTPS ベース URL を入力してください。',
  'settings.invalidRegistry':
    'ドメイン、IP、localhost、またはポート付きホスト名を入力してください。プロジェクトパスは指定できますが、スキームと認証情報は含めないでください。',
  'settings.partialSave':
    '一部の設定を保存しました。未保存の項目を確認して、もう一度お試しください。',
  'settings.generalReview':
    'デプロイ設定による上書きが解除されました。値を確認し、保存して再適用してください。',
  'settings.reviewSave': '確認して保存',
  'settings.restart_required':
    '新しい URL を適用するには、すべてのサーバーを再起動してください。',
  'settings.authentication': '認証と SSO',
  'settings.observability': 'オブザーバビリティ',
  'settings.trace_export': 'トレースのエクスポート',
  'settings.log_export': 'ログのエクスポート',
  'settings.log_query': 'Loki クエリ',
  'settings.basic': '基本情報',
  'settings.identity': 'ID プロバイダー',
  'settings.mapping': 'ユーザー属性のマッピング',
  'settings.mappingHint':
    'ID プロバイダーが返す属性名を入力します。空欄の場合はプロトコルのデフォルトの規則を使用します。',
  'settings.enableSSO': 'シングルサインオンを有効化',
  'settings.localLogin':
    'ローカルログインは引き続き利用できます。SSO を有効にする前や認証先を変更する前に、別のブラウザーウィンドウでローカル管理者としてログインできることを確認してください。',
  'settings.provider': '認証プロトコル',
  'settings.external_auth_provider_name': 'ログインボタンの名前',
  'settings.external_auth_default_inactive':
    '新規ユーザーの初期状態を無効にする',
  'settings.inactiveHint':
    '新規ユーザーが初めてログインした後、管理者によるアカウントの有効化が必要です。',
  'settings.oidc_issuer': 'Issuer URL',
  'settings.oidc_client_id': 'Client ID',
  'settings.oidc_client_secret': 'Client Secret',
  'settings.oidc_redirect_uri': 'コールバック URL',
  'settings.oidc_pkce': 'PKCE を有効化',
  'settings.pkceHint': 'S256 で認可コードを検証します。',
  'settings.oidc_skip_userinfo': 'UserInfo をスキップ',
  'settings.skipHint': 'ID トークンからユーザー属性を取得します。',
  'settings.saml_idp_entity_id': 'IdP Entity ID',
  'settings.saml_idp_server_url': 'IdP SSO URL',
  'settings.saml_idp_logout_url': 'IdP ログアウト URL',
  'settings.saml_idp_x509_cert': 'IdP 署名証明書',
  'settings.saml_sp_entity_id': 'SP Entity ID',
  'settings.saml_sp_acs_url': 'SP ACS URL',
  'settings.saml_sp_slo_url': 'SP SLO URL',
  'settings.saml_sp_x509_cert': 'SP 証明書',
  'settings.saml_sp_private_key': 'SP 秘密鍵',
  'settings.saml_sp_attribute_prefix': '属性の接頭辞',
  'settings.signing': 'シングルログアウトと SP 署名（任意）',
  'settings.cas_server_url': 'CAS Server URL',
  'settings.cas_callback_url': 'CAS コールバック URL',
  'settings.cas_validate_endpoint': 'チケット検証パス',
  'settings.callbackRequired':
    'ID プロバイダーに登録した HTTPS コールバック URL を入力してください。サイトのドメインを使用し、ループバックアドレスは避けてください。',
  'settings.registerCallback':
    'この URL を ID プロバイダーに登録してください。',
  'settings.casCallback':
    'このコールバック URL を登録し、動的パラメーター tokenflash_cas_state を許可してください。コールバック URL と同じドメインの HTTPS コンソールから CAS ログインを開始してください。',
  'settings.username': 'ユーザー名',
  'settings.fullName': '氏名',
  'settings.avatar': 'アバター URL',
  'settings.preview': 'ログイン画面のプレビュー',
  'settings.previewHint': '下書きのプレビューです。ログインは開始されません。',
  'settings.configured': '設定済み',
  'settings.replace': '置き換え',
  'settings.keep': '既存の認証情報を保持',
  'settings.willClear': '保存時に削除',
  'settings.newCredential':
    '宛先が変更されました。認証情報を再入力してください。任意の認証情報は明示的に削除することもできます。',
  'settings.enableExport': '外部エクスポートを有効化',
  'settings.enableQuery': 'ログクエリを有効化',
  'settings.experimental': '試験的機能',
  'settings.trace_export.direct':
    'デプロイ設定によりトレースを外部 Collector に直接送信しています。組み込みの Tempo は無効です。',
  'settings.trace_export.description':
    '組み込みの Tempo に推論トレースを保持し、外部 Collector にもコピーを送信します。',
  'settings.log_export.description':
    'フィルタリングとマスキングを行ったログを外部 Collector に送信します。診断ツールでログを検索するには、Loki クエリも設定してください。',
  'settings.log_query.description':
    '診断と AI アシスタントで既存ログを検索します。ログのエクスポートとは独立しています。',
  'settings.trace_export.endpoint': 'Collector アドレス（OTLP/gRPC）',
  'settings.log_export.endpoint': 'Collector URL（OTLP/HTTP）',
  'settings.url': 'Loki クエリのベース URL',
  'settings.tls': 'TLS を有効化',
  'settings.tlsHint': '信頼済み証明書で Collector を検証します。',
  'settings.authorization': 'Authorization',
  'settings.externalWarning':
    'すべての組織のデータが送信されます。信頼できる宛先であることを確認してください。',
  'settings.managed':
    'このグループはデプロイ側で管理されているため読み取り専用です。デプロイ設定で変更してください。',
  'settings.upgradeReadOnly':
    'このサーバーのシステム設定は読み取り専用です。アップグレード中の場合は、完了後に書き込みが許可されるまでお待ちください。',
  'settings.keyRequired':
    'このサーバーに有効な暗号化キーがありません。下書きのテストと認証情報を含まない設定の保存は可能です。認証情報を保存するには、すべてのサーバーに同じ TOKENFLASH_SYSTEM_SETTINGS_KEY を設定してください。Helm を使用する場合は server.settingsKeySecretName を指定してください。',
  'settings.keyUnavailable':
    'システム設定の暗号化キーを利用できないか、保存済みの認証情報を復号できません。すべてのサーバーで元のキーを復元してから、もう一度お試しください。新しいキーでは既存の認証情報を復元できません。',
  'settings.readOnly': '読み取り専用',
  'settings.unsaved': '未保存',
  'settings.discard': '変更を破棄',
  'settings.continue': '編集を続ける',
  'settings.authentication.test': '接続を確認',
  'settings.validate': '設定を検証',
  'settings.trace_export.test': 'テストスパンを送信',
  'settings.log_export.test': 'テストログを送信',
  'settings.log_query.test': 'クエリをテスト',
  'settings.saved': '設定を保存しました。',
  'settings.stop': '{name} を無効にしますか？',
  'settings.authentication.stop':
    'ログイン画面からシングルサインオンのボタンを非表示にします。ローカルログインは引き続き利用できます。',
  'settings.trace_export.stop':
    'トレースの外部送信を停止します。ログのエクスポートには影響しません。',
  'settings.log_export.stop':
    'ログの外部送信を停止します。トレースのエクスポートには影響しません。',
  'settings.log_query.stop':
    '診断ツールから Loki のログを検索できなくなります。',
  'settings.changeTarget': '外部の送信先を確認',
  'settings.changeIdentity':
    'ID プロバイダーまたはユーザー名のマッピングを変更しますか？',
  'settings.identityWarning':
    'ユーザーの再ログインが必要になる場合があります。既存のアカウントの関連付けと競合する場合は保存できません。',
  'settings.identityConflict':
    '既存のアカウントがこのログインプロトコルに関連付けられています。元の ID プロバイダーとユーザー名のマッピングを維持するか、元のデプロイ設定を引き続き使用してください。',
  'settings.conflict':
    '設定、管理元、またはバージョンが競合しています。更新して再試行してください。',
  'settings.loadFailed': '設定を読み込めません。',
  'settings.catalogFailed':
    '現在、システム設定の一覧を読み込めません。ページを再読み込みしてから、もう一度お試しください。',
  'settings.saveFailed':
    '保存できません。入力とサーバー設定を確認してください。',
  'settings.checkFields': '赤色で表示された項目を確認してください。',
  'settings.invalidUrl':
    '認証情報、クエリ、フラグメントを含まない HTTP(S) URL を入力してください。',
  'settings.requiresHttps': 'シングルサインオンには HTTPS が必要です。',
  'settings.requiresTls':
    '認証情報を使用する場合は、TLS を有効にするか HTTPS を使用してください。',
  'settings.pem': 'PEM 形式の証明書を入力してください。',
  'settings.hostPort':
    'ホスト名とポートを入力してください（例：collector.example.com:4317）。',
  'settings.logPath': '/v1/logs などの完全なログ受信パスを含めてください。',
  'settings.useAuth': 'Authorization を使用',
  'settings.authTestHint':
    '下書きを保存せずに確認します。認証と属性マッピングの検証には実際のログインが必要です。',
  'settings.testHint': '下書きを保存せずにサーバーからテストします。',
  'settings.review_required':
    'デプロイによる管理が解除され、以前の設定は一時停止中です。内容を確認し、再度有効にして保存してください。',
  'settings.trace_export.setup_required':
    'エクスポートにはマネージドトレースが必要です。Docker では TOKENFLASH_MANAGED_TRACE_EXPORT=true を設定し、サーバーコンテナを再作成します。Helm では tracing.managedExport=true を設定し、サーバーリリースをアップグレードします。',
  'settings.log_export.setup_required':
    'マネージドログ収集を有効にしてログの読み取りを許可してください。Docker では TOKENFLASH_MANAGED_LOG_EXPORT=true を設定し、サーバーコンテナを再作成します。Helm では logging.managedExport=true を設定し、サーバーリリースをアップグレードします。',
  'settings.trace_export.forwarder_unavailable':
    'マネージドトレースは有効ですが、ローカルのトレース転送機能を利用できません。サーバーの起動ログとトレース転送設定を確認してください。',
  'settings.log_export.forwarder_unavailable':
    'マネージドログ収集は有効ですが、ローカルのログ転送機能を利用できません。サーバーの起動ログとログ転送設定を確認してください。',
  'settings.exportSaved':
    '設定を保存しました。数秒以内に新しい設定が読み込まれます。',
  'settings.test.oidc.success':
    'OIDC ディスカバリー情報を検証しました。認証情報、コールバック、ユーザーマッピングは実際にログインして確認してください。',
  'settings.test.oidc.failure':
    'OIDC の確認に失敗しました。Issuer URL、ディスカバリードキュメントの各エンドポイント、サーバーから ID プロバイダーへの HTTPS 接続を確認してください。',
  'settings.test.saml.success':
    'SAML の設定と証明書を検証しました。アサーションとユーザーマッピングは実際にログインして確認してください。',
  'settings.test.saml.failure':
    'SAML の検証に失敗しました。IdP と SP の設定、証明書の有効期限、SP 秘密鍵と証明書の組み合わせを確認してください。',
  'settings.test.cas.success':
    'CAS ログイン先に接続できました。チケットとユーザーマッピングは実際にログインして確認してください。',
  'settings.test.cas.failure':
    'CAS の確認に失敗しました。CAS サーバーの URL と、サーバーからログイン先への HTTPS 接続を確認してください。',
  'settings.test.trace_export.success':
    'Collector が サーバーからのテストスパンを受け付けました。下流のストレージは未確認です。',
  'settings.test.trace_export.failure':
    'テストスパンを送信できませんでした。OTLP/gRPC アドレス、TLS、認証情報、サーバーのネットワーク接続を確認してください。',
  'settings.test.log_export.success':
    'Collector が サーバーからのテストログを受け付けました。下流のストレージは未確認です。',
  'settings.test.log_export.failure':
    'テストログを送信できませんでした。OTLP/HTTP の完全な URL、認証情報、サーバーのネットワーク接続を確認してください。',
  'settings.test.log_query.success':
    'Loki クエリに成功しました。結果が空でも正常です。',
  'settings.test.log_query.failure':
    'Loki クエリに失敗しました。ベース URL、クエリ権限、サーバーのネットワーク接続を確認してください。',
  'settings.email': 'メールアドレス',
  'settings.invalidLdapUrl':
    '有効な ldap:// または ldaps:// URL を入力してください。',
  'settings.external_auth_groups': 'ユーザーグループの属性',
  'settings.external_auth_group_sync': 'ログイン時にユーザーグループを同期',
  'settings.ldap_url': 'LDAP サーバー URL',
  'settings.ldap_starttls': 'StartTLS を有効化',
  'settings.ldap_ca_cert': 'LDAP CA 証明書',
  'settings.ldap_bind_dn': 'バインド DN',
  'settings.ldap_bind_password': 'バインドパスワード',
  'settings.ldap_user_base_dn': 'ユーザー Base DN',
  'settings.ldap_user_filter': 'ユーザーフィルター',
  'settings.ldap_username_attribute': 'ユーザー名属性',
  'settings.ldap_full_name_attribute': '氏名属性',
  'settings.ldap_email_attribute': 'メールアドレス属性',
  'settings.ldap_group_base_dn': 'ユーザーグループのベース DN',
  'settings.ldap_group_filter': 'ユーザーグループのフィルター',
  'settings.ldap_group_name_attribute': 'ユーザーグループ名の属性',
  'settings.ldap_group_member_attribute': 'ユーザーグループのメンバー属性',
  'settings.ldap_group_sync_enabled': 'LDAP ユーザーグループの同期を有効化'
};
