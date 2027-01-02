export default {
  'kvCache.check.recreate.insufficientRam':
    'ノード {worker} での再作成には {required} GiB が必要ですが、現在割り当て可能なのは {available} GiB です。リソースを解放するか、設定を変更してください。',
  'kvCache.check.recreate.unavailable':
    '再作成に必要なリソースデータを取得できません。',
  'kvCache.title': 'キャッシュサービス',
  'kvCache.source.manage': 'プロバイダーを管理',
  'kvCache.source.builtin':
    'このリリースに同梱されたキャッシュプロバイダーと、インストール済み拡張機能が追加するプロバイダー',
  'kvCache.button.add': 'キャッシュサービスを追加',
  'kvCache.providerSelect.title': 'プロバイダーを選択',
  'kvCache.provider.source.builtin': '組み込み',
  'kvCache.provider.source.community': 'コミュニティ',
  'kvCache.provider.source.partner': 'TokenFlash 認定パートナー',
  'kvCache.button.viewLogs': 'ログを表示',
  'kvCache.edit.recreate.tips':
    '変更は、インスタンスを削除して再作成した後に反映されます。',
  'kvCache.table.provider': 'プロバイダー',
  'kvCache.table.worker': 'ワーカーノード',
  'kvCache.form.provider': 'プロバイダー',
  'kvCache.form.cluster.tips':
    'GPU サービスタイプのクラスターはキャッシュ高速化に対応していません。',
  'kvCache.form.version': 'バージョン',
  'kvCache.form.version.custom': 'カスタム',
  'kvCache.form.image': 'コンテナイメージ',
  'kvCache.check.ok.perNode':
    'リソースは十分です。{count} 台のノードにそれぞれ 1 つずつインスタンスをデプロイします。',
  'kvCache.check.ok.singleton':
    'リソースは十分です。ノード {worker} にインスタンスをデプロイします。',
  'kvCache.check.noWorkers': 'セレクターに一致する ノード がありません。',
  'kvCache.check.noReadyWorkers':
    'このクラスターには準備完了状態の ノード がありません。別のクラスターを選択するか、ノード の状態を確認してください。',
  'kvCache.check.noReadyTargets':
    '選択した ノード とラベルに一致する準備完了状態の ノード がありません。選択を変更するか、ノード の状態を確認してください。',
  'kvCache.check.workersLoading':
    'ノード の状態を読み込み中です。完了してからデプロイしてください。',
  'kvCache.check.workersUnavailable':
    'ノード の状態を読み込めません。クラスターを選択し直して再試行してから、デプロイしてください。',
  'kvCache.check.ok.store':
    'デプロイ可能：条件に一致するノードには、各 {size} GiB のストアレプリカを {replicas} 個配置できる空きメモリがあります。',
  'kvCache.check.store.insufficientWorkers':
    '条件に一致するノードは {count} 台のみです。ストアレプリカは {replicas} 個必要です。',
  'kvCache.check.store.exceedsFree':
    '条件に一致する ノード のうち、空きメモリが {size} GiB あるのは {count} 台のみです。レプリカは {replicas} 個必要です',
  'kvCache.check.unsupportedAccel':
    '対象ノード {total} 台のうち {count} 台のアクセラレーター（{backends}）はこのバージョンでサポートされていません。該当ノードではインスタンスを起動できません。',
  'kvCache.check.noCpuImage':
    '対象の ノード {total} 台のうち {count} 台にはアクセラレーターがありません。このバージョンにはアクセラレーターなしで実行できるイメージがないため、これらの ノード ではインスタンスを起動できません',
  'kvCache.form.ramSize.exceedsTotal':
    'ノード {worker} の総メモリ容量（{total} GiB）を超えています。',
  'kvCache.form.ramSize.exceedsFree':
    'ノード {worker} の空きメモリ容量（{free} GiB）を超えています。メモリ不足（OOM）でキャッシュサービスが強制終了する可能性があります。',
  'kvCache.form.workerSelector': 'ノードラベルセレクター',
  'kvCache.form.worker.autoTips':
    '任意。空欄にすると、スケジューラーがインスタンスを配置します',
  'kvCache.form.workerSelector.scopeTips':
    'すべてのラベルに一致する ノード のみにインスタンスを配置します。空欄にすると、すべての ノード が対象になります。',
  'kvCache.form.workerSelector.tips':
    'すべてのラベルに一致する各 ノード で 1 つのインスタンスを実行します。空欄にすると、すべての ノード が対象になります。',
  'kvCache.form.managementUrl': '管理 URL',
  'kvCache.form.managementUrl.tips':
    'エンジンが提供する管理 UI へのリンクです。サービス名の横に表示されます',
  'kvCache.form.managementUrl.invalid':
    '有効な HTTP または HTTPS の URL を入力してください',
  'kvCache.button.management': '管理 URL',
  'kvCache.form.advanced': '詳細設定',
  'kvCache.form.parameters': 'パラメーター',
  'kvCache.form.parameters.noComponent':
    '上記の設定でこのプロバイダーのすべてのコンポーネントが無効になっているため、パラメーターを渡す対象がありません。',
  'kvCache.form.env': '環境変数',
  'kvCache.form.env.componentTips':
    'サービスのすべてのコンポーネントに適用されます',
  'kvCache.form.l2Backend': 'L2 ストレージバックエンド',
  'kvCache.form.l2Backend.add': 'バックエンドを追加',
  'kvCache.form.l2Backend.backend': 'バックエンド',
  'kvCache.form.l2Backend.type': 'タイプ',
  'kvCache.form.l2Backend.customOptions': 'カスタムオプション',
  'kvCache.form.l2Backend.tips':
    'KV キャッシュを大容量の二次ストレージにオフロードします。読み取りは先頭のバックエンドから順に試行し、書き込みはすべてのバックエンドに行います。',
  'kvCache.detail.overview': '概要',
  'kvCache.detail.perWorker': 'ノード あたり',
  'kvCache.detail.capacity': '容量',
  'kvCache.detail.instances': 'インスタンス',
  'kvCache.edit.title': '{name} を編集',
  'kvCache.instances.loadFailed':
    'インスタンスの読み込みに失敗しました。自動的に再試行します。',
  'kvCache.instances.empty': 'インスタンスがまだありません',
  'kvCache.detail.monitoring': 'モニタリング',
  'kvCache.detail.hitRate': 'ヒット率',
  'kvCache.detail.externalHitRate': '外部キャッシュヒット率',
  'kvCache.detail.usage': 'L1 キャッシュ使用量',
  'kvCache.detail.l2Usage': 'L2 キャッシュ使用量',
  'kvCache.detail.lookupTraffic': '照会トラフィック',
  'kvCache.detail.usageRatio': 'L1 使用率',
  'kvCache.detail.throughput': 'スループット',
  'kvCache.detail.noMetrics': 'メトリクスデータがありません',
  'kvCache.detail.metricsUnavailable': 'メトリクスを取得できません',
  'kvCache.detail.aggregated': '集計',
  'kvCache.detail.perInstance': 'インスタンス別',
  'kvCache.detail.hitTokens': 'ヒットしたトークン数',
  'kvCache.detail.hitTokens.tips':
    '選択期間中に共有キャッシュにヒットしたトークン数です。推論エンジンの報告値を表示します。',
  'kvCache.detail.queriedTokens': '照会したトークン数',
  'kvCache.detail.queriedTokens.tips':
    '選択期間中に共有キャッシュに照会したトークン数です。推論エンジンの報告値を表示します。',
  'kvCache.detail.hitRate.engineTips':
    '選択した期間内の、推論エンジン自身の外部キャッシュヒットカウンターに基づく値です。現在は vLLM のみ対応しており、その他のバックエンドは「-」と表示されます',
  'kvCache.detail.view': '表示',
  'kvCache.detail.modelInstances': '関連するモデルインスタンス'
};
