export default {
  'dashboard.cards.allDeployments': 'すべてのデプロイ',
  'dashboard.cards.topUsage': '使用量ランキング',
  'dashboard.cards.apiKeys': 'API キー',
  'dashboard.cards.topology': 'リソーストポロジー',
  'dashboard.cards.utilization': ' 使用率',
  'dashboard.cards.load': '現在のシステム負荷',
  'dashboard.cards.noUsage': '選択した期間に使用記録はありません',
  'dashboard.cards.daily': '期間中の 1 日平均',
  'dashboard.cards.trends': '使用量の推移',
  'dashboard.cards.overview': '運用概要',
  'dashboard.cards.compute': '計算リソース監視',
  'dashboard.cards.byModel': 'モデル別の使用量',
  'dashboard.cards.noModels': 'この範囲ではモデル別の使用量を取得できません',
  'dashboard.cards.noUsers': 'この範囲にユーザー別の使用明細はありません',

  'dashboard.overview.tokensHelp':
    '入力トークン（キャッシュ済みの入力を含む）と出力トークンの合計です。キャッシュ済みの入力は 1 回だけ計上します。',
  'dashboard.overview.requestsHelp':
    '使用量レポートに記録されたリクエスト数です。ゲートウェイの全受信件数とは異なり、request_id による重複排除は行いません。',
  'dashboard.overview.todayHelp':
    '現在の絞り込み条件で、現地時間の本日 0 時から集計時点までの使用量を示します。',
  'dashboard.overview.uncachedHelp':
    '入力トークンの総数からキャッシュ済み入力トークン数を引いた値です。',
  'dashboard.overview.cachedHelp':
    '入力のうちキャッシュ済みの部分です。入力トークン数と総トークン数にすでに含まれています。',
  'dashboard.overview.outputHelp': 'モデルが生成した出力トークンです。',
  'dashboard.overview.averageQpsHelp':
    '選択期間のリクエスト数を経過秒数で割ります。本日の残り時間は含みません。',
  'dashboard.overview.averageActivityHelp':
    '時間区間ごとのユニークユーザー数の算術平均です。利用のない区間と集計中の現在の区間も含みます。',
  'dashboard.overview.bucketActivityHelp':
    'この時間区間に利用実績があるユーザーを ID ごとに 1 人として数えます。ログイン数や登録者数とは異なります。',
  'dashboard.overview.modelHelp':
    '使用量ページと同じくルート別に集計した上位 10 件とその他。ルートのない過去の使用量は Untracked と表示します。',
  'dashboard.overview.rankingHelp':
    '選択期間の指標順ランキング。割合の分母は期間全体の合計です。',
  'dashboard.overview.deploymentsHelp':
    '選択期間のトークン使用量が多い順に、稼働中のデプロイを最大 10 件表示します。補助的な並べ替えには累計使用量を使います。リソースとレプリカ数はデプロイ全体の値です。',
  'dashboard.overview.resourceHelp':
    'モデルインスタンスで宣言された割り当て量の合計。リアルタイム使用率ではありません。',
  'dashboard.overview.replicasHelp':
    'モデルインスタンス数。準備完了レプリカ数ではありません。外部モデルは N/A です。',
  'dashboard.overview.deploymentPeriodTokensHelp':
    '現在の絞り込み条件と選択期間に該当する、このデプロイの入出力トークンの合計です。ローカルデプロイは ID ごとに集計し、削除済みの同名デプロイの使用量は含めません。',
  'dashboard.overview.deploymentTokensHelp':
    '現在の絞り込み条件に該当する、このデプロイの入出力トークンの累計です。期間の選択には影響されません。',
  'dashboard.overview.unchanged': '変化なし',
  'dashboard.overview.period.24h': '過去 24 時間',
  'dashboard.overview.period.7d': '過去 7 日間',
  'dashboard.overview.period.30d': '過去 30 日間',
  'dashboard.overview.comparedWith.24h': 'その前の 24 時間比',
  'dashboard.overview.comparedWith.7d': 'その前の 7 日間比',
  'dashboard.overview.comparedWith.30d': 'その前の 30 日間比',
  'dashboard.overview.tokens': 'トークン使用量',
  'dashboard.overview.requests': '総リクエスト数',
  'dashboard.overview.activeUsers': 'アクティブユーザー',
  'dashboard.overview.cacheShare': 'キャッシュ入力比率',
  'dashboard.overview.today': '今日',
  'dashboard.overview.lifetime': '累計',
  'dashboard.overview.lifetimeHelp':
    '現在の絞り込み条件に該当するすべての使用量です。本日と選択期間の使用量を含みます。',
  'dashboard.overview.activeHelp': '選択期間内の重複を除いたユーザー数',
  'dashboard.overview.cacheHelp': 'キャッシュ入力 / すべての入力トークン',
  'dashboard.overview.comparisonHelp':
    '選択した期間と同じ長さだけさかのぼり、同じ時間帯の数値と比較します。',
  'dashboard.overview.cacheComparisonHelp':
    '選択した期間と同じ長さだけさかのぼり、同じ時間帯の数値と比較します。キャッシュ入力比率の差はパーセントポイントで表します。',
  'dashboard.overview.percentagePoints': 'pt',
  'dashboard.overview.new': '新規',
  'dashboard.overview.input': '入力',
  'dashboard.overview.uncachedInput': '未キャッシュ入力',
  'dashboard.overview.cachedInput': 'キャッシュ入力',
  'dashboard.overview.output': '出力',
  'dashboard.overview.requestTrend': 'リクエスト数の推移',
  'dashboard.overview.averageQps': '平均 QPS',
  'dashboard.overview.latestHour': '直近 1 時間',
  'dashboard.overview.todayActive': '本日のアクティブユーザー',
  'dashboard.overview.hourlyAverage': '1 時間あたりの平均',
  'dashboard.overview.dailyAverage': '1 日あたりの平均',
  'dashboard.overview.periodUnique': '期間内のユニークユーザー',
  'dashboard.overview.hourlyActivity': '時間別アクティブユーザー数の推移',
  'dashboard.overview.dailyActivity': '日別アクティブユーザー数の推移',
  'dashboard.overview.hourly': '直近 1 時間ごと',
  'dashboard.overview.daily': '日別',
  'dashboard.overview.modelDistribution': 'モデル別の使用量分布',
  'dashboard.overview.viewMode': 'グラフ表示',
  'dashboard.overview.distributionView': '割合の分布',
  'dashboard.overview.trendView': '期間内の推移',
  'dashboard.overview.inputOutputLabel': '内訳',
  'dashboard.overview.inputOutputSummary': '入力 {input} · 出力 {output}',
  'dashboard.overview.inputOutputCachedSummary':
    '入力 {input}（キャッシュ {cached}%）· 出力 {output}',
  'dashboard.overview.otherModels': 'その他（{count} ルート）',
  'dashboard.overview.empty': 'この期間の使用量はありません',
  'dashboard.overview.user': 'ユーザー',
  'dashboard.overview.userTop10': '上位 10 ユーザー',
  'dashboard.overview.apiKeyTop10': '上位 10 件の API キー',
  'dashboard.overview.apiKeyOwner': '所有者: {user}',
  'dashboard.overview.userCount': 'アクティブユーザー {count} 人',
  'dashboard.overview.viewUser': 'ユーザーの使用量を表示',
  'dashboard.overview.collapse': '折りたたむ',
  'dashboard.overview.rankingShowAll': '全 {count} 件を表示',
  'dashboard.overview.rankingShowTop5': '上位 5 件のみ表示',
  'dashboard.overview.periodTokens': '{period}のトークン使用量',
  'dashboard.overview.cumulativeTokens': '累計トークン使用量',
  'dashboard.overview.name': '名前',
  'dashboard.overview.items': '{count} 件',
  'dashboard.overview.cluster': 'クラスター',
  'dashboard.overview.allClusters': 'すべてのクラスター',
  'dashboard.overview.refresh': '更新',
  'dashboard.overview.modelNotListed':
    'このモデルは現在のデプロイ一覧にありません。',
  'dashboard.overview.loadError': 'プラットフォーム概要を読み込めません',
  'dashboard.overview.retry': '再試行',
  'dashboard.overview.todayIncomplete': '今日のデータは集計中です',
  'dashboard.overview.clusterCoverage':
    '一部の過去の使用量にクラスター情報がありません。この画面には帰属を確認できる記録のみ含まれます。',
  'dashboard.overview.updated': '更新日時',
  'dashboard.overview.resources.title': '基本リソースの状態',
  'dashboard.overview.resources.none': 'リソースなし',
  'dashboard.overview.resources.allReady': 'すべて準備完了',
  'dashboard.overview.resources.allOnline': 'すべてオンライン',
  'dashboard.overview.resources.allRunning': 'すべて実行中',
  'dashboard.overview.resources.gpusAllOfflineReason': '異常のあるノードに所属',
  'dashboard.overview.resources.gpuUtilizationSummary':
    'GPU {gpu} · GPU メモリ {vram}',
  'dashboard.overview.resources.gpuVramAllocation':
    'GPU メモリ {allocated} / {total}',
  'dashboard.overview.resources.gpuVramAllocationUnavailable': 'GPU メモリ —',
  'dashboard.overview.resources.gpuVramAllocationDetail':
    'GPU メモリ割り当て：{allocated} / {total}（{percent}）',
  'dashboard.overview.resources.gpuVramAllocationHelp':
    '割り当て済み GPU メモリと総 GPU メモリは、準備完了（Ready）のオンラインノードのみを集計します。異常、通信不能、準備未完了、メンテナンス中のノードは除きます。',
  'dashboard.overview.resources.unhealthyBadge': '異常 {count} 件',
  'dashboard.overview.resources.offlineBadge': '利用不可 {count} 件',
  'dashboard.overview.resources.notReadyBadge': '準備未完了 {count} 件',
  'dashboard.overview.resources.clustersNotReadyTitle':
    '準備未完了のクラスター {count} 件',
  'dashboard.overview.resources.workersUnhealthyTitle':
    '異常のあるノード {count} 台',
  'dashboard.overview.resources.gpusOfflineTitle':
    '利用できない GPU {count} 基',
  'dashboard.overview.resources.gpusOfflineHelp':
    '異常、通信不能、準備未完了のノードに属する GPU の数です。',
  'dashboard.overview.resources.deploymentsUnhealthyTitle':
    '異常のあるデプロイ {count} 件',
  'dashboard.overview.resources.replicasUnhealthyTitle':
    '異常のあるレプリカ {count} 件',
  'dashboard.overview.resources.moreItems': '他 {count} 件',
  'dashboard.overview.resources.viewList': '一覧を見る',
  'dashboard.overview.resourceState.ready': '準備完了',
  'dashboard.overview.resourceState.running': '実行中',
  'dashboard.overview.resourceState.online': 'オンライン',
  'dashboard.overview.resourceState.offline': '利用不可',
  'dashboard.overview.resourceState.error': 'エラー',
  'dashboard.overview.resourceState.unreachable': '通信不能',
  'dashboard.overview.resourceState.not_ready': '準備未完了',
  'dashboard.overview.resourceState.partial': '一部準備完了',
  'dashboard.overview.resourceState.pending': '待機中',
  'dashboard.overview.resourceState.provisioning': 'プロビジョニング中',
  'dashboard.overview.resourceState.provisioned': 'プロビジョニング済み',
  'dashboard.overview.resourceState.initializing': '初期化中',
  'dashboard.overview.resourceState.analyzing': '解析中',
  'dashboard.overview.resourceState.scheduled': 'スケジュール済み',
  'dashboard.overview.resourceState.downloading': 'ダウンロード中',
  'dashboard.overview.resourceState.starting': '起動中',
  'dashboard.overview.resourceState.maintenance': 'メンテナンス中',
  'dashboard.overview.resourceState.stopped': '停止済み',
  'dashboard.overview.resourceState.deleting': '削除中'
};
