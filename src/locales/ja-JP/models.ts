export default {
  'modelConfig.envConflict':
    '環境変数の値が一致しません。使用する値を確認してください。',

  'models.category.ocr': 'テキスト認識',
  'models.filter.workersLoadFailed': 'ノードを読み込めませんでした。',
  'models.table.loadFailed': 'デプロイ一覧を読み込めませんでした。',
  'models.table.resourcesLoadFailed':
    '一部のクラスターまたはノードの情報を読み込めませんでした。',
  'models.table.resourcesForbidden':
    '一部のクラスターまたはノードの情報を表示する権限がありません。',
  'models.table.delete.pending': '削除中',
  'models.form.pd.preview.startup': '起動構成',
  'models.form.pd.preview.recipeConnector': 'レシピのコネクター',
  'models.form.pd.preview.routerCommandSource': 'ルーターコマンドの設定元',
  'models.form.pd.preview.recipeMembership': 'レシピのメンバー管理方針',
  'models.form.pd.preview.source.role': 'ロールの上書き',
  'models.form.pd.preview.source.backend_version': 'バックエンドバージョン',
  'models.form.pd.preview.source.backend_default': 'バックエンドの既定値',
  'models.form.pd.preview.source.recipe': 'PD レシピ',
  'models.form.pd.preview.source.image_entrypoint':
    'イメージのエントリーポイント',
  'models.form.pd.preview.membership.dynamic': '動的に更新',
  'models.form.pd.preview.membership.restart': 'メンバー変更時に再起動',
  'models.form.pd.preview.membership.manual': '手動で更新',
  'models.form.pd.preview.savedRevisionChanged':
    '新しいデプロイリビジョンが保存されました。エディターを開き直し、内容を確認してから保存してください。',
  'models.form.pd.preview.conductorIncluded': '含む',
  'models.form.pd.preview.conductorAbsent': '含まない',
  'models.form.pd.preview.detailsTitle': 'PD プランの詳細',
  'models.form.pd.preview.runtime': '実行コンポーネント',
  'models.form.pd.preview.launchCommand': '起動コマンドのプレビュー',
  'models.form.pd.preview.launchCommandNote':
    'IP、ポート、モデルパス、およびスケジューリング時に決定される並列度は起動時に自動設定されるため、ここでは省略されます。',
  'models.form.pd.preview.checks': '互換性チェック',
  'models.form.pd.preview.checking': '互換性を確認中…',
  'models.form.pd.preview.kvEventsRecipeUnavailable':
    '選択したレシピでは、KV イベントルーティングを利用できません。',
  'models.form.pd.preview.kvEventsTopologyUnavailable':
    '選択した転送方式と分離ロールの組み合わせでは、KV イベントルーティングを利用できません。',
  'models.form.pd.preview.kvEventsPrefillRequired':
    'Prefill イメージには、KV イベントの公開と購読アドレスの提供が必要です。Prefill タブで両方に対応するイメージを選択してください。',
  'models.form.pd.preview.kvEventsHelp':
    '有効にする前に、Router の変更内容と補助サービスが追加されるかどうかを確認できます。',
  'models.form.pd.preview.kvEventsProposalRouterAndConductor':
    '既定の {fromRouter} はこの環境で KV イベントルーティングに対応していません。有効化を確定すると Router が自動的に {toRouter} に切り替わり、Prefill キャッシュの位置を記録する KV Conductor サービスが追加されます。',
  'models.form.pd.preview.kvEventsProposalRouterSwitch':
    '既定の {fromRouter} はこの環境で KV イベントルーティングに対応していません。有効化を確定すると Router が自動的に {toRouter} に切り替わります。',
  'models.form.pd.preview.kvEventsProposalConductorOnly':
    'KV イベントルーティングを有効にすると、Prefill キャッシュの位置を記録するための KV Conductor サービスが追加されます。',
  'models.form.pd.preview.kvEventsProposalRouterVersion':
    'KV イベントルーティングを有効にすると、Router は互換性のあるバージョンに自動更新されます。',
  'models.form.pd.bindingRequired':
    '保存するには互換性のある PD プランが必要です。',
  'models.form.pd.recipeDefault': 'レシピ',
  'models.form.pd.backendDefault': 'バックエンドの既定値',
  'models.form.pd.userValue': 'ユーザーによる上書き',
  'models.form.pd.preview.title': '構成評価',
  'models.form.pd.preview.satisfied': '互換性あり',
  'models.form.pd.preview.reviewWarning':
    'リスクがあります。設定を確認してください',
  'models.form.pd.preview.unresolvable': '構成を生成できません',
  'models.form.pd.preview.mismatch': '構成が競合',
  'models.form.pd.preview.needs_confirmation': '要確認',
  'models.form.pd.preview.versionUnconfirmed':
    'カスタムイメージが使用されており、互換性に問題がある可能性があります。構成を確認してください。',
  'models.form.pd.preview.versionUnverifiedRange':
    '選択したバージョンは検証済み範囲外のため、互換性に問題がある可能性があります。構成を確認してください。',
  'models.form.pd.preview.sglangEventsEngineUnverified':
    'SGLang の KV イベントルーティングは公式の SGLang Runner イメージでのみ検証されています。構成を確認してください。',
  'models.form.pd.preview.setting.backend': 'バックエンド',
  'models.form.pd.preview.setting.backend_version': 'バックエンドバージョン',
  'models.form.pd.preview.setting.image_name': 'イメージ',
  'models.form.pd.preview.setting.run_command': '起動コマンド',
  'models.form.pd.preview.setting.backend_parameters':
    'バックエンドパラメーター',
  'models.form.pd.preview.setting.env': '環境変数',
  'models.form.pd.preview.setting.features': '機能',
  'models.form.pd.preview.reason.versionMismatch':
    'バージョン {version} は要件（{constraint}）を満たしていません。正常に動作しない可能性があるため、構成を確認してください。',
  'models.form.pd.preview.reason.versionMismatchGeneric':
    '選択したバージョンはレシピの要件を満たしていないため、互換性に問題が生じる可能性があります。設定を確認してください。',
  'models.form.pd.preview.reason.versionUnverifiedRangeDetail':
    '選択されたバージョン {version} は検証済み範囲（{constraint}）外であり、互換性の問題が生じる可能性があります。構成を確認してください。',
  'models.form.pd.preview.reason.requiredImageManifestMismatch':
    'このレシピには検証済みのイメージマニフェスト（{manifest}）が必要です。',
  'models.form.pd.preview.reason.requiredImageManifestMismatchGeneric':
    'このレシピには検証済みのイメージマニフェストが必要です。',
  'models.form.pd.preview.reason.imageInputUnconfirmed':
    'E/P/D を使用する前に、モデルが画像入力に対応していることを確認してください。',
  'models.form.pd.preview.reason.featureUnavailable':
    'このレシピでは次の機能を利用できません: {features}。',
  'models.form.pd.preview.reason.featureUnavailableGeneric':
    '選択された機能はこのレシピでは利用できません。',
  'models.form.pd.preview.reason.backendMismatch':
    '選択した推論エンジンは現在の転送方式に対応していません。',
  'models.form.pd.preview.reason.imageUnresolved':
    'このロールで使用できるイメージを特定できませんでした。',
  'models.form.pd.preview.reason.imageIdentityUnconfirmed':
    'イメージ参照に確認済みのマニフェストダイジェストがありません。',
  'models.form.pd.preview.reason.sglangGatewayCliUnconfirmed':
    'SGLang Model Gateway の CLI オプションを自動確認できませんでした。',
  'models.form.pd.preview.reason.routerBundleUnconfirmed':
    'Router の起動コマンドと対応する引数を自動で確認できませんでした。',
  'models.form.pd.preview.reason.connectorDependencyMissing':
    'イメージに必要な {transport} パッケージが含まれていません。',
  'models.form.pd.preview.reason.connectorDependencyMissingGeneric':
    'イメージに必要なトランスポートパッケージが含まれていません。',
  'models.form.pd.preview.reason.connectorDependencyUnconfirmed':
    'イメージが {transport} パッケージを提供していることを確認してください。',
  'models.form.pd.preview.reason.connectorDependencyUnconfirmedGeneric':
    'イメージが必要なトランスポートパッケージを提供していることを確認してください。',
  'models.form.pd.preview.reason.routerKvEventsDiscoveryUnsupported':
    'Router バージョン {version} は KV イベントルーティング検出プロトコルに対応していません。',
  'models.form.pd.preview.reason.vllmKvEventsPrefillVersionRequired':
    'Router {router} で KV イベントルーティングを使用するには、vLLM 0.31.0 以降の Prefill イメージが必要です。',
  'models.form.pd.preview.reason.featureCapabilityUnavailable':
    '機能「{feature}」に必要なイメージ機能が不足しています: {capabilities}。',
  'models.form.pd.preview.reason.featureCapabilityUnavailableGeneric':
    '現在のイメージはこの機能の要件を満たしていません。',
  'models.form.pd.preview.reason.pdRequired':
    'PD 転送方式を選択してから設定を評価してください。',
  'models.form.pd.preview.reason.recipeUnavailable':
    '選択された分離ロールに一致する公開レシピがありません。',
  'models.form.pd.preview.reason.vendorMismatch':
    '利用可能なアクセラレーターベンダーが選択したトランスポートと一致しません。',
  'models.form.pd.preview.reason.multipleVendors':
    'このデプロイで使用するアクセラレーターベンダーを選択してください。',
  'models.form.pd.preview.reason.conductorWorkerUnconfirmed':
    '現在のスケジューリング範囲には、ルーティング可能な IPv4 アドレスを持ち、KV Conductor ランタイムに対応する準備完了状態のノードがありません。',
  'models.form.pd.preview.reason.workerUnconfirmed':
    '現在のスケジューリング範囲には、PD プランのランタイムに対応する準備完了状態のノードがありません。',
  'models.form.pd.preview.reason.motorEventsEngineRequirement':
    'Motor KV イベントルーティングには公式 vLLM-Ascend {requirement} Runner イメージが必要です。',
  'models.form.pd.preview.reason.motorEventsEnginePlatform':
    'Motor KV イベントルーティングには互換性のある vLLM-Ascend Runner イメージが必要です。構成を確認してください。',
  'models.form.pd.preview.reason.motorEventsEngineVersion':
    'Motor KV イベントルーティングには vLLM-Ascend {requirement} が必要です（現在: {version}）。構成を確認してください。',
  'models.form.pd.preview.reason.motorEventsEngineVersionUnconfirmed':
    'vLLM-Ascend のバージョンが Motor KV イベントルーティングの要件（{requirement}）を満たすか確認できません。設定を確認してください。',
  'models.form.pd.preview.reason.motorEventsEngineUnverified':
    'Motor KV イベントルーティングは公式 vLLM-Ascend Runner イメージでのみ検証済みです。構成を確認してください。',
  'models.form.pd.preview.reason.conductorFeatureCustomTransport':
    'カスタムトランスポートで KV Conductor を使用するには、Router に MindIE-Motor を指定する必要があります。',
  'models.form.pd.preview.reason.conductorFeatureRequired':
    'KV Conductor には MindIE-Motor と KV イベントルーティングの有効化が必要です。',
  'models.form.pd.preview.reason.motorEventsEngineSettingsUnsupported':
    'Motor KV イベントルーティングには、プレフィックスキャッシュを有効にし、デプロイの既定のトークナイザーを使用する必要があります。',
  'models.form.pd.preview.reason.routerBundlePlatformMismatch':
    'エンジンに組み込まれた Router イメージに対応するノードが見つかりません。',
  'models.form.pd.preview.reason.routerImagePlatformMismatch':
    '選択した Router イメージは対象ノードのアーキテクチャと互換性がありません。',
  'models.form.pd.preview.reason.multipleArtifacts':
    'このロールに複数の Runner イメージが一致しました。ノードのスケジューリング範囲を絞り込んでください。',
  'models.form.pd.preview.reason.bundledRouterVersionNotFound':
    '同梱 Router バージョン {version} は利用できません。',
  'models.form.pd.preview.reason.versionNotFound':
    'このロールではバージョン {version} を利用できません。',
  'models.form.pd.preview.reason.versionNotFoundGeneric':
    '選択されたバージョンはこのロールでは利用できません。',
  'models.form.pd.preview.reason.portConflict':
    '名前付きポート {port} が他の宣言と競合しています。',
  'models.form.pd.preview.reason.portConflictGeneric':
    '名前付きポートが他の宣言と競合しています。',
  'models.form.pd.preview.reason.unsupportedPortScope':
    '名前付きポート {port} にはインスタンススコープが必要です。',
  'models.form.pd.preview.reason.unsupportedPortScopeGeneric':
    '名前付きポートにはインスタンススコープが必要です。',
  'models.form.pd.preview.reason.invalidConnectorOverrideKey':
    'このトランスポートとロールでは {key}={value} を維持してください。',
  'models.form.pd.preview.reason.invalidConnectorOverride':
    'このロールには --kv-transfer-config JSON オブジェクトを 1 つだけ指定してください。',
  'models.form.pd.preview.reason.imageAndVersion':
    'カスタムイメージとバックエンドバージョンの固定は同時に設定できません。',
  'models.form.pd.preview.reason.vllmEventsManagedCommandRequired':
    'vLLM KV イベントルーティングには、キャッシュメタデータを公開する管理対象 Prefill コマンドが必要です。',
  'models.form.pd.preview.reason.vllmEventsEnvUnsupported':
    'vLLM KV イベントルーティングには完全な SHA-256 イベントハッシュと既定のハッシュシードが必要です。',
  'models.form.pd.preview.reason.vllmEventsConfigUnsupported':
    'レシピで定義された KV パブリッシャー、ライブエンドポイント、リプレイエンドポイント、トピックを維持してください。',
  'models.form.pd.preview.reason.vllmEventsParamsUnsupported':
    'vLLM KV イベントルーティングには Prefill のスケールアウト、メトリクス、sha256_cbor キャッシュが必要です。',
  'models.form.pd.preview.reason.sglangEventsTokenizerMismatch':
    'SGLang KV イベントルーティングにはデプロイのトークナイザーと Radix キャッシュが必要です。',
  'models.form.pd.preview.reason.routerEntrypointUnverified':
    'イメージに検証済みの Router エントリーポイントおよび CLI 機能の記録がありません。',
  'models.form.pd.preview.reason.routerCommandConflict':
    'Router の基本コマンドが {flag} と競合しています。',
  'models.form.pd.preview.reason.routerCommandConflictGeneric':
    'Router の基本コマンドが必須フラグと競合しています。',
  'models.form.pd.preview.reason.unknownPort':
    'Router コマンドが未宣言のポート {port} を参照しています。',
  'models.form.pd.preview.reason.unknownPortGeneric':
    'Router コマンドが未宣言のポートを参照しています。',
  'models.form.pd.preview.reason.routerIncompatible':
    '選択された Router は {router} との互換性を宣言していません。',
  'models.form.pd.preview.reason.routerIncompatibleGeneric':
    '選択された Router はこのトランスポートと互換性がありません。',
  'models.form.pd.preview.reason.motorRouterCommandExecutable':
    'Motor Router の実行コマンドは実行ファイルで始める必要があります。',
  'models.form.pd.preview.reason.motorCommandManaged':
    'Motor Coordinator はプラットフォームが管理する設定と起動コマンドを使用します。',
  'models.form.pd.preview.reason.managedRouterCommandOverride':
    'Router の起動コマンド全体を手動で指定できるのは、カスタム転送方式を使用するときのみです。',
  'models.form.pd.preview.reason.routerImageRequired':
    'カスタムトランスポートで MindIE-Motor Router を使用するにはイメージ名が必要です。',
  'models.form.pd.preview.reason.motorArtifactUnverified':
    'Motor には検証済みの Coordinator イメージが必要です。構成を確認してください。',
  'models.form.pd.preview.reason.routerCommandRequired':
    'カスタム転送方式では Router の起動コマンドを入力してください。',
  'models.form.pd.preview.reason.sglangRouterBundleUnverified':
    'ネイティブ SGLang Router には検証済みの実行ファイルが必要です。',
  'models.form.pd.preview.reason.routerKvEventsUnverified':
    'KV イベントルーティングには検証済みのネイティブ vLLM Router 実行ファイルが必要です。',
  'models.form.pd.preview.reason.epdNativeRouterRequired':
    'E/P/D には --epd-config に対応する検証済みネイティブ vLLM Router が必要です。',
  'models.form.pd.preview.reason.sglangGatewayMissing':
    'SGLang Model Gateway を含むリリース済みイメージを使用してください。',
  'models.form.pd.preview.reason.conductorImageInvalid':
    'カスタムバックエンドの KV Conductor にはイメージ名が必要です。',
  'models.form.pd.preview.reason.conductorBindingManagedFlag':
    'KV Conductor の {flag} には {expected} を指定する必要があります。',
  'models.form.pd.preview.reason.conductorBindingManagedPort':
    'KV Conductor のポートは TokenFlash が自動割り当てします。',
  'models.form.pd.preview.reason.conductorArgumentUnsupported':
    '組み込み KV Conductor は {flag} に対応していません。',
  'models.form.pd.preview.reason.conductorArgumentUnsupportedGeneric':
    '組み込み KV Conductor はこのパラメーターに対応していません。',
  'models.form.pd.preview.reason.conductorArgumentOptionPrefix':
    'KV Conductor パラメーターはオプションフラグで始める必要があります。',
  'models.form.pd.preview.reason.conductorArgumentLiteral':
    'KV Conductor 引数にはリテラル値を使用する必要があります。',
  'models.form.pd.preview.reason.conductorArgumentPlaceholders':
    "KV Conductor コマンドのプレースホルダーは '{{worker_ip}}' と '{{port}}' のみ対応しています。",
  'models.form.pd.preview.reason.conductorArgumentPositiveInt':
    'KV Conductor の {flag} には正の整数を 1 つ指定してください。',
  'models.form.pd.preview.reason.routerCatalogImageUnavailable':
    '{router} と互換性のある公開イメージがありません。',
  'models.form.pd.preview.reason.routerCatalogImageUnavailableGeneric':
    '互換性のある公開 Router イメージがありません。',
  'models.form.pd.preview.reason.routerCatalogStandaloneImageUnavailable':
    '{router} の公開されたスタンドアロンイメージがありません。',
  'models.form.pd.preview.reason.routerCatalogStandaloneImageUnavailableGeneric':
    '公開されたスタンドアロン Router イメージがありません。',
  'models.form.pd.preview.reason.routerCatalogImageMultiple':
    '{router} と互換性のある公開イメージが複数あります。ノードのスケジューリング範囲を絞り込むか、バージョンを指定してください。',
  'models.form.pd.preview.reason.routerCatalogImageMultipleGeneric':
    '互換性のある Router の公開イメージが複数あります。ノードのスケジューリング範囲を絞り込むか、バージョンを指定してください。',
  'models.form.pd.preview.reason.routerCommandParseError':
    'Router の起動コマンドの形式が無効です：{detail}',
  'models.form.pd.preview.reason.conductorCatalogImageUnavailable':
    'KV Conductor と互換性のある公開イメージがありません。',
  'models.form.pd.preview.reason.conductorCatalogImageNotPublished':
    'KV Conductor の公開イメージがありません。',
  'models.form.pd.preview.reason.conductorCatalogImageMultiple':
    'KV Conductor と互換性のある公開イメージが複数あります。ノードのスケジューリング範囲を絞り込むか、バージョンを指定してください。',
  'models.form.pd.preview.reason.conductorVersionUnsupported':
    'KV Conductor は MindIE-Motor からバージョンを継承するため、バックエンドバージョンを個別に指定できません。',
  'models.form.pd.preview.reason.conductorBackendUnsupported':
    'KV Conductor は MindIE-Motor からバックエンドを継承するため、個別のバックエンドを指定できません。',
  'models.form.pd.preview.reason.conductorImageBlank':
    'KV Conductor のイメージ名は空にできません。',
  'models.form.pd.preview.reason.conductorImageRouterRequired':
    'KV Conductor の起動には有効な MindIE-Motor Router イメージが必要です。',
  'models.form.pd.preview.reason.conductorImageUnavailable':
    'KV Conductor には解決済みの MindIE-Motor イメージまたは明示的なイメージ名が必要です。',
  'models.form.pd.preview.reason.conductorCommandExecutableRequired':
    'KV Conductor の起動コマンドは実行ファイルで始める必要があります。',
  'models.form.pd.preview.reason.conductorCommandParseError':
    'KV Conductor の起動コマンドの形式が無効です：{detail}',
  'models.form.pd.preview.reason.conductorEnvInvalid':
    "KV Conductor の環境変数はリテラル値または '{{worker_ip}}'/'{{port}}' のみ対応し、CPU 分離設定を上書きできません。",
  'models.form.pd.preview.reason.invalidGpuSelector':
    'GPU セレクターが無効です：{detail}',
  'models.form.pd.preview.reason.invalidGpuSelectorGeneric':
    'GPU セレクターが無効です。',
  'models.form.pd.preview.reason.epdRequiresTopology':
    'Encoder ロールには E/P/D 分離ロールが必要です。',
  'models.form.pd.preview.reason.epdRequiresEncoder':
    'E/P/D には Encoder ロールが 1 つ必要です。',
  'models.form.pd.preview.reason.epdRequiresRouter':
    'E/P/D には Router ロールを 1 つ設定する必要があります。',
  'models.form.pd.preview.reason.epdNoRecipe':
    '転送方式「{mode}」には公開された E/P/D レシピがありません。',
  'models.form.pd.preview.reason.encoderUnsupportedFeatures':
    'Encoder は拡張 KV キャッシュおよび投機的デコードに対応していません。',
  'models.form.pd.preview.reason.disaggregationLoraUnsupported':
    'PD 分離デプロイでは LoRA アダプターを利用できません。',
  'models.form.pd.preview.reason.disaggregationScheduledScalingUnsupported':
    'PD 分離デプロイではスケジュールに基づくスケーリングに対応していません。',
  'models.form.pd.preview.reason.sglangRouterFamilyPinUnsupported':
    'バージョンを固定するには具体的な SGLang Router コンポーネントを選択してください。',
  'models.form.pd.preview.reason.routerSingleReplica':
    'Router ロールのレプリカ数は 1 である必要があります。',
  'models.form.pd.preview.reason.conductorSingleReplica':
    'KV Conductor ロールのレプリカ数は 1 である必要があります。',
  'models.form.pd.preview.reason.conductorCpuOnly':
    'KV Conductor は CPU 専用のため、GPU やモデルエンジン設定は使用できません。',
  'models.form.pd.preview.reason.customCacheUnsupported':
    'カスタム PD モードは TokenFlash 管理の拡張 KV キャッシュと併用できません。',
  'models.form.pd.preview.reason.igwGlobalPolicy':
    '--enable-igw を使用した vLLM Router はグローバルルーティングポリシーを使用します。{flags} を --policy に置き換えてください。',
  'models.form.pd.preview.reason.backendCannotDisaggregate':
    'バックエンド {backends} は PD 分離に対応していません。',
  'models.form.pd.preview.reason.roleBackendModeMismatch':
    'ロール「{role}」のバックエンド「{backend}」は転送方式「{mode}」と互換性がありません。',
  'models.form.roles.encoder': 'Encoder',
  'models.form.pd.backendCommand': 'バックエンドコマンド',
  'models.form.pd.platformBinding': 'プラットフォームバインド',
  'models.form.pd.restoreDefault': '既定値 {key} を復元',
  'models.form.pd.runnerImage': 'Runner に同梱',
  'models.form.pd.imageSource.runner': 'Runner',
  'models.form.pd.imageSource.roleCatalog': 'ロール別イメージカタログ',
  'models.form.pd.imageSource.standalone': 'スタンドアロン',
  'models.form.pd.imageSource.backendVersion': 'バックエンドバージョン',
  'models.form.pd.imageSource.backendDefault': 'バックエンドの既定値',
  'models.form.pd.imageSource.custom': 'カスタム',
  'models.form.pd.imageSource.motorCatalog': 'MindIE-Motor',
  'models.form.pd.preview.topology': '分離ロール',
  'models.form.pd.preview.kvEvents': 'KV イベントルーティング',
  'models.form.pd.preview.epdUnavailable':
    'この転送方式には公開された E/P/D レシピがありません。',
  'models.form.pd.preview.epdImageUnsupported':
    '自動検出では、このモデルは E/P/D に必要な画像入力に対応していない可能性があります。',
  'models.form.pd.preview.epdRequirements':
    '画像入力対応モデルを選択してください。',
  'models.form.pd.preview.legacy':
    'このサーバーは転送方式の候補のみを提供します。',
  'models.form.pd.preview.failed':
    '互換性の確認に失敗しました。再試行してください。',
  'models.form.pd.preview.standaloneImage': 'スタンドアロンイメージ',
  'models.form.roles.kvConductor': 'KV Conductor',
  'models.form.roles.conductor.scheduletype':
    'この CPU ロールに対応するノードを選択してください。自動スケジューリングではノードラベルを使用できます。',
  'models.form.roles.conductor.description':
    'TokenFlash はこのサービスを CPU で実行し、MindIE-Motor 用に Prefill の KV キャッシュの場所を記録します。',
  'models.form.roles.conductor.imageSource': 'イメージソース',
  'models.form.roles.conductor.imageAuto':
    'MindIE-Motor イメージを使用（自動）',
  'models.form.roles.conductor.imageAutoHint':
    'MindIE-Motor のイメージを自動的に再利用します。',
  'models.form.roles.conductor.customImage': 'カスタムイメージ',
  'models.form.roles.conductor.runCommand.placeholder':
    "空欄の場合は既定の起動コマンドを使用します。'{{'worker_ip'}}' と '{{'port'}}' は任意です。省略すると自動で追加され、指定するとその位置に値が挿入されます。",
  'models.form.roles.conductor.runCommand.tips':
    "任意。空欄の場合は KV Conductor のデフォルト起動コマンドを使用します。'{{'worker_ip'}}' と '{{'port'}}' テンプレートは省略すると TokenFlash が自動的に付与します。",
  'models.form.roles.router.type': 'Router タイプ',
  'models.form.roles.router.imageSource': 'イメージソース',
  'models.form.roles.router.imageAuto': '自動',
  'models.form.roles.router.customImage': 'カスタムイメージ',
  'models.form.roles.router.imageAutoHint':
    '選択した PD 方式に基づいて使用するイメージを自動的に決定します。',
  'models.form.roles.router.command.customImage.placeholder':
    '空欄の場合は Router のデフォルトエントリーポイントを使用し、入力するとコマンドを上書きします',
  'models.form.roles.router.command.customImage.tips':
    '任意。空欄の場合はこの Router タイプのデフォルトエントリーポイントを使用し、入力するとコマンドを上書きします。',
  'models.form.roles.router.command.motor.placeholder':
    '空欄の場合は python3 -m motor.coordinator.main を実行します',
  'models.form.roles.router.command.motor.tips':
    '任意。空欄の場合は MindIE-Motor Coordinator のデフォルトエントリーポイントを使用します。coordinator.json は引き続き TokenFlash が管理します。',
  'models.instance.workloads.state.pending': '待機中',
  'models.instance.workloads.state.running': '実行中',
  'models.instance.workloads.state.stopped': '停止済み',
  'models.instance.workloads.state.failed': '失敗',
  'models.instance.workloads.state.unknown': '不明',
  'models.instance.workloads.localDPSize': 'ローカル DP 数：{count}',
  'models.instance.workloads.logicalDPSize': '論理 DP 数：{count}',
  'models.instance.workloads.apiReady': 'API 準備完了',
  'models.instance.workloads.apiNotReady': 'API 準備未完了',
  'models.instance.workloads.apiUnknown': 'API の準備状態は不明',
  'models.instance.workloads': 'ワークロード / ランク',
  'models.instance.workloads.pending': 'ワークロードの登録待ち',
  'models.instance.monitor.rank': 'DP {rank} の監視',
  'models.instance.monitor.engine': '共有エンジンの監視',
  'models.instance.monitor.smg': 'SMG の監視（試行 {attempt}）',
  'models.instance.monitor.logicalDP': '論理 DP の監視',
  'models.instance.monitor.logicalRank': '論理 DP {rank} · 共有エンジン',
  'models.instance.monitor.logicalHint':
    '論理 DP で共有エンジンのデータを絞り込みます。ネイティブの dp_rank がないメトリクスでは「No data」と表示される場合があります。',
  'models.instance.monitor.target': 'ノード {worker} の R{run} を監視',
  'models.form.external.conflict':
    'データ並列の負荷分散モードは 1 つだけ有効にできます。',

  'models.scaling.paused': '一時停止中',
  'models.scaling.waiting': 'スケジュールによるスケーリング待ち',
  'models.scaling.resume': 'スケジュールを再開',
  'models.scaling.pause.tip':
    'スケジュールを保持したままデプロイを一時停止します。再開すると、その時点の時刻に合わせてスケジュールが適用されます。',
  'models.scaling.resume.tip':
    '再開時の時刻に従ってスケジュールが適用されます。指定時間帯の外では、目標レプリカ数が 0 のままになる場合があります。',

  'models.scaling.manual.confirm':
    '対象のデプロイでスケジュールに基づくスケーリングを無効にします。基準レプリカ数とルールは保持されます。続行しますか？',
  'models.button.deploy': 'モデルをデプロイ',
  'models.button.exportYaml': 'YAML をエクスポート',
  'models.button.importYaml': 'YAML をインポート',
  'models.form.yamlFile': 'YAML ファイル',
  'models.import.checking': '検証中…',
  'models.import.hint.nothing': 'インポートできるデプロイがありません',
  'models.import.pickFile': 'YAML ファイルを選択',
  'models.import.empty.title': 'YAML ファイルをインポート',
  'models.import.empty.description':
    'デプロイを定義したファイルを選択してください。インポート前に現在の設定と比較し、すべての差分を表示します。確認後にのみ書き込まれます。',
  'models.import.cluster.target': '対象クラスター',
  'models.import.cluster.follow': 'ファイルに従う',
  'models.import.loaded':
    '{count} 件のデプロイ · {cluster} クラスターの現状と一致',
  'models.import.loaded.hint':
    'このドキュメントは {cluster} クラスターの現状と一致しているため、書き込む内容はありません。',
  'models.import.counts':
    '{count} 件のデプロイ · {cluster} へインポート · {changes} 件の変更',
  'models.import.parsed': '{count} 件のデプロイ',
  'models.import.fieldsDoc': 'フィールド説明',
  'models.import.nav.invalid': 'インポート不可',
  'models.import.scope.whole': 'ドキュメント全体',
  'models.import.scope.wholeShort': '全体',
  'models.import.pane.current': 'クラスターの現状 · 読み取り専用',
  'models.import.pane.draft': 'インポート内容 · 編集可能',
  'models.import.pane.absent': '同名のデプロイはありません',
  'models.import.pane.none': 'クラスターに一致するデプロイはありません',
  'models.import.pane.allNew':
    'すべて新規デプロイです。既存のデプロイは置き換わりません。',
  'models.import.pane.waiting': '比較する内容はまだありません',
  'models.import.entry': '{index} 番目のデプロイ',
  'models.import.errors.title': '{count} 件のデプロイに設定エラーがあります',
  'models.import.errors.position': '{current}/{total}',
  'models.import.errors.previous': '前へ',
  'models.import.errors.next': '次へ',
  'models.import.summary':
    '新規作成 {create} 件、更新 {update} 件、変更なし {unchanged} 件。',
  'models.import.summary.replaces':
    '更新はファイルの内容で全体が置き換えられます。',
  'models.import.action.create': '新規作成',
  'models.import.action.update': '更新',
  'models.import.action.unchanged': '変更なし',
  'models.import.yaml.revalidate': '再検証',
  'models.import.changes': '{count} 件の変更',
  'models.import.blocked':
    '{count} 件のデプロイをインポートできません。修正してから送信してください。',
  'models.import.pd.unresolved':
    'インポート前に PD デプロイプランの事前チェックを完了してください。',
  'models.import.pd.title': 'PD デプロイプランを確認',
  'models.import.pd.confirm':
    'インポートすると以下の確認済みプランが保存されます。',
  'models.import.overwrite.title': 'インポートの確認',
  'models.import.overwrite.confirm':
    '次の既存デプロイ {count} 件の設定全体がファイルの内容で置き換わります。ファイルに記載のない設定は既定値に戻ります。',
  'models.import.overwrite.rest':
    'さらに {create} 件を新規作成し、{unchanged} 件は変更されません。',
  'models.import.invalid':
    'このファイルはインポートできません。以下の問題を修正すると、再度検証されます。',
  'models.title': 'モデル',
  'models.title.edit': 'モデルを編集',
  'models.title.duplicate': 'モデルを複製',
  'models.table.models': 'モデル',
  'models.table.name': 'モデル名',
  'models.form.source': 'ソース',
  'models.form.repoid': 'リポジトリ ID',
  'models.form.repoid.desc': '.gguf 形式のみ対応しています',
  'models.form.filename': 'ファイル名',
  'models.form.replicas': 'レプリカ数',
  'models.form.selector': 'セレクター',
  'models.form.env': '環境変数',
  'models.form.configurations': '設定',
  'models.form.tabs.basic': '基本情報',
  'models.form.tabs.pd': 'PD 分離設定',
  'models.form.tabs.performance': 'パフォーマンス',
  'models.form.tabs.scheduling': 'スケジューリング',
  'models.form.tabs.advanced': '詳細設定',
  'models.form.s3address': 'S3 アドレス',
  'models.form.partialoffload.tips':
    'CPU オフロードを有効にすると、GPU リソースが不足している場合に TokenFlash が CPU メモリを割り当てます。CPU と GPU の併用または CPU のみの推論を利用するには、推論バックエンドを正しく設定する必要があります。',
  'models.form.distribution.tips':
    '1 台のノードでリソースが不足する場合に、計算の一部を 1 台以上のリモートノードにオフロードできるようにします。',

  'models.instances': 'インスタンス',
  'models.table.replicas.edit': 'レプリカ数を変更',
  'model.form.ollama.model': 'Ollama モデル',
  'model.form.ollamaholder': 'モデル名を選択または入力してください',
  'model.deploy.sort': '並べ替え',
  'model.deploy.search.placeholder': '<kbd>/</kbd> キーを押してモデルを検索',
  'model.form.ollamatips':
    '以下は TokenFlash にあらかじめ設定された Ollama モデルです。希望するモデルを選択するか、右側のフォームの「{name}」欄にデプロイするモデルを直接入力してください。',
  'models.sort.name': '名前',
  'models.sort.size': 'サイズ',
  'models.sort.likes': 'いいね',
  'models.sort.trending': 'トレンド',
  'models.sort.downloads': 'ダウンロード数',
  'models.sort.updated': '更新日',
  'models.search.result': '{count} 件の結果',
  'models.data.card': 'モデルの概要',
  'models.available.files': '利用可能なファイル',
  'models.viewin.hf': 'Hugging Face で表示',
  'models.viewin.modelscope': 'ModelScope で表示',
  'models.architecture': 'アーキテクチャ',
  'models.search.noresult': '関連するモデルが見つかりません',
  'models.search.nofiles': '利用可能なファイルがありません',
  'models.search.networkerror': 'ネットワーク接続エラー',
  'models.search.hfvisit': '次のサイトにアクセスできることを確認してください。',
  'models.search.unsupport':
    'このモデルはサポートされておらず、デプロイ後に使用できない可能性があります。',
  'models.form.scheduletype': 'スケジューリング方式',
  'models.form.categories': 'モデルカテゴリ',
  'models.form.scheduletype.auto': '自動',
  'models.form.scheduletype.manual': '手動',
  'models.form.scheduletype.gpu': 'GPU を指定',
  'models.form.scheduletype.gpuType': 'GPU タイプを指定',
  'models.form.scheduletype.auto.tips':
    '現在のリソース状況に基づいて、モデルインスタンスを適切な GPU に自動でデプロイします。',
  'models.form.scheduletype.manual.tips':
    'モデルインスタンスをデプロイする GPU を指定できます。',
  'models.form.gpuallocation': 'GPU 割り当て',
  'models.form.gpumode.full': 'GPU 全体',
  'models.form.gpumode.slicing': '分割',
  'models.form.gpuType.noSlicedCapacity':
    'この GPU タイプに分割可能な容量がありません。別の GPU タイプを選択してください。',
  'models.form.gpuType.noPartitionProfile':
    'この GPU タイプに利用可能な分割プロファイルがありません。別の GPU タイプを選択してください。',
  'models.form.manual.schedule': '手動スケジューリング',
  'models.table.gpuindex': 'GPU インデックス',
  'models.table.vgpu': 'vGPU',
  'models.table.vgpu.slice': 'GPU メモリ {memory}% / 演算能力 {cores}%',
  'models.table.backend': 'バックエンド',
  'models.table.acrossworker': '複数ノードでの分散推論',
  'models.table.cpuoffload': 'CPU オフロード',
  'models.table.layers': 'レイヤー',
  'models.form.backendSwitch.title': '推論バックエンドを変更しますか？',
  'models.form.backendSwitch.description':
    '推論バックエンドを変更すると、バックエンドパラメーターやカスタムイメージ、起動コマンドがリセットされます。環境変数はクリアされるか、新しいバックエンドの既定値に置き換えられます。',
  'models.form.backend': 'バックエンド',
  'models.form.backend_parameters': 'バックエンドパラメーター',
  'models.form.backend_parameters.sglang.parserReplacement':
    'SGLang 1.0 でこのツール呼び出しパーサー名は削除されました。{replacement} を使用してください。',
  'models.form.backend_parameters.priorityScheduling.tips':
    'エンジンの優先度スケジューリングを有効にします。「リクエスト優先度を有効にする」がオンの場合、TokenFlash は自動的に優先度スケジューリングを有効にしてエンジンを起動します。ここでポリシーを指定した場合は、その設定が優先されます。',
  'models.instance.params.configured': 'ユーザー設定',
  'models.instance.params.autoInjected': '自動で追加されるパラメーター',
  'models.search.gguf.tips':
    'GGUF モデルには llama-box を使用します（Linux、macOS、Windows に対応）。',
  'models.search.vllm.tips':
    'GGUF 以外の音声モデルには vox-box を、それ以外の非 GGUF モデルには vLLM を使用します（x86 Linux のみ対応）。',
  'models.search.voxbox.tips':
    '音声モデルをデプロイする場合は GGUF のチェックを外してください。',
  'models.form.ollamalink':
    '<a href="https://www.ollama.com/library" target="_blank">Ollama ライブラリ</a>で探す',
  'models.form.backend_parameters.llamabox.placeholder':
    '例: --ctx-size=8192（=または空白で名前と値を分ける）',
  'models.form.backend_parameters.vllm.placeholder':
    '例: --max-model-len=8192（=または空白で名前と値を分ける）',
  'models.form.backend_parameters.router.placeholder':
    '例: --prefill-policy=cache_aware（=または空白で名前と値を分ける）',
  'models.form.backend_parameters.sglang.placeholder':
    '例: --context-length=8192（=または空白で名前と値を分ける）',
  'models.form.backend_parameters.vllm.tips':
    '{backend} のパラメーターの詳細は、<a href={link} target="_blank">こちら</a>をご覧ください。',
  'models.logs.pagination.prev': '前の {lines} 行',
  'models.logs.pagination.next': '次の {lines} 行',
  'models.logs.pagination.last': '最終ページ',
  'models.logs.pagination.first': '最初のページ',
  'models.logs.pagination.jump': '指定ページへ移動',
  'models.form.localPath': 'ローカルパス',
  'models.form.filePath': 'モデルパス',
  'models.form.backendVersion': 'バックエンドバージョン',
  'models.form.backendVersion.tips':
    '{backend} のバージョンを {version} に固定します。オンライン環境では仮想環境が自動で作成され、該当バージョンの {backend} がインストールされます。TokenFlash のアップグレード後も指定したバージョンは維持されます。{link}',
  'models.form.customImage': 'カスタムイメージ',
  'models.form.customImage.entry': 'カスタムイメージを使用…',
  'models.form.customImage.backToVersion': 'バージョンの選択に戻る',
  'models.form.customImage.tips':
    'カタログのバージョンの代わりに、独自の {backend} イメージを使用します。このイメージでは、TokenFlash はランナーカタログの互換性チェックを行いません。使用するデバイスと分散構成に対応していることを確認してください。',
  'models.form.customRunCommand.tips':
    '組み込みバックエンドでは実行ファイル名を含めず、起動引数のみ入力してください。TokenFlash がホストとポートを追加し、必要に応じて分散推論用の引数も追加します。',
  'models.form.gpuselector': 'GPU セレクター',
  'models.form.backend.llamabox':
    'GGUF 形式のモデル用です。Linux、macOS、Windows に対応しています。',
  'models.form.backend.vllm':
    'NVIDIA、AMD、Ascend、Hygon、Moore Threads、Iluvatar、MetaX、T-Head PPU デバイスに標準対応しています。',
  'models.form.backend.voxbox': 'NVIDIA GPU と CPU のみ対応しています。',
  'models.form.backend.mindie': 'Ascend NPU のみ対応しています。',
  'models.form.backend.sglang':
    'NVIDIA、AMD、Ascend、Moore Threads、MetaX、T-Head PPU デバイスに標準対応しています。',
  'models.form.search.gguftips':
    'macOS または Windows をワーカーノードとして使用する場合は GGUF をオンにしてください。音声モデルを検索する場合はオフにしてください。',
  'models.form.button.addlabel': 'ラベルを追加',
  'models.filter.category': 'カテゴリで絞り込む',
  'models.list.more.logs': 'さらに表示',
  'models.catalog.release.date': 'リリース日',
  'models.localpath.gguf.tips.title': 'GGUF 形式のモデル',
  'models.localpat.safe.tips.title': 'safetensors 形式のモデル',
  'models.localpath.shared.tips.title': '分割された GGUF 形式のモデル',
  'models.localpath.gguf.tips':
    'モデルファイルを指定してください。例: /data/models/model.gguf。',
  'models.localpath.safe.tips':
    '.safetensors ファイルと config.json ファイルを含むモデルディレクトリを指定してください。例：/data/models/model。',
  'models.localpath.chunks.tips': `モデルの最初のシャードファイルを指定してください。例: /data/models/model-00001-of-00004.gguf。`,
  'models.form.replicas.tips':
    '複数のレプリカを使用すると、{ api } への推論リクエストを負荷分散できます。',
  'models.table.list.empty': 'デプロイ済みのモデルはまだありません',
  'models.table.list.getStart':
    '<span style="margin-right: 5px;font-size: 13px;">ワンクリックで</span><span style="font-size: 14px;font-weight: 700">DeepSeek-R1-Distill-Qwen-1.5B</span><span style="margin-left: 5px;font-size: 13px;">をデプロイして今すぐ使う</span>',
  'models.table.llamaAcrossworker': 'llama-box の複数ノード分散推論',
  'models.table.vllmAcrossworker': 'vLLM の複数ノード分散推論',
  'models.form.releases': 'リリース',
  'models.form.moreparameters': 'パラメーターの説明',
  'models.table.vram.allocated': '割り当て済み GPU メモリ',
  'models.table.vram.workers': 'ノード {n} 台',
  'models.instance.workergpu': 'ノード {n} 台 / GPU {m} 基',
  'models.instance.mainworker': 'メインノード（Main）',
  'models.instance.worker': '実行ノード',
  'models.instance.workerip': 'ノードの IP:ポート',
  'models.form.backend.warning':
    '選択したバックエンドは GGUF モデルに対応していません。推論バックエンド画面で GGUF に対応したバックエンドを追加してください。',
  'models.form.backend.warning.gguf':
    '選択したカスタムバックエンドが GGUF モデルに対応していることを確認してください。',
  'models.form.ollama.warning':
    'Ollama モデルのデプロイには llama-box バックエンドを使用します。',
  'models.form.backend.warning.llamabox':
    'llama-box バックエンドを使用するには、モデルファイルのフルパスを指定してください（例：<span style="font-weight: 700">/data/models/model.gguf</span>）。分割モデルでは最初のシャードのパスを指定してください（例：<span style="font-weight: 700">/data/models/model-00001-of-00004.gguf</span>）。',
  'models.form.keyvalue.paste':
    'キーと値を = で区切り、1 行に 1 組ずつ入力した複数行のテキストを貼り付けてください。',
  'models.form.files': 'ファイル',
  'models.table.status': 'ステータス',
  'models.form.validationPolicyUnavailable':
    'エンジンの互換性チェックポリシーを読み込めませんでした。',
  'models.form.skipEngineValidation': 'エンジンの互換性チェックをスキップ',
  'models.form.skipEngineValidation.tips':
    'エンジンの互換性の問題を警告として表示します。リソースとプラットフォームの制限は引き続き適用され、エンジンが起動しない場合があります。',
  'models.form.roles.inheritModel': 'モデル設定を継承',
  'models.engineValidation.warning': 'エンジンの互換性に関する警告',
  'models.form.deployAnyway': 'このままデプロイ',
  'models.form.evaluationBlocked':
    'この構成ではデプロイできません。モデルのパラメーターと利用可能なリソースを確認してください。',
  'models.form.submit.anyway': 'このまま送信',
  'models.form.evaluating': 'モデルの互換性を評価中',
  'models.form.incompatible': '互換性の問題が検出されました',
  'models.form.nativeAnthropicApi': 'ネイティブ Anthropic API',
  'models.form.nativeAnthropicApi.tips':
    '推論サービス自体が Anthropic Messages API を実装している場合（最近のバージョンの vLLM など）は有効にしてください。/v1/messages へのリクエストがそのまま転送されます。無効の場合も /v1/messages は利用できますが、転送前に /v1/chat/completions に変換されます。',
  'models.form.restart.onerror': 'エラー時に自動再起動',
  'models.form.restart.onerror.tips':
    'エラーが発生した場合、自動的に再起動を試みます。',
  'models.form.requestPriorityMode': 'リクエスト優先度を有効にする',
  'models.form.requestPriorityMode.tips':
    'デプロイの各 vLLM / SGLang エンジンで優先度スケジューリングを有効にし、ゲートウェイが呼び出し元の優先度クラスに従ってリクエストをスケジュールします。実行中のデプロイで変更するとインスタンスが再起動します。vLLM 0.9.2+ または SGLang 0.5.3+ が必要です。それより前のバージョンのエンジンでは優先度スケジューリングが有効にならず、リクエストに優先度は適用されません。',
  'models.form.check.params': '設定を検証中…',
  'models.form.check.pdResourceEstimate': 'リソース見積もり',
  'models.form.check.passed': '互換性チェックに合格しました',
  'models.form.check.claims':
    'このモデルには約 {vram} の GPU メモリと約 {ram} のメモリが必要です。',
  'models.form.check.claims2':
    'このモデルには約 {vram} の GPU メモリが必要です。',
  'models.form.check.claims3': 'このモデルには約 {ram} のメモリが必要です。',
  'models.form.check.claims.group':
    'このデプロイグループには約 {vram} の GPU メモリと約 {ram} のメモリが必要です。',
  'models.form.check.claims.role':
    '{role} × {replicas}：レプリカあたりの GPU メモリは約 {vram}',
  'models.form.check.claims.role.total':
    '{role} × {replicas}：GPU メモリは合計約 {vram}',
  'models.form.check.claims.role.ram':
    '{role} × {replicas}：メモリは合計約 {ram}',
  'models.form.update.tips':
    '変更はインスタンスを削除して再作成した後にのみ適用されます。',
  'models.table.download.progress': '進行状況',
  'models.table.button.apiAccessInfo': 'API 接続情報',
  'models.table.button.apiAccessInfo.tips':
    '外部アプリケーションからこのモデルに接続して推論サービスを呼び出すには、以下の接続先 URL、モデル名、API キーを使用します。',
  'models.table.apiAccessInfo.endpoint': '接続先 URL',
  'models.table.apiAccessInfo.modelName': 'モデル名',
  'models.table.apiAccessInfo.apikey': 'API キー',
  'models.table.apiAccessInfo.openaiCompatible': 'OpenAI 互換',
  'models.table.apiAccessInfo.anthropicCompatible': 'Anthropic 互換',
  'models.table.apiAccessInfo.jinaCompatible': 'Jina 互換',
  'models.table.apiAccessInfo.gotoCreate': '作成画面へ',
  'models.search.parts': '{n} ファイル',
  'models.search.evaluate.error': '評価中にエラーが発生しました: ',
  'models.ollama.deprecated.title': '非推奨機能のお知らせ',
  'models.ollama.deprecated.current':
    '<span class="bold-text">v0.6.1：</span>Ollama モデルは引き続き利用できます。',
  'models.ollama.deprecated.upcoming':
    '<span class="bold-text">v0.7.0：</span>UI から Ollama のモデルソースが削除されます。',
  'models.ollama.deprecated.following':
    '<span class="bold-text">v0.7.0 への更新後も、</span>デプロイ済みのモデルはこれまでどおり動作します。',
  'models.ollama.deprecated.issue':
    '<a href="https://www.fanttec.com/" target="_blank" rel="noopener noreferrer">范特科技 公式サイト</a>',
  'models.ollama.deprecated.notice':
    'v0.6.1 以降、Ollama モデルソースは非推奨です。 <a href="https://www.fanttec.com/" target="_blank" rel="noopener noreferrer">范特科技 公式サイト</a>',
  'models.backend.mindie.310p':
    'Ascend 310P は FP16 のみ対応しているため、--dtype=float16 を設定する必要があります。',
  'models.form.gpuCount': 'レプリカあたりの GPU 数',
  'models.form.gpuType': 'GPU タイプ',
  'models.form.optimizeLongPrompt': '長いプロンプトを最適化',
  'models.form.enableSpeculativeDecoding': '投機的デコードを有効にする',
  'models.form.check.clusterUnavailable': '現在のクラスターは利用できません',
  'models.form.check.otherClustersAvailable':
    '利用可能なクラスター: {clusters}。クラスターを切り替えてください。',
  'models.button.accessSettings': 'アクセス設定',
  'models.table.accessScope': 'アクセス範囲',
  'models.table.accessScope.all': 'すべてのユーザー',
  'models.table.userSelection': 'ユーザー選択',
  'models.button.accessSettings.tips':
    'アクセス設定の変更は 1 分後に反映されます。',
  'models.table.userSelection.tips':
    '管理者は既定ですべてのモデルにアクセスできます。',
  'models.table.filterByName': 'ユーザー名で絞り込み',
  'models.table.admin': '管理者',
  'models.table.noselected': 'ユーザーが選択されていません',
  'models.table.users.all': 'すべてのユーザー',
  'models.table.users.selected': '選択したユーザー',
  'models.table.nouserFound': 'ユーザーが見つかりません',
  'models.form.performance': 'パフォーマンス',
  'models.form.gpus.notfound': 'GPU が見つかりません',
  'models.form.gpus.loadFailed': 'GPU の一覧を読み込めませんでした。',
  'models.form.extendedkvcache': '拡張 KV キャッシュを有効化',
  'models.form.chunkSize': 'キャッシュチャンクのサイズ',
  'models.form.maxCPUSize': 'CPU キャッシュの最大サイズ（GiB）',
  'models.form.remoteURL': 'リモートストレージ URL',
  'models.form.remoteURL.tips':
    '詳細は<a href="https://docs.lmcache.ai/api_reference/configurations.html" target="_blank">設定ドキュメント</a>を参照してください。',
  'models.form.runCommandPlaceholder':
    '例: vllm serve Qwen/Qwen2.5-1.5B-Instruct',
  'models.accessSettings.public': '公開',
  'models.accessSettings.authed': '認証済みユーザー',
  'models.accessSettings.allowedUsers': '指定したユーザー',
  'models.accessSettings.public.tips':
    '公開に設定すると、誰でも認証なしでこのモデルにアクセスできるため、データが漏えいするおそれがあります。',
  'models.table.button.deploy': '今すぐデプロイ',
  'models.form.backendVersion.holder': 'バージョンを入力または選択してください',
  'models.form.gpusperreplica': 'レプリカあたりの GPU 数',
  'models.form.gpusAllocationType': 'GPU 割り当て方式',
  'models.form.gpusAllocationType.auto': '自動',
  'models.form.gpusAllocationType.custom': 'カスタム',
  'models.form.gpusAllocationType.auto.tips':
    'レプリカあたりの GPU 数を自動計算します。デフォルトでは 2 の累乗を使用し、選択した GPU 数が上限になります。',
  'models.form.gpusAllocationType.custom.tips':
    'レプリカあたりの GPU 数を指定できます。',
  'models.mymodels.status.inactive': '停止中',
  'models.mymodels.status.degrade': '準備未完了',
  'models.mymodels.status.active': '準備完了',
  'models.form.kvCache.tips':
    '拡張 KV キャッシュと投機的デコードには vLLM または SGLang エンジンが必要です。互換性のあるバックエンドを選択してください。',
  'models.form.kvCache.tips2': 'vLLM または SGLang エンジンが必要です。',
  'models.form.kvCache.backend': 'キャッシュバックエンド',
  'models.form.kvCache.local': 'プロセス内キャッシュ',
  'models.form.kvCache.service.tips':
    '同じクラスターにあり、選択したバックエンドと互換性のあるキャッシュサービスのみを表示します。',
  'models.form.kvCache.shared.compatibleBackends':
    'キャッシュサービスには vLLM または SGLang エンジンが必要です。',
  'models.kvCache.degraded.tips':
    'このインスタンスでは共有 KV キャッシュが有効になっていません',
  'models.kvCache.endpointDead.tips':
    'このインスタンスの起動時に接続した共有キャッシュが現在利用できません。復旧するにはインスタンスを再起動してください。',
  'models.kvCache.service': 'キャッシュサービス',
  'models.kvCache.hitRate': '外部キャッシュヒット率（{window}）',
  'models.kvCache.hitRate.window': '1 時間',
  'models.form.scheduling': 'スケジューリング',
  'models.form.scaling': 'スケジュールによるスケーリング',
  'models.form.scaling.enable': 'スケジュールによるスケーリングを有効化',
  'models.form.scaling.enable.tips':
    '繰り返しの時間帯に合わせてレプリカ数を調整します（例：日中は多く、夜間は少なく）。どの時間帯にも該当しない場合は、設定した基準レプリカ数に戻ります。',
  'models.form.scaling.tz.note':
    'スケジュール時刻はサーバー全体のタイムゾーン（TOKENFLASH_TIMEZONE、既定ではサーバーのタイムゾーン）を使用します。',
  'models.form.scaling.rules': 'ルール',
  'models.form.scaling.cron': 'Cron 式',
  'models.form.scaling.useCron': 'CRON 式を使用',
  'models.form.scaling.repeat': '繰り返し',
  'models.form.scaling.repeat.daily': '毎日',
  'models.form.scaling.repeat.weekdays': '平日（月〜金）',
  'models.form.scaling.repeat.weekends': '週末（土・日）',
  'models.form.scaling.repeat.weekly': '毎週',
  'models.form.scaling.repeat.monthly': '毎月',
  'models.form.scaling.repeat.cron': 'CRON',
  'models.form.scaling.weekdaysLabel': '曜日',
  'models.form.scaling.monthdaysLabel': '日付',
  'models.form.scaling.startTime': '開始時刻',
  'models.form.scaling.endTime': '終了時刻',
  'models.form.scaling.time.hour': '時',
  'models.form.scaling.time.minute': '分',
  'models.form.scaling.crossDay': '翌日に終了',
  'models.form.scaling.nextDayBadge': '+1 日',
  'models.form.scaling.timezone': 'タイムゾーン',
  'models.form.scaling.tz.all':
    'すべてのスケジュールは {tz} タイムゾーンを使用します',
  'models.form.scaling.duration': '継続時間',
  'models.form.scaling.durationUnit': '時間単位',
  'models.form.scaling.windowReplicas': '時間帯内のレプリカ数',
  'models.form.scaling.unit.minutes': '分',
  'models.form.scaling.unit.hours': '時間',
  'models.form.scaling.unit.days': '日',
  'models.form.scaling.startCron': '開始時刻',
  'models.form.scaling.endCron': '終了時刻',
  'models.form.scaling.baseline': '基準レプリカ数',
  'models.form.scaling.baseline.tips':
    '現在時刻がどの時間帯にも該当しない場合に使用するレプリカ数です。',
  'models.form.scaling.baselineNote':
    '上で指定したレプリカ数を基準とします。現在時刻がどの時間帯にも該当しない場合に、このレプリカ数を使用します。',
  'models.form.scaling.preview.unavailable':
    'プレビューできません。式はそのまま保持されます。',
  'models.form.scaling.draft.title':
    '未保存のスケジュールの下書きを確認してください',
  'models.form.scaling.draft.discard':
    '下書きが有効かどうか確認できません。編集を続けるか、変更を破棄してスケジュールを無効にしてください。変更を破棄すると元の設定に戻ります。元の設定がない場合はスケジュールを保存しません。',
  'models.form.scaling.draft.edit': '編集を続ける',
  'models.form.scaling.cron.required': 'cron 式を入力してください',
  'models.form.scaling.cron.fiveFields':
    '5 項目の形式のみ対応しています（分 時 日 月 曜日）',
  'models.form.scaling.cron.invalid': '無効な cron 式です',
  'models.form.scaling.meaning': '概要',
  'models.form.scaling.summary.monthDays': '{days} 日',
  'models.form.scaling.freq.minute': '毎分',
  'models.form.scaling.freq.hour': '1 時間に 1 回',
  'models.form.scaling.freq.day': '1 日に 1 回',
  'models.form.scaling.freq.week': '週に 1 回',
  'models.form.scaling.freq.month': '月に 1 回',
  'models.form.scaling.freq.year': '年に 1 回',
  'models.form.scaling.next': '次の時間帯：',
  'models.form.scaling.current': '現在の時間帯：',
  'models.form.scaling.addRule': 'ルールを追加',
  'models.form.scaling.removeRule': 'ルールを削除',
  'models.form.scaling.rules.invalid':
    '各ルールの cron 式、レプリカ数、継続時間を確認してください。',
  'models.form.scaling.rules.required':
    'ルールを 1 つ以上追加するか、スケジュールによるスケーリングを無効にしてください。',
  'models.form.scaling.hint':
    '各ルールの開始時刻から指定した時間だけ、そのルールのレプリカ数を維持します。どの時間帯にも該当しない場合は、上記の基準レプリカ数を使用します。複数の時間帯が重なる場合は、直近に開始したルールが優先されます。',
  'models.form.scaling.conflict':
    '競合：開始時刻が同じ（{times}）ルールのレプリカ数が異なります。同じレプリカ数にするか、開始時刻を分けてください。',
  'models.form.scaling.overlap':
    '時間帯（{times}）が重複しています。重複する時間帯では、後から始まるルールが優先されます。',
  'models.form.ramRatio': 'システムメモリと GPU メモリの比率',
  'models.form.ramSize': '最大メモリ使用量（GiB）',
  'models.form.ramRatio.tips':
    'KV キャッシュに使用するシステムメモリと GPU メモリの比率です。たとえば 2.0 に設定すると、システムメモリには GPU メモリの 2 倍のデータをキャッシュできます。',
  'models.form.ramSize.tips':
    'システムメモリに保存する KV キャッシュの最大容量 (GiB) です。設定すると、この値が「{content}」より優先されます。',
  'models.form.chunkSize.tips':
    'KV キャッシュのチャンク 1 つあたりのトークン数です。値を大きくするとスループットが向上する場合がありますが、メモリ使用量も増加します。',
  'models.form.mode': 'モード',
  'models.form.algorithm': 'アルゴリズム',
  'models.form.draftModel': 'ドラフトモデル',
  'models.form.numDraftTokens': 'ドラフト生成トークン数',
  'models.form.ngramMinMatchLength': 'N-gram の最小一致長',
  'models.form.ngramMaxMatchLength': 'N-gram の最大一致長',
  'models.form.mode.throughput': 'スループット',
  'models.form.mode.latency': 'レイテンシー',
  'models.form.mode.baseline': '標準',
  'models.form.mode.throughput.tips':
    '同時リクエスト数が多い場合に、高いスループットを得られるよう最適化します。',
  'models.form.mode.latency.tips':
    '同時リクエスト数が少ない場合に、応答レイテンシーを抑えるよう最適化します。',
  'models.form.mode.baseline.tips':
    '元の完全な精度で実行し、互換性を優先します。',
  'models.form.draftModel.placeholder':
    'ドラフトモデルを選択または入力してください',
  'models.form.draftModel.tips':
    'ローカルパス（例：/path/to/model）を入力するか、Hugging Face または ModelScope のモデル（例：Tengyunw/qwen3_8b_eagle3）を選択できます。システムはメインモデルのソースに基づいて自動的に照合します。メインモデルがローカルパスの場合は、モデルカタログが使うハブを使用します。vLLM の model（--spec-model）、SGLang の --speculative-draft-model-path に対応します。',
  'models.form.algorithm.tips':
    'vLLM の method（--spec-method）、SGLang の --speculative-algorithm に対応します。その他のアルゴリズムはバックエンドの名称のまま渡されます（例：dflash）。ドラフトモデルを指定した場合、vLLM はその設定からアルゴリズムを読み取れます。',
  'models.form.numDraftTokens.tips':
    'vLLM の num_speculative_tokens（--spec-tokens）、SGLang の --speculative-num-draft-tokens に対応します。空欄の場合はバックエンドが決めます。',
  'models.form.quantization': '量子化',
  'models.form.backend.custom': 'ユーザー定義',
  'models.form.rules.nameWithRoute':
    'モデルルートを有効にする場合、名前は英字で始め、英数字で終える必要があります。英数字、ピリオド（.）、アンダースコア（_）、ハイフン（-）のみを使用し、63 文字以内で入力してください。',
  'models.form.rules.name':
    '63 文字以内で、英字、数字、ドット (.)、アンダースコア (_)、ハイフン (-) のみ使用できます。先頭と末尾は英数字にしてください。',
  'models.catalog.button.explore': 'さらにモデルを探す',
  'models.catalog.precision': '精度',
  'models.form.gpuPerReplica.tips': '任意の数値を入力してください',
  'models.form.generic_proxy': '汎用プロキシを有効にする',
  'models.form.enableModelRoute': 'モデルルートを有効にする',
  'models.form.enableModelRoute.tips':
    'デプロイと同じ名前のモデルルートを作成します。デプロイ名は英字で始める必要があります。',
  'models.form.generic_proxy.tips':
    '汎用プロキシを有効にすると、OpenAI API 標準に準拠しない URI パスにアクセスできます。',
  'models.form.generic_proxy.button': '汎用プロキシ',
  'models.accessControlModal.includeusers': 'ユーザーを表示',
  'models.table.genericProxy':
    '以下のパスプレフィックスを使用し、<span class="bold-text">X-TokenFlash-Model</span> リクエストヘッダーまたはリクエスト本文の model フィールドにモデル名を設定してください。このパスプレフィックス配下のすべてのリクエストは推論バックエンドに転送されます。',
  'models.form.backendVersion.deprecated': '非推奨',
  'models.accessSettings.public.desc': '認証なしで誰でもアクセスできます。',
  'models.accessSettings.authed.tips':
    '認証済みのすべてのプラットフォームユーザーがアクセスできます。',
  'models.accessSettings.allowedUsers.tips':
    '指定されたユーザーのみがモデルにアクセスできます。',
  'models.form.backendVersions.tips':
    'さらにバージョンを使用するには、{link} ページでバックエンドを編集し、バージョンを追加してください。',
  'models.catalog.nogpus.tips':
    '選択したクラスターには、このモデルに対応する GPU がありません。',
  'models.form.modelfile.notfound':
    '指定したモデルファイルのパスが TokenFlash サーバーに存在しません。スケジューリングと配置判断の精度を高めるため、TokenFlash サーバーとワーカーノードの両方でモデルファイルを同じパスに配置することをお勧めします。',
  'models.form.readyWorkers': '準備完了のノード',
  'models.form.maxContextLength': '最大コンテキスト長',
  'models.form.backend.helperText':
    'このコミュニティバックエンドは現在無効です。デプロイ後に自動的に有効になります。',
  'models.table.instance.benchmark': 'ベンチマークを実行',
  'models.table.modelView': 'モデル一覧',
  'models.table.instanceView': 'インスタンス一覧',
  'models.table.category': 'カテゴリ',
  'models.instance.currentRun': '今回の実行',
  'models.instance.previousRun': '前回の実行',
  'models.instance.startHistory': '実行履歴',
  'models.instance.startHistory.tips':
    '直近のエラーによる自動再起動の直前の実行ログを表示します。',
  'models.instance.logs.waiting': 'ログの生成を待っています…',
  'models.instance.logs.waitTimeout':
    'ログの待機がタイムアウトしました。再試行してください。',
  'models.instance.logs.workerUnreachable': 'ノードに接続できません。',
  'models.instance.logs.workerTimeout':
    'ノードへのリクエストがタイムアウトしました。',
  'models.instance.logs.historyUnavailable':
    '選択した実行のログは利用できなくなりました。',
  'models.instance.logs.historyChanged':
    'インスタンスが再起動したため、現在のノードでは選択した過去のログを引き続き読み込めません。',
  'models.instance.logs.emptySnapshot':
    'この実行ではログが出力されませんでした。',
  'models.instance.logs.requestFailed':
    'インスタンスのログを読み込めませんでした。',
  'models.instance.logs.downloading': 'ダウンロード中… {size}',
  'models.instance.logs.downloadingPercent': 'ダウンロード中… {percent}%',
  'models.form.lora.label': 'LoRA アダプター',
  'models.form.lora.add': 'LoRA アダプターを追加',
  'models.form.lora.select': 'LoRA を選択',
  'models.form.lora.name': 'LoRA 名',
  'models.form.lora.rule.empty': '入力は空にできません',
  'models.form.lora.rule.duplicate': 'LoRA 名は重複できません',
  // Model catalog source configuration
  'models.catalog.dimensions': '{size} 次元',
  'models.catalog.maxTokens': '最大 {size} トークン',
  'models.catalog.syncAudio': '音声と映像の同期',
  'models.square.readyTargets': '準備完了のターゲット',
  'models.view.grid': 'カード表示',
  'models.view.list': 'リスト表示',
  'models.table.replicas.hint':
    '準備完了のレプリカ数 / 設定したレプリカ数です。デプロイを停止しても各ロールの設定は保持されます。',
  'models.category.llm': '対話生成',
  'models.category.embedding': 'ベクトル埋め込み',
  'models.category.reranker': '検索結果の再ランキング',
  'models.category.image': '画像生成',
  'models.category.video': '動画生成',
  'models.category.text_to_speech': '音声合成',
  'models.category.speech_to_text': '音声認識',
  'models.category.decision': '意思決定',
  'models.catalog.builtin': '組み込みモデルカタログ',
  'models.catalog.vision': 'ビジョン',
  'models.catalog.tools': 'ツール呼び出し',
  'models.catalog.reasoning': '推論',
  'models.catalog.context': 'コンテキスト長 {size}',
  'models.catalog.source.title': 'モデルカタログのソース',
  'models.catalog.source.empty.hint':
    '独自の URL は公式モデルカタログを完全に置き換えます。ドキュメントに include_platform_entries: true を指定すると、公式の内容に追加されます。',
  'models.catalog.source.official':
    'このリリースに同梱されたカタログに加え、TokenFlash が公開するカタログを使用します。',

  // --- Prefill/decode disaggregation ---
  'models.form.pd.enable': '有効化',
  // Why the server derived no transport. Keyed by `PDModeUnresolvedCode`;
  // the server also sends English prose, which is rendered only when this
  // catalog has no entry for the code it sent.
  'models.form.pd.unresolved.vendor_not_in_cluster':
    'このクラスターに {vendor} アクセラレーターはありません（現在: {vendors}）。',
  'models.form.pd.unresolved.vendors_unknown':
    'クラスターのアクセラレーター情報がまだ取得できていないため、転送方式を決定できません。',
  'models.form.pd.unresolved.no_built_in_recipe':
    '{backend} × {vendors} に対応する組み込みレシピがありません。「カスタム」を選び、接続パラメーターをご自身で指定してください。',
  'models.form.pd.unresolved.multiple_vendors':
    'このグループを収容できるアクセラレーターベンダーが複数あります（{vendors}）。PD グループはベンダーをまたげません。1 つ選んでください。',
  'models.form.pd.unresolved.no_preferred_recipe':
    '複数のレシピが該当しますが、優先指定がありません。',
  'models.form.pd.unresolved.thisEngine': 'このエンジン',
  'models.form.mode.dynamoPd': 'Dynamo P/D 分離',
  'models.form.mode.dynamoPd.tips':
    'NVIDIA GPU 2 基と CPU 専用の Dynamo フロントエンドを使用します。',
  'models.form.mode.dynamoSglangPd': 'Dynamo SGLang P/D 分離',
  'models.form.mode.dynamoSglangPd.tips':
    '2 基の NVIDIA GPU で SGLang の Prefill と Decode をそれぞれ実行し、NIXL で KV キャッシュを転送します。',
  'models.form.pd.dynamo.lmcache':
    'Prefill ロールの「ランタイム → カスタムイメージ」に LMCache 対応のイメージを入力してください。Prefill レプリカごとに 1 GiB のホストメモリをローカルキャッシュ用に確保します。',
  'models.form.pd.dynamo.requirements':
    'Dynamo 1.7.1 には P/D 分離、NVIDIA Docker ワーカーノード、管理者が構成した専用の etcd が必要です。Frontend は CPU のみを使用します。',
  'models.form.pd.enable.tips':
    'プリフィル（Prefill）とデコード（Decode）を別々のインスタンスで実行します。ネットワークの経由先が 1 ホップ増え、KV 転送が 1 回追加されます。同時実行数が少ない、プロンプトが短い、またはプレフィックスキャッシュのヒット率が非常に高い場合は、集約デプロイの方が高速な傾向があります。先にベンチマークを実行してから判断することをお勧めします。',
  'models.form.pd.mode': '転送方式',
  'models.form.pd.mode.tips':
    '接続パラメーター（コネクター、ポート、接続先アドレス）は選択したモードに基づいて自動で決まります。手動設定は不要です。',
  'models.form.pd.mode.custom.tips':
    'カスタムモードでは PD 接続は自動設定されません。各ロールの KV 転送設定、相互接続ポート、対向アドレスを手動で設定してください。',
  'models.form.pd.mode.backend.mismatch':
    '{targets} が必要ですが、現在のエンジンは {backend} です。ロール間でエンジンを混在させる場合は「カスタム」モードを選択してください。',
  'models.form.pd.mode.runtime.mismatch':
    '{runtime} アクセラレーターが必要ですが、{scope, select, partition{選択したパーティション} other{現在のクラスター}}で使用できるのは {vendors} のみです。',
  'models.form.pd.mode.only.custom':
    '現在のエンジンとアクセラレーターの組み合わせに対応する組み込みレシピはありません。「カスタム」モードではコネクター、ポート、ハンドシェイク用の変数を手動で指定できます。',
  'models.form.pd.vendor': 'アクセラレーターベンダー',
  'models.form.pd.vendor.tips':
    '現在のクラスターでは複数ベンダーのアクセラレーターでこのグループを実行できます。KV 転送経路が異なるため、同じ PD グループ内でベンダーを混在させることはできません。デプロイ先のパーティションを選択してください。',
  'models.form.pd.replicas.moved':
    'PD デプロイのレプリカ数は各ロールで個別に設定します。',
  'models.form.pd.disabled.gguf':
    'PD 分離は vLLM / SGLang エンジンのみ対応しています。現在のモデルは GGUF 形式です。',
  'models.form.pd.disabled.backend':
    'PD 分離は vLLM / SGLang エンジンのみ対応です。他のエンジンは「カスタム」モードで利用できます。',
  'models.form.pd.disabled.schedule':
    'PD デプロイはスケジュールによるスケーリングに対応していません。各ロールのレプリカ数で調整してください。',
  'models.form.pd.igwStagePolicy':
    'IGW は両方の段階に --policy を使います。既存の --prefill-policy と --decode-policy は無視されます。',
  'models.form.pd.lora.cleared':
    '現在、PD 分離と LoRA は併用できません。LoRA 設定を無効にしました。保存後に反映されます。',
  'models.form.pd.scheduling.cleared':
    'PD デプロイでは GPU とスケジューリングはロールごとに設定されます。モデルレベルの選択はクリアされました。必要に応じて各ロールで再設定してください。',
  'models.form.pd.cache.cleared':
    'PD デプロイでは KV キャッシュをロール単位で設定します。モデルレベルの設定はクリアされました。必要なロールで個別に選択してください。',
  'models.form.roles': 'ロール設定',
  'models.form.roles.prefill': 'Prefill',
  'models.form.roles.decode': 'Decode',
  'models.form.roles.router': 'Router',
  'models.form.roles.override': 'カスタム',
  'models.form.roles.inherited': '継承',
  'models.form.roles.backend.inherit': 'デプロイ設定を継承',
  'models.form.roles.group.backend': 'エンジンとイメージ',
  'models.form.roles.group.parameters': 'エンジンパラメーターと環境変数',
  'models.form.roles.group.scheduling': 'リソースとスケジューリング',
  'models.form.roles.group.backend.tips':
    '変更しなければモデルのエンジンとイメージに従います。',
  'models.form.roles.group.scheduling.tips':
    '変更しなければ、上で指定したトポロジーアフィニティに従ってスケジューラーが使用するアクセラレーターを決定します。',
  'models.form.roles.group.cache': '共有 KV キャッシュ',
  'models.form.roles.replicas': 'レプリカ数',
  'models.form.roles.router.command.custom.placeholder':
    'Router の起動コマンド全体を入力します。空欄の場合はバックエンドの定義を使用します。',
  'models.form.roles.router.command.custom.tips':
    '完全なコマンドを入力するか、選択したバックエンドのコマンドを使用してください。',
  'models.form.roles.router.command.priority':
    'コマンドの優先順位は、現在のロール → バックエンドのバージョン → バックエンドの既定値 → PD 方式です。上位の設定を継承しても、上位の推論コマンドは継承しません。',
  'models.form.roles.router.command.help': 'テンプレートの説明と例',
  'models.form.roles.router.command.title': 'Router コマンドテンプレート',
  'models.form.roles.router.command.examples': 'コマンド例',
  'models.form.roles.router.command.variables': '変数の説明',
  'models.form.roles.router.command.copy': '例をコピー',
  'models.form.roles.router.command.example.current':
    '選択した PD モードの起動コマンド',
  'models.form.roles.router.command.example.generic': '接続先を個別に渡す',
  'models.form.roles.router.command.example.join': 'カンマ区切りの接続先リスト',
  'models.form.roles.router.command.example.note':
    '例全体を実行コマンドにコピーしてください。P/D のアドレスはエンジンの準備後に自動で埋め込まれます。',
  'models.form.roles.router.command.example.generic.note':
    'カスタム CLI の記述例です。your-router と flags はイメージ内の実際のプログラムと引数に置き換えてください。',
  'models.form.roles.router.command.vars.workerIp':
    '現在の Router を実行するノードの IP アドレスです。',
  'models.form.roles.router.command.vars.port':
    'この Router に割り当てられたサービスポート。このポートで待ち受けてください。',
  'models.form.roles.router.command.vars.ports':
    'Router の名前付きポートです。選択した PD 方式で Prometheus ポートが割り当てられた場合にのみ使用できます。',
  'models.form.roles.router.command.vars.peers':
    '現在のグループで準備が完了したすべてのエンドポイントの一覧です。複数のインスタンスを含みます。for で繰り返し処理し、for 文のリスト名は波括弧で囲まないでください。',
  'models.form.roles.router.command.vars.peerUrl':
    'ループ中のエンドポイントの HTTP URL。decode のループでは d.url を使用します。',
  'models.form.roles.router.command.vars.peerAddress':
    'ループ中のエンドポイントの IP アドレスとサービスポート。',
  'models.form.roles.router.command.vars.peerPorts':
    'エンドポイントの名前付きポート。bootstrap は選択した PD モードで割り当てられた場合のみ利用できます。',
  'models.form.roles.router.command.vars.urls':
    '各エンドポイントの URL 文字列のリストです。先に join を適用し、式全体を出力用の波括弧で囲んでください。リストを直接出力することはできません。',
  'models.form.roles.router.command.vars.modelName':
    'デプロイが公開するモデル名。',
  'models.form.roles.router.command.syntax':
    '変数、単一階層の for ループ、join に対応します。不明な変数は拒否され、実行時の値が不足すると起動できません。',
  'models.form.roles.router.command.membership':
    'P/D の接続先を参照するコマンドは、メンバー変更時に再展開して Router を再起動します。静的アドレスは手動で更新してください。',
  'models.form.roles.router.routeArgs': 'ルーティング引数',
  'models.form.roles.router.routeArgs.tips':
    'ルーターの起動引数です。初期値は編集や削除ができます。プレースホルダーは起動時に展開されます。',
  'models.form.roles.router.locality':
    'CPU のみを使用します。システムが Prefill / Decode に近いノードを自動選択します。',
  'models.form.roles.router.workerAllocation': 'ノードの割り当て',
  'models.form.roles.router.workerSelect': 'ノードセレクター',
  'models.form.roles.router.scheduletype.tips':
    '自動：ノードセレクターに一致するマシンのうち、このグループの Prefill / Decode がすでに稼働しているノードを優先します。手動：ノードを 1 台指定します。',
  'models.form.roles.router.workerSelector.tips':
    'ラベルで候補を絞り込みます。一致したマシンの中では、引き続きこのグループの Prefill / Decode に最も近いものが優先されます。',
  'models.form.roles.cache.tips':
    '接続方式と優先順位はシステムが導出します。設定は不要です。',
  'models.form.pd.mode.custom.confirm.title':
    'カスタムモードに切り替えますか？',
  'models.form.pd.mode.custom.confirm.reason':
    'カスタムモードでは TokenFlash が管理する KV キャッシュを使用できません。',
  'models.form.pd.mode.custom.confirm.effects':
    '切り替えると、このモデルとすべてのロールに以下の変更が適用されます：',
  'models.form.pd.mode.custom.confirm.disable': 'KV キャッシュを無効にする',
  'models.form.pd.mode.custom.confirm.clear': 'キャッシュ設定を消去する',
  'models.form.pd.mode.custom.confirm.save':
    '変更はモデルを保存すると適用されます。',
  'models.form.pd.mode.custom.confirm.ok': 'キャッシュを無効にして切り替え',
  'models.form.roles.cache.custom.conflict':
    'カスタム PD モードではエンジンパラメーターで --kv-transfer-config を手動で指定する必要があります。キャッシュサービスは同時に選択できません。',
  'models.state.pending': '待機中',
  'models.state.pending.noReadyInstances':
    '準備ができているインスタンスはありません。詳細は各インスタンスの状態を確認してください。',
  'models.state.partial': '一部準備完了',
  'models.state.running': '実行中',
  'models.state.error': 'エラー',
  'models.form.speculativeDecoding': '投機的デコード',
  'models.pd.tag': 'PD',
  'models.pd.roles.detail': 'ロール別の状態',
  'models.pd.degraded.cache':
    '一部のメンバーが共有 KV キャッシュなしで稼働しています。理由はインスタンスを開いて確認してください。',
  'models.pd.degraded.ratio':
    '準備完了のメンバー数が要求より少なく、能力を下げて稼働しています。',
  'models.form.roles.override.empty':
    'このグループには値が一つもないため、「モデルレベルの設定を継承」として保存されます。カスタムのままにするには、少なくとも一項目を入力してください。',
  'models.form.pd.mode.cleared':
    'PD 分離を無効にしたときに PD モードがクリアされました。もう一度選択してください。',
  'models.form.pd.engineVersion.below':
    'この PD モードの対応バックエンドバージョンは {range} です。選択した組み込みバージョンは {version} です。デプロイは可能ですが、起動や動作に失敗する場合があります。',
  'models.form.pd.inProcessVersion.below':
    'PD とプロセス内キャッシュの対応バックエンドバージョンは {range} です。選択した組み込みバージョンは {version} です。デプロイは可能ですが、起動や動作に失敗する場合があります。',
  'models.form.pd.cacheServiceVersion.below':
    'PD と {provider} キャッシュサービスの対応バックエンドバージョンは {range} です。選択した組み込みバージョンは {version} です。デプロイは可能ですが、起動や動作に失敗する場合があります。',
  'models.pd.degraded.pairing':
    'Prefill と Decode のメンバーが同じホストに 1 組も配置されていないため、すべての KV 転送がネットワークを経由します。RDMA を利用できない環境では、通常は分離しない場合よりも遅くなります。少なくとも 1 組を同一ホストに配置するか、両ロールに同じホスト上の GPU を選択してください。',
  'models.pd.degraded.gather':
    'トポロジー目標未達：メンバーが要求より離れて配置されています',
  'models.pd.degraded.scaleOut':
    '厳密モードでは、このグループを同じトポロジードメインに配置する必要があります。追加するメンバーをまだ配置できないため、スケールアウトのみが停止しています。既存メンバーは正常にサービスを提供しています。対象メンバーの状態メッセージで原因を確認し、ドメイン内に空きを確保するか、制約を緩和するか、レプリカ数を元に戻してください。',
  'models.pd.degraded.engineVersion':
    '固定したエンジンのバージョンが選択した PD 方式のサポート範囲を下回っています。独自のバージョン番号を持つカスタムイメージもあるためデプロイは可能ですが、必要な機能が不足している場合があります。たとえば SGLang 0.5.7 未満では、スケールインで除外したメンバーの登録を解除できず、引き続きトラフィックが送られます。',
  'models.pd.degraded.pairingUnverified':
    'TokenFlash は、Prefill と Decode の一部の設定がペアリング要件を満たしているか確認できませんでした。よくあるのは、一方のロールでペアリングパラメーターの値を明示的に指定し、もう一方ではエンジンの既定値を使用する場合（--max-model-len、--block-size、--kv-cache-layout など）や、値の選択をエンジンに任せる場合（例として、一方で --dtype=auto、もう一方で --dtype=float16 を指定）です。\n\nデプロイは続行できます。上記の場合は、TokenFlash が検証できるように、両方のロールで該当パラメーターに具体的な値を明示的に設定してください。',
  'models.pd.degraded.pairingTP':
    '実際に割り当てられたアクセラレーター数から算出した実効テンソル並列度が、この PD 方式の要件を満たしていません。NIXL では Decode が Prefill 以上、Ascend Mooncake では Prefill が Decode 以上である必要があります。アクセラレーターの固定も --tensor-parallel-size の指定もないロールは、配置まで値が確定せず、事前チェックでは検出できません。両ロールで --tensor-parallel-size を設定するか、要件を満たす台数を割り当ててください。',
  'models.pd.admission.infeasible':
    'このグループを配置するには演算リソースが不足しています（必要量 {required}、利用可能量 {available}）。レプリカ数を減らすか、分割可能なアクセラレーターに変更するか、ノードを追加してください。',
  'models.pd.ratio.waiting':
    '比率 {configured}（現在 {current}、{role} の準備待ち）',
  'models.instance.state.initializing': '初期化中',
  'models.instance.state.pending': '待機中',
  'models.instance.state.running': '実行中',
  'models.instance.state.scheduled': 'スケジュール済み',
  'models.instance.state.error': 'エラー',
  'models.instance.state.downloading': 'ダウンロード中',
  'models.instance.state.unknown': '不明',
  'models.instance.state.analyzing': '解析中',
  'models.instance.state.starting': '起動中',
  'models.instance.state.unreachable': '接続不可',
  'models.instance.state.draining': 'ドレイン中',
  'models.instance.draining.tips':
    'インスタンスを停止しています。すべてのワークロードが停止するまでインスタンスの記録は保持されます。',
  'models.pd.group.restarting.brief': '再起動中…',
  'models.pd.group.restarting.progress':
    'すべての旧ワークロードの停止を待って通信グループを再構築します。現在 {ready}/{total} が準備完了です。',
  'models.pd.group.restart.confirm':
    'この変更には PD グループ全体の再起動が必要です。まず全 {total} インスタンスを停止し、新しい設定で再作成します。その間、このモデルは利用できません。',
  'models.pd.instance.stale':
    'このインスタンスは古い設定で稼働しています。グループ全体を再起動すると反映されます。',
  'models.pd.stale':
    '設定が変更されました。デプロイを再起動すると反映されます。',
  'models.pd.recreation.paused':
    '設定が変更されました。エラー状態のインスタンスの自動再起動と、不足しているインスタンスの自動再作成は一時停止されています。デプロイを停止し、すべてのインスタンスが削除されるのを待ってから、起動して新しい設定を適用してください。',
  'models.pd.instance.delete.stale':
    'この PD デプロイには再起動待ちの設定変更があります。このインスタンスを削除しても自動で再作成されません。デプロイ全体を再起動して設定を適用し、レプリカを復元してください。',
  'models.restart.failed': 'モデルの再起動に失敗しました。',
  'models.stale.tag': '要再起動',
  'models.pd.group.id': 'グループ',
  'models.pd.ratio': '比率',
  'models.form.roles.managed': 'システム管理',
  'models.form.roles.managed.tips':
    'このロールの起動引数と環境変数です。初期値は編集や削除ができます。',
  'models.form.roles.managed.params.tips':
    'このロールのエンジンの起動引数です。初期値は編集や削除ができます。',
  'models.form.roles.managed.env.tips':
    'このロールの環境変数です。初期値は編集や削除ができます。',
  'models.form.roles.env.mode': 'ロールの環境変数モード',
  'models.form.roles.env.merge': '継承して上書き',
  'models.form.roles.env.replace': 'ロールの変数のみを使用',
  'models.form.roles.resources': 'リソース',
  'models.form.roles.resources.cpu': 'CPU（コア）',
  'models.form.roles.resources.memory': 'メモリ（GiB）',
  'models.form.roles.cpuonly': 'CPU のみ',

  'models.form.gather.title': 'トポロジーアフィニティ',
  'models.form.gather.target.auto': '自動',
  'models.form.gather.target.auto.tips':
    '配置可能な候補から転送が最も速い場所を選択',
  'models.form.gather.target.host': '同一ノード',
  'models.form.gather.target.host.tips': 'Prefill / Decode を同一ノードに配置',
  'models.form.gather.target.layer': '同一{layer}',
  'models.form.gather.target.tips':
    'グループ内のメンバー間に必要な転送経路の最低条件を指定します。同一アクセラレータードメイン内の転送は同一ラック内より高速なため、複数のラックにまたがるドメインも条件を満たします。Router はアクセラレーターを使用しないため、この制約の対象外です。',
  'models.form.gather.unmet': '配置できない場合',
  'models.form.gather.unmet.prefer': 'このままデプロイ',
  'models.form.gather.unmet.prefer.tips':
    '次善の場所に配置し、モデルに「トポロジー目標未達」と表示します',
  'models.form.gather.unmet.must': 'デプロイを拒否',
  'models.form.gather.unmet.must.tips':
    '転送速度が要件を下回る場所にはデプロイしません。',
  'models.form.gather.fits': '配置可能',
  'models.form.gather.fits.domain': '{domain} に配置可能',
  'models.form.gather.short':
    '必要量は {needed} ですが、最も空きの多い {domain} でも {available} しか確保できません',
  'models.form.gather.noRoom': 'この階層には配置可能なドメインがありません',
  'models.form.gather.unknown':
    '{count} 台のノードの容量を取得できないため、この構成で配置できるかどうかを判断できません',
  'models.form.gather.declare':
    'クラスターの「トポロジー」でラックを設定すると、より広い範囲を対象とする階層を選択できます。',
  'models.form.gather.largeGroup':
    'この規模では、トポロジーや上記の選択にかかわらず、少なくとも約 {percent}% のリクエストの処理が同じホスト内で完結します。これはレプリカ数から計算した下限で、実際の割合はグループが何台のホストに分散されるかで決まります。デプロイ後にグループの概要で確認できます。KV 転送の局所性を高めるには、小規模な分離グループを複数デプロイする方法を検討してください。',
  'models.form.gather.spanning':
    '{role} に必要なアクセラレーターは {gpus} 基ですが、このクラスターでは 1 台のホストに最大 {widest} 基しかありません。各メンバーがホストを占有するため、P と D がホストを共有できず、同一ホスト内のペアは 0 組です。KV は必ずホスト間で転送されます。上記のトポロジー設定で転送先がどの階層までに制限されるか確認してください。',
  'models.form.gather.checking': '配置可能な階層を確認中…',
  'models.form.gather.unavailable':
    '現在、配置可能な階層を確認できないため、既定の選択肢のみ表示しています。',
  'models.form.gather.retry': '再試行',
  'models.form.groupSettings': 'グループ設定',
  'models.form.groupSettings.tips':
    'ロールごとに異なる値は設定できません。同じ値が Prefill と Decode の両方に適用されます。',
  // Topology-aware gather tiers. One chain, root to leaf: the option list is
  // flat in chain order and the retreat line says what happens when a rung
  // does not fit. The `chain.*` group headings are gone with the second chain.
  'models.form.gather.goFill': '入力する',
  'models.form.gather.infeasible.warning':
    '現在の空き容量ではこのグループを配置できません。保存すると空きが出るまで待機します。「できるだけ近く」に変更するか、レプリカ数またはレプリカあたりのアクセラレーター数を減らしてください。ホスト間での KV 転送は遅くなります。',
  'models.pd.membership.dynamic':
    '動的スケーリングに対応しています。TokenFlash は API でルーターのメンバーを更新するため、メンバー変更によるルーターの再構築は不要です。',
  'models.pd.membership.restart':
    'メンバーの動的更新には対応していません。スケーリング、メンバーの再作成または再起動後に、TokenFlash が Router を自動で再作成します。その間、サービスが一時的に利用できなくなり、処理中のリクエストが中断する場合があります。',
  'models.pd.membership.manual':
    'このルーターはユーザーが管理します。スケーリングやメンバー変更後は、接続先アドレスとブートストラップのメタデータを更新し、必要に応じてルーターを再起動してください。',
  'models.pd.instance.delete.restart':
    'メンバー再作成後、TokenFlash がルーターを再構築します。一時的にサービスが停止し、処理中のリクエストが失敗する場合があります。',
  'models.pd.instance.delete.manual':
    'TokenFlash がメンバーを再作成します。ルーターのメンバーアドレスとブートストラップのメタデータを更新し、必要に応じてルーターを再起動してください。',
  'models.pd.membership.updating': 'ルーターのメンバーを読み込み中',
  'models.form.volumeMounts': 'ボリュームマウント',
  'models.form.volumeMounts.tips.k8s':
    'Kubernetes PVC をマウントするには、ワークロードの名前空間にすでに存在する PVC を参照する必要があります。',
  'models.form.volumeMounts.add': 'ボリュームマウントを追加',
  'models.form.volumeMounts.type': 'マウントタイプ',
  'models.form.volumeMounts.type.hostPath': 'ホストパス',
  'models.form.volumeMounts.type.pvc': 'Kubernetes PVC',
  'models.form.volumeMounts.hostPath': 'ホストパス',
  'models.form.volumeMounts.hostPath.rootNotAllowed':
    'ルートパス / はホストパスとして使用できません',
  'models.form.volumeMounts.claimName': 'PVC 名',
  'models.form.volumeMounts.claimName.invalid':
    'PVC 名は有効な DNS-1123 サブドメインである必要があります',
  'models.form.volumeMounts.subPath': 'サブパス',
  'models.form.volumeMounts.subPath.invalid':
    'サブパスは .. を含まない相対パスである必要があります',
  'models.form.volumeMounts.mountPath': 'コンテナマウントパス',
  'models.form.volumeMounts.mountPath.duplicate':
    'コンテナマウントパスは重複できません',
  'models.form.volumeMounts.mountPath.reserved':
    'コンテナマウントパスがシステム予約パスと競合しています',
  'models.form.volumeMounts.path.absolute':
    'パスは / で始まる絶対パスである必要があります',
  'models.form.volumeMounts.path.traversal':
    'パスに親ディレクトリ参照 (..) は含められません',
  'models.form.volumeMounts.pvc.k8sOnly':
    'Kubernetes PVC マウントは Kubernetes クラスターでのみサポートされています',
  'models.form.volumeMounts.readOnly': '読み取り専用でマウント',
  'models.form.volumeMounts.role.tips':
    '既定ではデプロイのボリュームマウントを継承します。このロールに対してのみマウント一覧を上書きすることもできます。',
  'models.form.volumeMounts.role.inherit': '継承',
  'models.form.volumeMounts.role.override': '上書き',
  'models.form.volumeMounts.role.overrideEmpty': '空の一覧で上書き済み',
  'models.form.volumeMounts.role.inheritingCount':
    'デプロイのボリュームマウント {count} 件を継承しています。',
  'models.form.volumeMounts.role.inheritingNone':
    'デプロイのボリュームマウントを継承しています（未設定）。'
};
