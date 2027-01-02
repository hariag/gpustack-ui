export default {
  'modelMonitoring.actualRunning': '実行中の構成',
  'modelMonitoring.pdNoRunningPlan':
    '現在、表示できる実行中の PD プランはありません。',
  'modelMonitoring.encoder.title': 'Encoder',
  'modelMonitoring.encoder.help':
    '選択期間中の Encoder の画像処理リクエストと各段階の所要時間を確認できます。パーセンタイルは段階ごとに個別に集計します。',
  'modelMonitoring.encoder.noMetrics':
    '選択した期間に利用可能な Encoder メトリクスがありません。',
  'modelMonitoring.metric.encoder_requests': 'エンコードリクエストレート',
  'modelMonitoring.metric.encoder_pending_requests':
    '処理待ちのエンコードリクエスト',
  'modelMonitoring.metric.encoder_queue_wait': 'Encoder キュー待ち時間',
  'modelMonitoring.metric.encoder_preprocess': '画像の前処理時間',
  'modelMonitoring.metric.encoder_forward': 'Encoder モデルの計算時間',
  'modelMonitoring.metric.encoder_transfer': 'Encoder → Prefill 転送時間',
  'modelMonitoring.metric.encoder_e2e': 'Encoder リクエストのレイテンシー',
  'modelMonitoring.metric.encoder_cache_hit_rate': '画像キャッシュヒット率',
  'modelMonitoring.pd.kvConductorResponsibility':
    'Prefill が発行する KV イベントをインデックスに登録します',
  'modelMonitoring.pd.routerInflight': '処理中のリクエスト',
  'modelMonitoring.pd.dpRank': 'DP ランク',
  'modelMonitoring.pd.routerLoad': '負荷スコア',
  'modelMonitoring.kvConductor.title': 'KV Conductor',
  'modelMonitoring.kvConductor.help':
    'ヘルス状態と Prefill の登録は最新のスナップショットに基づきます。インデックスの推移には選択した期間が適用されます。',
  'modelMonitoring.kvConductor.sampledAt': 'サンプル時刻',
  'modelMonitoring.kvConductor.registeredPrefills':
    '登録済み Prefill インスタンス数',
  'modelMonitoring.kvConductor.registeredDP': '登録済み DP ランク数',
  'modelMonitoring.kvConductor.indexBlocks': 'インデックス済み KV ブロック数',
  'modelMonitoring.kvConductor.status.stale': 'サンプルの有効期限切れ',
  'modelMonitoring.kvConductor.status.unavailable': 'サンプルを取得できません',
  'modelMonitoring.kvConductor.noInstances':
    'KV Conductor インスタンスがありません。',
  'modelMonitoring.kvConductor.indexHistory': 'KV インデックスのサイズ',
  'modelMonitoring.kvConductor.indexHistoryHelp':
    '各サンプル時刻にインデックスに登録されていた KV ブロック数です。集約ビューでは各 Conductor インスタンスの取得可能な値を合計します。',
  'modelMonitoring.kvConductor.publishers': 'Prefill パブリッシャー',
  'modelMonitoring.kvConductor.prefillInstance': 'Prefill インスタンス',
  'modelMonitoring.kvConductor.eventEndpoint': 'KV イベントエンドポイント',
  'modelMonitoring.kvConductor.registration': '登録状態',
  'modelMonitoring.kvConductor.registration.registered': '登録済み',
  'modelMonitoring.kvConductor.registration.unregistered': '未登録',
  'modelMonitoring.kvConductor.noPublishers':
    'Prefill パブリッシャーの情報がありません。',
  'modelMonitoring.pd.encoderResponsibility': '画像入力のエンコード',
  'modelMonitoring.latencyStatistics': 'レイテンシー統計',
  'modelMonitoring.latencyStatisticsHelp':
    '監視画面内のすべてのレイテンシーグラフとインスタンス別表示に適用します。統計量を 1 つ以上選択してください。Avg のみに対応するメトリクスは常に平均値を表示します。選択が影響するのはグラフと表の表示のみで、元データは変更されません。',
  'modelMonitoring.fixedAverageStatistics':
    'この指標は Avg のみに対応し、分位数を選んでも平均値を表示します。',
  'modelMonitoring.state.statistic_not_supported':
    'この指標は選択した統計量に対応していません。',
  'modelMonitoring.pd.requestTiming': 'リクエスト時間の比較',
  'modelMonitoring.pd.timingQueue': 'キュー待ち',
  'modelMonitoring.pd.timingPrefill': '入力処理（Prefill）',
  'modelMonitoring.pd.timingDecode': '出力生成（Decode）',
  'modelMonitoring.pd.timingRequest': 'ローカルリクエスト全体',
  'modelMonitoring.pd.timingHelp':
    '同じロールのキュー待ち時間、処理または生成にかかる時間、ローカルリクエスト全体の所要時間を同じ統計量で比較します。全体の所要時間はより広い区間を含みます。各系列の値を足したり、パーセンタイルの差から待ち時間を推定したりすることはできません。非対応の段階は表示せず、欠測値は 0 で補いません。',
  'modelMonitoring.pd.completionDuration': 'KV 転送完了時間',
  'modelMonitoring.pd.completionHelp':
    'コネクターが転送を開始してから完了を報告するまでの時間です。転送の投入とバックエンドの待ち時間を含み、ネットワークのみの所要時間やクライアント側の TTFT とは異なります。NIXL は Decode 側、vLLM Mooncake は Prefill 側の値を使用します。',
  'modelMonitoring.pd.sglangCompletionHelp':
    'Prefill 側のコネクターが報告した転送段階の所要時間です。Decode 側の Bootstrap ハンドシェイク時間では代用しません。コネクターからの転送情報が必要で、サンプルがない場合も所要時間が 0 とは限りません。',
  'modelMonitoring.pd.transferThroughput': 'KV 転送スループット',
  'modelMonitoring.pd.transferThroughputHelp':
    '完了が報告された転送バイト数を実際の経過時間で割った値です。区間の値は選択期間の平均です。個々の転送速度の分布や NIC 使用率とは異なります。vLLM NIXL は Decode 側、vLLM Mooncake と SGLang は Prefill 側の値を使用します。転送イベントとユーザーリクエストは 1 対 1 に対応するとは限りません。',
  'modelMonitoring.pd.handoffBacklog': '引き渡し待機リクエスト',
  'modelMonitoring.pd.transferFailures': '転送失敗',
  'modelMonitoring.pd.bootstrapFailures': 'ハンドシェイク失敗',
  'modelMonitoring.pd.expiredKV': '期限切れ KV',
  'modelMonitoring.pd.eventUnit': '件',
  'modelMonitoring.pd.eventsHelp':
    '選択期間中のカウンター増分の推定値です。リセットを考慮するため、小数になる場合があります。ロール別、インスタンス別に表示し、失敗リクエストの総数として合算しません。欠測値は 0 で表示しません。NIXL の転送失敗に含まれている可能性があるハンドシェイクや通知の失敗は二重計上しません。',
  'modelMonitoring.histogramBoundsHelp':
    '「>」はパーセンタイルが元のヒストグラムの計測範囲を超え、表示値より大きいことだけが分かることを示します。範囲外の点を正確な値としてグラフには描画しません。',
  'modelMonitoring.state.histogram_quantile_out_of_range':
    'パーセンタイルが計測範囲を超えているため、正確な曲線は表示できません。',
  'modelMonitoring.state.histogram_bounds_unavailable':
    '一部のパーセンタイルの計測範囲を確認できませんでした。もう一度照会してください。',
  'modelMonitoring.state.histogram_first_bucket_unresolved':
    'パーセンタイルがヒストグラムの最初のバケットに含まれるため、正確な曲線は表示できません。',

  'modelMonitoring.state.no_gateway_samples':
    '選択期間にゲートウェイのリクエストサンプルがありません。',
  'modelMonitoring.state.gateway_bypassed':
    '今回はインスタンスまたは PD Router に直接接続したため、TokenFlash ゲートウェイを経由していません。',
  'modelMonitoring.observationNotes': '観測の説明',
  'modelMonitoring.observationUnsupported': '未対応',
  'modelMonitoring.observationNotApplicable': '対象外',

  'modelMonitoring.summaryUnavailable': 'サマリーを利用できません',
  'modelMonitoring.valuesHelp':
    '「—」は有効な観測がないことを示し、0 は実測値です。レイテンシーの算出にはリクエストサンプルが必要です。',

  'modelMonitoring.legendValuesHelp':
    '凡例の右側には各系列の最後の有効なサンプル値を表示します。パフォーマンスサマリーは各項目のヘルプに記載された基準と範囲で集計します。',
  'modelMonitoring.jumpTo': '移動',
  'modelMonitoring.badge.avg': '平均',
  'modelMonitoring.badge.current': '現在',
  'modelMonitoring.badge.selectedEnd': '終了',
  'modelMonitoring.metric.total_tokens': '総トークン数',
  'modelMonitoring.tokenTotalDefinition':
    '総トークン数 = 入力トークン数 + 出力トークン数。欠測値は空欄のままです。',
  'modelMonitoring.usedMemory': '使用中',
  'modelMonitoring.loadedRevisions': '最新の {count} 件のリビジョンを表示中',
  'modelMonitoring.sectionNavigation': '監視セクションのナビゲーション',
  'modelMonitoring.sectionVisibility': 'セクションの展開と折りたたみ',
  'modelMonitoring.observedBy': '観測元ルーター',
  'modelMonitoring.latestValidSample': '最後の有効サンプル',
  'modelMonitoring.sampleCount': 'サンプル数',
  'modelMonitoring.seriesLegend': '凡例',
  'modelMonitoring.deploymentOverview': 'デプロイ概要',
  'modelMonitoring.modelRoute': 'モデルルート',
  'modelMonitoring.modelRoutes': 'モデルルート',
  'modelMonitoring.primaryRoute': 'プライマリルート',
  'modelMonitoring.loraRoute': 'LoRA',
  'modelMonitoring.manageRoutes': 'ルートを管理',
  'modelMonitoring.viewAllRoutes': '全 {count} 件のルートを表示',
  'modelMonitoring.metadataUnavailable': '利用不可',
  'modelMonitoring.configurationRevision': '最新の設定リビジョン',
  'modelMonitoring.revisionCreated': 'リビジョン作成日時',
  'modelMonitoring.instanceCount': 'インスタンス {count} 件',
  'modelMonitoring.clusterFallback': 'クラスター #{id}',
  'modelMonitoring.hostFollowsGPU': '選択した GPU が属するノードに連動',
  'modelMonitoring.viewMode': '表示',
  'modelMonitoring.clearInstances':
    'インスタンスフィルターを解除してすべて表示',
  'modelMonitoring.refreshInterval': '60 秒ごとに自動更新',
  'modelMonitoring.chip': 'チップ',
  'modelMonitoring.viewRelatedInstances': '関連インスタンスを表示',
  'modelMonitoring.noGPUAllocated': '割り当てられた GPU なし',
  'modelMonitoring.resourceVisibilityUnavailable':
    '関連する GPU リソースが表示できないか、まだ報告されていません',
  'modelMonitoring.modelAndBackend': 'モデルとバックエンド',
  'modelMonitoring.deploymentScheduling': 'デプロイとスケジューリング',
  'modelMonitoring.cacheEngineParameters': 'キャッシュとエンジンパラメーター',
  'modelMonitoring.revisionCapabilities': 'バージョン情報',
  'modelMonitoring.viewYaml': 'YAML を表示',
  'modelMonitoring.repository': 'モデルリポジトリ',
  'modelMonitoring.deploymentMode': 'デプロイモード',
  'modelMonitoring.standardReplicas': '標準レプリカ',
  'modelMonitoring.desiredInstances': '目標インスタンス数',
  'modelMonitoring.autoRestart': '自動再起動',
  'modelMonitoring.requestPriorityMode': 'リクエスト優先度の適用',
  'modelMonitoring.placementStrategy': '配置ポリシー',
  'modelMonitoring.gpuPerInstance': 'GPU / インスタンス',
  'modelMonitoring.cacheConfiguration': 'キャッシュ設定',
  'modelMonitoring.metricCapabilities': '観測されたメトリクスの対応状況',
  'modelMonitoring.statisticsHelp': '統計の説明',
  'modelMonitoring.statisticsExplanation':
    'Avg は選択期間内の有効なサンプルの平均値です。P50、P95、P99 は、それぞれサンプルの約 50%、95%、99% がその時間以内に処理されたことを示します。ヒストグラムから推定するため、精度はバケットの境界に依存します。統計欄は選択期間全体を対象とし、折れ線グラフの各点にはより短い集計期間を使用します。複数のインスタンスのパーセンタイルを単純に平均したり、異なる段階のパーセンタイルを合算したりすることはできません。',
  'modelMonitoring.instanceLatencyStatistics':
    '全インスタンスの Avg / P50 / P95 / P99 をまとめて表示します。凡例をクリックして特定の系列に絞り込めます。',
  'modelMonitoring.showAllSeries': 'すべての曲線を復元',
  'modelMonitoring.selectedSeriesNoSamples':
    '選択した系列に有効なサンプルがありません。',
  'modelMonitoring.legendInteractionHelp':
    '凡例項目をクリックするとその曲線のみを表示します。もう一度クリックするか、グラフ右上のリセットボタンですべて復元できます。',
  'modelMonitoring.chartInteractionHelp': 'グラフの操作',
  'modelMonitoring.legendMultiSelectionHelp':
    'Shift キーを押しながら凡例をクリックすると、系列ごとに表示と非表示を切り替えられます。Ctrl キーまたは ⌘ キーも使用できます。',
  'modelMonitoring.chartInspectionHelp':
    'グラフ上にポインターを置くと値が表示されます。フォーカスを合わせて ← / → キーで時点を移動し、Esc キーでツールチップを閉じます。「表」で全サンプルを確認できます。',
  'modelMonitoring.moreSeries':
    '他 {count} 件の系列があります。すべての値は凡例または表を確認してください。',
  'modelMonitoring.allDevicesHistoryRequiresBackend':
    'このバックエンドは全デバイスの履歴を提供していないため、返却された系列のみを表示しています。',
  'modelMonitoring.outputThroughput': '出力トークンスループット',
  'modelMonitoring.cacheScope': 'モデル単位 · 共有サービスの合計ではありません',
  'modelMonitoring.notUpstreamHealth': '上流のヘルス状態ではありません',
  'modelMonitoring.close': '閉じる',
  'modelMonitoring.pdQueues': 'P / D スケジューリングキュー',
  'modelMonitoring.pdKVUsage': 'P / D エンジン KV 使用率',
  'modelMonitoring.separateRoleQueues':
    'ロール別の観測値です。一意のリクエスト数として合算しないでください',
  'modelMonitoring.separateRoleKV':
    'ロール / インスタンス別表示 · パーセンテージを合算しないでください',
  'modelMonitoring.viewInGrafana': 'Grafana で表示',
  'modelMonitoring.pdGrafanaScope':
    'PD Grafana は選択したインスタンスに対応するロールを表示します。単一インスタンス単位では分離されません。',
  'modelMonitoring.state.partial_metric_data':
    '一部のメトリクスの観測が制限されています。利用可能なデータは保持しています。',
  'modelMonitoring.state.incompatible_histogram_buckets':
    'ヒストグラムのバケットに互換性がないため、一部のパーセンタイルを表示できません。その他の有効な統計値は保持しています。',
  'modelMonitoring.state.partial_source_observations':
    '一部のデータソースで観測値が欠けているため、該当する統計値は現在利用できません。',

  'modelMonitoring.runtimeHistory':
    '選択期間における現在のインスタンスの検証済みソース履歴です。削除されたインスタンスは含まれません。',
  'modelMonitoring.viewGPUTrends': 'GPU トレンドを表示',
  'modelMonitoring.deployments': 'モデルのデプロイ',
  'modelMonitoring.deployment': 'デプロイ',
  'modelMonitoring.deploymentUnavailable':
    'デプロイが存在しないか、アクセス権がありません',
  'modelMonitoring.switchDeploymentFailed':
    '選択したデプロイを開けませんでした。',
  'modelMonitoring.overview': '概要',
  'modelMonitoring.monitoring': 'モニタリング',
  'modelMonitoring.instances': 'インスタンス',
  'modelMonitoring.gpuAssignment': 'GPU {gpus} 基 · ノード {workers} 台',
  'modelMonitoring.cacheUnspecified': '構成情報なし',
  'modelMonitoring.gpuResources': 'GPU リソース',
  'modelMonitoring.configuration': '設定',
  'modelMonitoring.viewDetails': '詳細を表示',
  'modelMonitoring.viewResources': 'GPU リソースを表示',
  'modelMonitoring.viewMonitoring': '監視画面全体を表示',
  'modelMonitoring.performance': 'パフォーマンスサマリー',
  'modelMonitoring.window': '時間範囲',
  'modelMonitoring.instance': 'インスタンス',
  'modelMonitoring.allInstances': 'すべてのインスタンス',
  'modelMonitoring.role': 'ロール',
  'modelMonitoring.allRoles': 'すべてのロール',
  'modelMonitoring.aggregate': '集約',
  'modelMonitoring.byInstance': 'インスタンス別',
  'modelMonitoring.lastRefreshed': '最終更新',
  'modelMonitoring.lastSuccess': '最後に更新に成功した時刻',
  'modelMonitoring.refresh': '更新',
  'modelMonitoring.device': 'GPU デバイス',
  'modelMonitoring.scope': '範囲',
  'modelMonitoring.source': 'ソース',
  'modelMonitoring.launchImage': '起動イメージ',
  'modelMonitoring.backend': '推論バックエンド',
  'modelMonitoring.backendAvailability': 'バックエンドの可用性',
  'modelMonitoring.deepLinkAvailability':
    '現在、DeepLink 用のプリフィル／デコード分離デプロイのレシピは組み込まれていません。設定を保存しただけでは、推論、KV キャッシュを考慮したルーティング、LMCache の動作は検証されません。',
  'modelMonitoring.cluster': 'クラスター',
  'modelMonitoring.deploymentCluster': '所属クラスター',
  'modelMonitoring.readyInstances': '準備完了インスタンス',
  'modelMonitoring.modelSource': 'モデルの取得元',
  'modelMonitoring.created': '作成日時',
  'modelMonitoring.access': 'アクセスポリシー',
  'modelMonitoring.status': 'ステータス',
  'modelMonitoring.current': '現在のサンプル',
  'modelMonitoring.windowP99': '選択期間の P99',
  'modelMonitoring.windowAverage': '選択期間の平均',
  'modelMonitoring.definition': 'メトリクスの説明',
  'modelMonitoring.table': '表',
  'modelMonitoring.chart': 'グラフ',
  'modelMonitoring.time': '時刻',
  'modelMonitoring.partial': '一部のインスタンスのみ観測',
  'modelMonitoring.intervalStats': '選択期間全体の Avg / P50 / P95 / P99',
  'modelMonitoring.summaryScope': '期間サマリーの範囲',
  'modelMonitoring.allSeriesTable': '表にはすべての系列が含まれます',
  'modelMonitoring.keyboardChart':
    '時系列グラフです。左右の矢印キーで値を確認し、Home / End キーで先頭または末尾に移動できます。表ですべての値を確認できます。',
  'modelMonitoring.engineScope':
    'エンジンの観測値 · 選択したインスタンスが対象',
  'modelMonitoring.sharedHardware':
    '共有物理リソース · モデル専用の消費量ではありません',
  'modelMonitoring.hardwareHistory':
    '現在アクセスが許可されているデバイスについて、現在の割り当て先での履歴のみを表示します。過去のすべての配置履歴を示すものではありません。',
  'modelMonitoring.physicalGPU': '物理 GPU（共有）',
  'modelMonitoring.partition': 'GPU パーティション',
  'modelMonitoring.history': '履歴',
  'modelMonitoring.historyAvailable': '履歴あり',
  'modelMonitoring.historyUnavailable':
    '履歴が未収集か、デバイスの識別子が未確認です',
  'modelMonitoring.reportedAt': 'ノードの最終報告',
  'modelMonitoring.selectedDeviceHistory': '選択したデバイスの履歴',
  'modelMonitoring.totalMemory': '合計',
  'modelMonitoring.resourceInventory': '関連デバイス一覧',
  'modelMonitoring.currentScope': '現在の範囲',
  'modelMonitoring.stale':
    '更新に失敗しました。この範囲の前回成功時のデータを保持しているため、値は古くなっています。',
  'modelMonitoring.requestError':
    'メトリクスを更新できませんでした。範囲を変更せずに再試行してください。',
  'modelMonitoring.localLatency':
    '選択したロールのエンジンが記録した値であり、クライアントから見た全体のレイテンシーではありません。',
  'modelMonitoring.pdTokens':
    '入力トークンは Prefill、出力トークンは Decode から取得します。ロール間で重複加算しません。',
  'modelMonitoring.roleQueues': 'ロール内のキュー · グループ既定は Decode',
  'modelMonitoring.requestQueues': '実行中・待機中リクエスト',
  'modelMonitoring.tokenThroughput': 'トークンスループット',
  'modelMonitoring.trendStatistic': 'レイテンシーグラフの統計量',
  'modelMonitoring.intervalVsTrend':
    '統計欄では選択期間全体を使用し、グラフの各点では次の短いレート集計期間を使用します：',
  'modelMonitoring.generationView': '生成レイテンシー指標',
  'modelMonitoring.phaseNote':
    '各段階の P99 は異なるリクエストに由来する場合があるため、合算しても全体レイテンシーの P99 にはなりません。下の「エンジン内リクエストレイテンシー」グラフを確認してください。',
  'modelMonitoring.pdNote':
    'PD デプロイでは、入力トークンは Prefill から、出力トークンと生成レイテンシーは Decode から取得します。ロールごとのエンジンの観測値は、クライアントから見たリクエスト全体の所要時間とは異なります。リクエスト数は既定で Decode の値を表示します。ロールを切り替えて確認できます。',
  'modelMonitoring.handoffScope':
    'Decode 側の引き継ぎ観測 · リクエスト全体のレイテンシーではありません',
  'modelMonitoring.bootstrap': 'KV Bootstrap ハンドシェイク時間',
  'modelMonitoring.routerMembers': 'Router 上流メンバー状態',
  'modelMonitoring.routerHealth': 'Router が観測したヘルス状態',
  'modelMonitoring.healthy': '正常',
  'modelMonitoring.unhealthy': '異常',
  'modelMonitoring.removed': '削除済み',
  'modelMonitoring.unknown': '不明',
  'modelMonitoring.unresolvedMember': '上流の識別子が未確認',
  'modelMonitoring.ready': '準備完了',
  'modelMonitoring.deploymentTotal': 'デプロイ全体のロール準備状態',
  'modelMonitoring.expandAll': 'すべて展開',
  'modelMonitoring.collapseAll': 'すべて折りたたむ',
  'modelMonitoring.historyScope':
    'エンジンの履歴には、サーバーが許可したデータソースと実行世代のみが含まれます。',
  'modelMonitoring.draining': 'ドレイン中',
  'modelMonitoring.inference': '推論',
  'modelMonitoring.restartCount': '再起動回数',
  'modelMonitoring.actions': '操作',
  'modelMonitoring.logs': 'ログ',
  'modelMonitoring.engineParameters': 'エンジンパラメーター',
  'modelMonitoring.roleConfiguration': 'ロール設定',
  'modelMonitoring.roleDependencies': '依存先ロール',
  'modelMonitoring.inherited': '継承',
  'modelMonitoring.revealSecretValue': '{key} の値を表示',
  'modelMonitoring.hideSecretValue': '{key} の値を非表示',
  'modelMonitoring.section.llm': 'LLM パフォーマンス',
  'modelMonitoring.section.stages': 'リクエストと段階別レイテンシー',
  'modelMonitoring.section.cache': 'エンジンキャッシュ',
  'modelMonitoring.section.pd': 'PD 診断',
  'modelMonitoring.section.gpu': 'GPU モニタリング',
  'modelMonitoring.section.host': 'ホストモニタリング',
  'modelMonitoring.metric.ttft': '最初のトークンまでの時間 · TTFT',
  'modelMonitoring.metric.tpot': '出力トークンあたりの生成時間 · TPOT',
  'modelMonitoring.metric.itl': '出力トークン間隔 · ITL',
  'modelMonitoring.metric.e2e': 'エンジン内リクエストレイテンシー',
  'modelMonitoring.metric.queue': 'キュー待ち時間',
  'modelMonitoring.metric.prefill': 'プリフィル時間',
  'modelMonitoring.metric.decode': 'デコード時間',
  'modelMonitoring.metric.input_tokens': '入力トークン',
  'modelMonitoring.metric.output_tokens': '出力トークン',
  'modelMonitoring.metric.running_requests': '実行中リクエスト',
  'modelMonitoring.metric.waiting_requests': '待機中リクエスト',
  'modelMonitoring.metric.kv_usage': 'KV キャッシュ使用率',
  'modelMonitoring.metric.kvMaximum': 'エンジンの最大 KV 使用率',
  'modelMonitoring.metric.prefix_cache_hit_rate':
    'エンジン内のプレフィックスキャッシュヒット率',
  'modelMonitoring.metric.external_cache_hit_rate': '外部キャッシュヒット率',
  'modelMonitoring.metric.pd_kv_transfer': 'KV 転送時間',
  'modelMonitoring.metric.gpu_utilization': 'GPU 使用率',
  'modelMonitoring.metric.gpu_memory_used': 'GPU メモリ使用量 / 総容量',
  'modelMonitoring.metric.gpu_memory_total': 'GPU メモリ総容量',
  'modelMonitoring.metric.gpu_power': 'GPU 消費電力',
  'modelMonitoring.metric.gpu_temperature': 'GPU 温度',
  'modelMonitoring.metric.host_cpu': 'ホスト CPU 使用率',
  'modelMonitoring.metric.host_memory_used': 'ホストメモリ使用量 / 総容量',
  'modelMonitoring.metric.host_memory_total': 'ホストメモリ総容量',
  'modelMonitoring.help.ttft':
    'リクエストがエンジンに到達してから最初の出力トークンを返すまでの時間です。概要には選択期間の P99 を表示します。',
  'modelMonitoring.help.tpot':
    'リクエストごとに、最初のトークンを除いた出力トークン 1 個あたりの平均生成時間を求めます。概要にはそのリクエスト別平均値の P99 を表示します。',
  'modelMonitoring.help.itl':
    'エンジンの連続する出力イベント間隔です。バッチや投機的デコード時の定義はエンジンに従い、リクエスト平均 TPOT とは異なります。概要は選択期間の P99 を表示します。',
  'modelMonitoring.state.available': '利用可能',
  'modelMonitoring.state.no_data': 'データなし',
  'modelMonitoring.state.no_observations': 'リクエストサンプルなし',
  'modelMonitoring.state.unsupported': 'このメトリクスは提供されていません。',
  'modelMonitoring.state.not_applicable':
    '選択したロールまたは範囲には適用されません。',
  'modelMonitoring.runtime.unavailable':
    '推論の性能指標を取得できません。再試行するか、監視サービスを確認してください。',
  'modelMonitoring.state.query_error': 'このメトリクスを取得できませんでした。',
  'modelMonitoring.state.restricted':
    'これらの観測データへのアクセス権がありません。',
  'modelMonitoring.state.stale': '観測データが古くなっています。',
  'modelMonitoring.state.prometheus_unavailable':
    'Prometheus が利用できないか、設定されていません。',
  'modelMonitoring.state.query_failed':
    'このメトリクスを取得できませんでした。',
  'modelMonitoring.state.insufficient_phase_rate_window':
    '選択期間内のサンプルが不足しているため、移動ウィンドウの指標を計算できません',
  'modelMonitoring.state.no_samples': 'データなし',
  'modelMonitoring.state.zero_observations': 'リクエストサンプルなし',
  'modelMonitoring.state.role_not_applicable':
    'このメトリクスは選択したロールには適用されません。',
  'modelMonitoring.state.metric_not_provided':
    '現在のエンジンまたはエクスポーターはこのメトリクスを提供していません。',
  'modelMonitoring.state.source_identity_unresolved':
    '観測ソースの識別子を確認できませんでした。',
  'modelMonitoring.state.device_identity_unresolved':
    'デバイスの識別子を確認できないため、履歴を利用できません。',
  'modelMonitoring.state.resource_not_visible':
    '関連リソースの観測は制限されています。',
  'modelMonitoring.state.legacy_history_unavailable':
    'このデバイスでは安定した識別子に基づく履歴を利用できません。',
  'modelMonitoring.customTimeRange': 'カスタム時間範囲',
  'modelMonitoring.customRangeRequiresBackend':
    'カスタム時間範囲を使用するにはバックエンドを更新してください',
  'modelMonitoring.queryRangeLimit': 'クエリ範囲：{minimum}〜{maximum}',
  'modelMonitoring.retentionConfiguredTime': 'Prometheus 保持期間：{duration}',
  'modelMonitoring.retentionUnknown': '保持期間不明',
  'modelMonitoring.retentionSizeBased': 'ストレージ容量による制限あり',
  'modelMonitoring.retentionNotGuarantee':
    '保持期間が設定されていても、選択したモデルのサンプルがその全期間に存在するとは限りません。また、照会可能な最も古い時刻を示すものでもありません。',
  'modelMonitoring.rangeCapabilityStale': '最後に正常に読み取られた設定',
  'modelMonitoring.applyTimeRange': '時間範囲を適用',
  'modelMonitoring.rangeStart': '開始時刻',
  'modelMonitoring.rangeEnd': '終了時刻',
  'modelMonitoring.fixedRangeRefresh':
    '更新すると、同じ固定期間のデータを再取得します。開始時刻と終了時刻は現在時刻に合わせて移動しません。',
  'modelMonitoring.historicalScopeNote':
    'トレンドと統計は選択期間を使用します。デプロイ状態とリソーススナップショットは最新の報告のまま表示されます。',
  'modelMonitoring.timeRangeError.missing':
    '開始時刻と終了時刻の両方を選択してください。',
  'modelMonitoring.timeRangeError.invalid':
    '開始時刻は終了時刻より前に指定してください。',
  'modelMonitoring.timeRangeError.future':
    '終了時刻に未来の日時は指定できません。',
  'modelMonitoring.timeRangeError.tooShort':
    '{minimum} 以上を選択してください。',
  'modelMonitoring.timeRangeError.tooLong':
    '{maximum} 以下を選択してください。',
  'modelMonitoring.selectedEnd': '選択した終了時刻',
  'modelMonitoring.liveResourceSnapshot':
    'リソース一覧には最新の報告時点のスナップショットを表示します。過去の期間を選択しても、その時点の状態には切り替わりません。',
  'modelMonitoring.originalTime': '元の時刻',
  'modelMonitoring.segmentLoad': '目標負荷',
  'modelMonitoring.segmentMeasurement': '測定点',
  'modelMonitoring.segmentProgress':
    '所要時間 {seconds} 秒 · 段階の進捗 {progress}%',
  'modelMonitoring.pd.scopeHelp':
    'P と D はロールごとに観測します。サービスの入口、エンジン内部、コネクターでは計測の開始点と終了点が異なります。',
  'modelMonitoring.pd.performance': 'サービス品質とロールプール',
  'modelMonitoring.pd.serviceExperience': 'サービス入口での観測',
  'modelMonitoring.pd.ingressTTFT': 'サービスの初回トークン到達時間',
  'modelMonitoring.pd.ingressE2E': 'サービスのリクエスト所要時間',
  'modelMonitoring.pd.ingressUnavailable':
    'サービス入口での計測データはまだありません。エンジン内部のレイテンシーで代用しません。',
  'modelMonitoring.pd.ingressHelp':
    'ゲートウェイの入口での観測値で、エンジン内部やベンチマーククライアントでの計測とは独立しています。現在 Higress は累計時間とリクエスト数のみを提供するため、Avg のみ表示でき、P50/P95/P99 の分布はありません。デプロイとゲートウェイ経由のベンチマークのグラフには、選択期間中に対象デプロイがゲートウェイ経由で受けた全トラフィックを表示します。他のリクエストを含む場合があり、P/D のロール別には分けられません。',
  'modelMonitoring.pd.rolePools': 'P/D の稼働状況の比較',
  'modelMonitoring.pd.poolHelp':
    'Router のリクエストレート、P の入力スループット、D の出力スループットから稼働状況を確認し、各ロールのキュー、レイテンシー、KV と照合します。レイテンシーには全体で選択した統計量を適用し、P/D のリクエスト数やパーセンタイルは合算しません。',
  'modelMonitoring.pd.poolView': 'ロールプール表示',
  'modelMonitoring.pd.inputThroughput': '入力スループット',
  'modelMonitoring.pd.outputThroughput': '出力スループット',
  'modelMonitoring.pd.input': 'Prefill · 入力スループット',
  'modelMonitoring.pd.output': 'Decode · 出力スループット',
  'modelMonitoring.pd.pWaiting': 'Prefill · 待機リクエスト',
  'modelMonitoring.pd.dWaiting': 'Decode · 待機リクエスト',
  'modelMonitoring.pd.queuesHelp':
    'このロールで実行中または待機中のリクエストのみを集計します。同じユーザーリクエストが P と D に順に現れる場合があるため、両方のプールを合算してクライアントの同時実行数とすることはできません。',
  'modelMonitoring.pd.kvHelp':
    '各線はエンジン内の個別の KV プールを表します。平均値では容量上限に達したエンジンを見落とす可能性があるため、使用率が最も高いプールを確認してください。P と D の使用率は合算しません。',
  'modelMonitoring.pd.roleDetails': 'キャッシュ観測',
  'modelMonitoring.pd.prefixHelp':
    'エンジン内プレフィックスキャッシュの検索とヒットです。リモート KV 転送成功率ではありません。',
  'modelMonitoring.pd.poolCurrent': 'ロールごとの現在のローカルサンプル',
  'modelMonitoring.pd.rolePoolHelp':
    '準備完了数はデプロイの状態から取得します。Router でのメンバーのヘルス状態は別に観測します。',
  'modelMonitoring.pd.roleResponsibilities': '主な役割',
  'modelMonitoring.pd.roleResources': '関連リソース',
  'modelMonitoring.pd.prefillResponsibility': '入力処理と KV 生成',
  'modelMonitoring.pd.decodeResponsibility': 'KV 受信とトークン生成',
  'modelMonitoring.pd.routerResponsibility': 'ルーティングとリクエスト転送',
  'modelMonitoring.pd.handoff': 'KV 引き継ぎ',
  'modelMonitoring.pd.handoffHelp':
    'PD モードにより、コネクターで観測する段階が異なります。計測区間が重なる場合があるため、各所要時間は個別に確認し、合算して TTFT として扱わないでください。',
  'modelMonitoring.pd.bootstrap': 'Bootstrap ハンドシェイク時間',
  'modelMonitoring.pd.allocation': 'KV 受信用割当時間',
  'modelMonitoring.pd.bootstrapQueue': 'Bootstrap 待機リクエスト',
  'modelMonitoring.pd.inflightQueue': '引き継ぎ処理中リクエスト',
  'modelMonitoring.pd.preallocQueue': '事前割当待機リクエスト',
  'modelMonitoring.pd.handoffQueueHelp':
    'コネクターのライフサイクルに固有のキューで、通常のエンジン待機リクエストとは別に扱います。同じリクエストが複数のキューを通る場合があるため、合計値を一意のユーザーリクエスト数とはみなしません。',
  'modelMonitoring.pd.routerRequests': 'Router · リクエストレート',
  'modelMonitoring.pd.requestRate': 'リクエストレート',
  'modelMonitoring.pd.routerRequestHelp':
    'Router の観測値です。P と D のリクエスト件数は加算しません。',
  'modelMonitoring.pd.routerDuration': '観測された転送時間',
  'modelMonitoring.pd.routerDurationHelp':
    'Router が報告するリクエストの所要時間には、上流での処理時間が含まれる場合があります。経路選択だけにかかった時間とは異なり、エンジンのレイテンシーと単純に合算できません。',
  'modelMonitoring.pd.tokenHelp':
    '入力トークンは P、生成トークンは D から取得します。エンジン処理量で、クライアントの有効スループットではありません。',
  'modelMonitoring.pd.transferDuration': 'KV 転送時間',
  'modelMonitoring.pd.transferPost': 'KV 転送投入時間',
  'modelMonitoring.pd.transferQueue': 'KV 転送待機リクエスト',
  'modelMonitoring.pd.transferSize': 'KV 転送量',
  'modelMonitoring.pd.transferSpeed': 'KV 転送の観測速度',
  'modelMonitoring.pd.tpotHelp':
    'D 側で完了したリクエストごとに、最初のトークンを除いた出力トークン 1 個あたりの平均所要時間を示します。継続的な生成速度の指標であり、デコード段階全体の所要時間とは異なります。集計表示とインスタンス別表示の両方に全体で選択した統計量を適用し、パーセンタイルの平均や合算は行いません。',
  'modelMonitoring.pd.itlHelp':
    'Decode エンジンの連続する出力イベント間隔です。バッチ出力の定義はエンジンに従い、生成の揺らぎや停止を確認します。クライアントでの出力間隔やリクエスト平均 TPOT とは異なります。',
  'modelMonitoring.pd.externalCacheHelp':
    'このロールのエンジンが報告する外部キャッシュの照会とヒットです。ローカルのプレフィックスキャッシュのヒットや KV コネクターの転送成功率とは異なります。',
  'modelMonitoring.trendStatisticsExplanation':
    'Avg は有効なリクエストサンプルの平均所要時間です。P50、P95、P99 はヒストグラムのバケットから推定したレイテンシーのパーセンタイルです。グラフの各点は移動ウィンドウで集計した値で、実行全体やベンチマークの各段階の統計とは異なります。異なるインスタンスのパーセンタイルは単純に平均したり合算したりできません。',
  'modelMonitoring.trendWindow': 'グラフの移動ウィンドウ：',
  'modelMonitoring.pd.roleInstances': 'ロールとインスタンス',
  'modelMonitoring.pd.engineObservation': 'エンジン内の観測',
  'modelMonitoring.pd.routerObservation': 'Router の観測',
  'modelMonitoring.pd.connectorObservation': 'コネクターの観測',
  'modelMonitoring.pd.serviceObservation': 'サービス入口での観測'
};
