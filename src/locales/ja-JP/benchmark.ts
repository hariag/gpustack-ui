export default {
  'benchmark.detail.image.textOnlyStage':
    'このステージではテキストリクエストのみを送信したため、Encoder を経由しませんでした。',
  'benchmark.form.image.dataset': '合成画像とテキスト',
  'benchmark.form.image.title': '画像ワークロード',
  'benchmark.form.image.percent': '画像付きリクエストの割合（%）',
  'benchmark.form.image.count': '画像付きリクエストあたりの画像数',
  'benchmark.form.image.format': '画像形式',
  'benchmark.form.image.resolution': '解像度（幅 × 高さ）',
  'benchmark.form.image.customResolution': 'カスタム',
  'benchmark.form.image.width': '幅（px）',
  'benchmark.form.image.height': '高さ（px）',
  'benchmark.form.image.textTokens': '入力テキストのトークン長',
  'benchmark.form.image.positiveInteger': '正の整数を入力してください。',
  'benchmark.form.image.integerRange':
    '{min} から {max} の整数を入力してください。',
  'benchmark.form.image.formatRequired': '画像形式を選択してください。',
  'benchmark.form.image.tooManyPixels':
    'リクエストあたりの画像の合計画素数は {max, number} ピクセルまでです。',
  'benchmark.form.image.summary':
    '画像付き {image}% · テキストのみ {text}% · 画像付きリクエストあたり {format}（{width} × {height}）{count} 枚',
  'benchmark.form.image.targetUnsupported':
    '選択したデプロイは画像入力に対応していません。画像に対応するターゲットを選択してください。',
  'benchmark.detail.image.requestType': 'リクエストの種類',
  'benchmark.detail.image.all': 'すべて',
  'benchmark.detail.image.image': '画像とテキスト',
  'benchmark.detail.image.text': 'テキストのみ',
  'benchmark.detail.image.noRequests':
    'このステージに該当するリクエストはありません。',
  'benchmark.detail.image.modalitiesUnavailable':
    'このステージではリクエスト種別の統計を利用できません。',
  'benchmark.detail.image.successShare': 'リクエスト成功率',
  'benchmark.detail.image.actualShare': '画像付きリクエストの実測割合',
  'benchmark.detail.image.count': '送信画像数',
  'benchmark.detail.image.pixels': '送信画像のピクセル数',
  'benchmark.detail.image.bytes': '送信画像のバイト数',
  'benchmark.detail.image.inputTokens': '入力トークン（画像トークンを含む）',
  'benchmark.detail.image.textOutputTokenLength':
    'テキストの入力／出力トークン長',
  'benchmark.detail.image.stageSeed': 'この測定点で使用した画像シード',
  'benchmark.detail.image.seedPolicy': '画像シードの設定方法',
  'benchmark.detail.image.perStageSeed': '測定点ごとに派生',
  'benchmark.detail.image.fixedStageSeed': '測定点間で同じシードを使用',
  'benchmark.detail.image.topology': 'デプロイのトポロジー',
  'benchmark.detail.image.unknownTopology': '不明',
  'benchmark.detail.image.aggregateTopology': '一体型デプロイ',
  'benchmark.storage.panel': 'ベンチマークアーカイブ',
  'benchmark.storage.title': 'アーカイブストレージ',
  'benchmark.storage.used': '保存済みの監視データ',
  'benchmark.storage.remaining': '空き容量',
  'benchmark.storage.unlimited': '容量無制限',
  'benchmark.storage.limit': '全体の容量上限',
  'benchmark.storage.warning': 'ストレージ使用率が {threshold}% に達しました。',
  'benchmark.storage.full':
    '容量上限に達したため、新規アーカイブの書き込みを一時停止しています。',
  'benchmark.storage.belowUsage':
    '上限が現在の使用量を下回っています。既存のアーカイブは閲覧できますが、空き容量を確保するまで新しい書き込みは停止します。',
  'benchmark.storage.policy':
    'すべての組織でアーカイブ容量の上限を共有します。既存のアーカイブは自動削除されません。空き容量を確保するか上限を引き上げると、保留中のアーカイブ処理が自動的に再試行されます。',
  'benchmark.storage.scope':
    'ベンチマーク監視データの圧縮サイズを集計します。データベースのインデックス、ログ、バックアップは別に計算します。',
  'benchmark.storage.invalid':
    '正の容量（最大 8,388,607.999999999 GiB）を入力するか、容量無制限を選択してください。',
  'benchmark.storage.loadFailed': 'ストレージ容量を読み込めません。',
  'benchmark.storage.saveFailed':
    '容量上限を保存できません。入力は保持されています。',
  'benchmark.storage.permission':
    'アーカイブ容量を管理できるのはプラットフォーム管理者のみです。',
  'benchmark.storage.reload': '再試行',
  'benchmark.monitoring.archive.capacityFull':
    'アーカイブ一時停止中 · 容量不足',
  'benchmark.monitoring.archive.capacityHelp':
    '保存済みの監視データは閲覧できます。プラットフォーム管理者に容量上限の引き上げか空き容量の確保を依頼してください。アーカイブ処理は自動的に再試行されます。',
  'benchmark.monitoring.runChanged':
    'このリンクは別のベンチマーク実行を参照しています。結果と対応する監視データを見るには、現在の実行を開いてください。',
  'benchmark.monitoring.archive.not_archived': '未アーカイブ',
  'benchmark.monitoring.archive.ready': '監視データをアーカイブ済み',
  'benchmark.monitoring.archive.partial': '一部アーカイブ済み',
  'benchmark.monitoring.archive.partialSamples':
    'アーカイブ済み · 一部のメトリクスでサンプル欠損',
  'benchmark.monitoring.archive.partialSamplesHelp':
    'アーカイブは完了しましたが、一部の元のメトリクスでサンプルが欠損しています。クライアント側の負荷テスト結果は別に集計します。',
  'benchmark.monitoring.archive.partialSamplesBoundary':
    '元のメトリクスの収集時刻やレート・レイテンシーの移動集計区間によっては、境界のクエリ評価点に有効な値がない場合があります。カバレッジは元の収集回数ではなくクエリ評価点を基に算出します。欠損値は 0 で補完しません。',
  'benchmark.monitoring.archive.sampleCoverage':
    '現在の範囲での有効なクエリ評価点の最小カバレッジ：{observed}/{expected}（{percent}%）。',
  'benchmark.monitoring.archive.shortPhaseCoverage':
    '記録された測定点 {total} 件のうち {count} 件は測定時間が移動集計区間（{seconds} 秒）以下のため、測定点内にレート・レイテンシーの完全な集計区間がありません。',
  'benchmark.monitoring.archive.failed': 'アーカイブ失敗',
  'benchmark.monitoring.archive.expired': 'アーカイブ期限切れ',
  'benchmark.monitoring.archive.no_data': '監視データなし',
  'benchmark.monitoring.archive.pending': 'アーカイブ待ち',
  'benchmark.monitoring.archive.capturing': 'アーカイブ中',
  'benchmark.monitoring.archive.finalizing': 'アーカイブの最終処理中',
  'benchmark.monitoring.archive.unavailable':
    'アーカイブを一時的に利用できません',
  'benchmark.monitoring.archive.permission':
    'アーカイブを再試行する権限がありません',
  'benchmark.monitoring.archive.retryFailed': 'アーカイブの再試行に失敗',
  'benchmark.monitoring.archive.retry': 'アーカイブを再試行',
  'benchmark.monitoring.archive.help':
    '保存済みの監視データから、この実行と測定フェーズを再生します。',
  'benchmark.monitoring.archive.size': '監視アーカイブのサイズ: {size}',
  'benchmark.monitoring.archive.checkpointSize': '保存済み: {size}',
  'benchmark.monitoring.archive.capturedUntil': '最終収集時刻',
  'benchmark.monitoring.archive.expiresAt': '有効期限',
  'benchmark.monitoring.client': 'クライアント',
  'benchmark.monitoring.requestLatency': 'リクエストの総所要時間',
  'benchmark.monitoring.resourceDrilldownHelp':
    '表示期間を維持したまま、現在アクセスできるワーカーノードまたは GPU を開きます。リソースの詳細には物理機器の履歴が表示されます。名称は今回の実行時のスナップショットに基づきます。',
  'benchmark.monitoring.peakSourceChanged': 'ピークの観測元が変更されました',
  'benchmark.monitoring.peakSourceUnavailable': 'ピークの観測元が不明です',
  'benchmark.monitoring.peakComparisonDefinition':
    'サンプルのピークには観測元と時刻を表示します。同じ観測元の場合のみ変化を計算します。',
  'benchmark.detail.slo.boundary': 'SLO 境界',
  'benchmark.detail.slo.firstBreachLoad': '最初に SLO を満たさなかった測定点：',
  'benchmark.detail.slo.measurementUnavailable': '測定データなし',
  'benchmark.detail.slo.moreTargets': '追加の SLO 目標 {count} 件',
  'benchmark.detail.slo.moreFailures': 'ほか {count} 件が未達成',
  'benchmark.detail.slo.successBelow':
    'リクエスト成功率 {actual}% はしきい値 {threshold}% 未満です',
  'benchmark.detail.slo.allMeasuredPassed': 'すべての測定点で SLO を達成',
  'benchmark.detail.slo.noHigherBreach': 'より高い負荷での SLO 違反は未観測',
  'benchmark.detail.configSource.fallback.title':
    '起動時の設定が記録されていません',
  'benchmark.detail.configSource.fallback.description':
    'インスタンス {instances} の起動設定が記録されていません。レポートには参考情報として、ベンチマーク作成時のモデル設定を表示しています。',
  'benchmark.form.multipleEndpoints.tips':
    'このインスタンスには複数の推論エンドポイントがあります。インスタンスのベンチマークはそのうちの1つにのみリクエストを送信するため、インスタンス全体の性能を十分に測定できない可能性があります。代わりにルートのベンチマークをご検討ください。',
  'benchmark.detail.result.selectMeasuredPoint': '{load} {unit} の測定点を選択',
  'benchmark.detail.metric.ttftP99': 'TTFT p99',
  'benchmark.detail.metric.tpotP99': 'TPOT p99',
  'benchmark.detail.metric.itlP99': 'ITL p99',
  'benchmark.detail.statistics.p25': 'P25',
  'benchmark.detail.statistics.p50': 'P50',
  'benchmark.detail.statistics.p75': 'P75',
  'benchmark.detail.statistics.p90': 'P90',
  'benchmark.detail.stopReason.throughputGainConverged':
    'スループット改善幅の収束',
  'benchmark.detail.stopReason.throughputGainConverged.detail':
    '直近 {points} 個の絞り込み測定点で、記録されたピークの累積改善は {gain}% で、しきい値 {threshold}% 未満のため絞り込みを終了しました。結論は測定済みの点に限られます。',
  'benchmark.detail.stopReason.throughputGainConverged.baseline':
    '区間開始時：{throughput} tok/s、{load} {unit}',
  'benchmark.detail.stopReason.throughputGainConverged.best':
    '区間内の累積最高：{throughput} tok/s、{load} {unit}',
  'benchmark.detail.stopReason.throughputGainConverged.range':
    '最良点の左右で測定済みの負荷：{lower}–{upper} {unit}',
  'benchmark.detail.stopReason.throughputGainConverged.point':
    '絞り込み測定点 {point}：{load} {unit}、総 TPS {throughput} tok/s、累積最高 {best} tok/s',
  'benchmark.detail.statistics.load': '負荷とスループット',
  'benchmark.detail.statistics.latency': 'レイテンシー',
  'benchmark.detail.statistics.tokens': 'リクエストサイズ統計',
  'benchmark.detail.statistics.requestRate': '実測リクエストレート',
  'benchmark.detail.statistics.concurrency': '実測同時実行数',
  'benchmark.detail.statistics.requestsUnit': 'リクエスト',
  'benchmark.detail.statistics.tokensUnit': 'トークン/リクエスト',
  'benchmark.detail.statistics.successTotal': '成功 / 全リクエスト',
  'benchmark.detail.statistics.requestSize': 'リクエストサイズ',
  'benchmark.detail.statistics.requestSizeNote': '入力 / 出力トークン分布',
  'benchmark.detail.statistics.load.min.tip':
    'このステージにおける各指標の元の統計値の最小値です。レートはイベントの発生間隔から算出します。同時実行数は処理中のリクエスト数です。',
  'benchmark.detail.statistics.load.max.tip':
    'このステージ内の最大記録値です。瞬間的なレートの上昇は持続可能な容量を示しません。主結果のピークはステージ平均の総 TPS で選択します。',
  'benchmark.detail.statistics.latency.min.tip':
    'このステージにおけるレイテンシー指標の最小サンプル値です。単位は指標名に従います。',
  'benchmark.detail.statistics.latency.max.tip':
    'このステージにおけるレイテンシー指標の最大サンプル値です。ITL Max はストリーミング出力の最長間隔です。',
  'benchmark.detail.statistics.tokens.min.tip':
    'このステージの成功リクエストにおける最小入力／出力トークン数です。',
  'benchmark.detail.statistics.tokens.max.tip':
    'このステージの成功リクエストにおける最大入力／出力トークン数です。',
  'benchmark.detail.latency.scrollHint':
    '横にスクロールしてすべてのパーセンタイルを表示',
  'benchmark.detail.latency.metric': 'メトリクス',
  'benchmark.detail.latency.endToEnd': 'エンドツーエンドのレイテンシー',
  'benchmark.detail.validity.throughputDeclineGeneric':
    '総 TPS の継続的な低下により、テストを早期終了しました。SLO 境界は未確認です。',
  'benchmark.detail.validity.declineEvidence.peak': '実測ピーク：{tps} tok/s',
  'benchmark.detail.validity.declineEvidence.concurrency':
    '同時実行数 {rate}：{tps} tok/s（{drop}% 低下）',
  'benchmark.detail.validity.declineEvidence.rate':
    '目標リクエストレート {rate} req/s：{tps} tok/s（{drop}% 低下）',
  'benchmark.detail.validity.declineEvidence.details':
    'スループットの変化を表示',
  'benchmark.detail.marker.sloCapacity.tip':
    '設定したすべての SLO 目標を満たす最大の実測負荷です。',
  'benchmark.detail.marker.peakThroughput.tip':
    '測定点の中で記録された最大の総 TPS です。',
  'benchmark.detail.stage.measuredRate.tip':
    'リクエスト完了時刻に基づく、成功リクエストの毎秒実測完了数です。設定された到着レートではありません。',
  'benchmark.detail.stage.measuredConcurrency.tip':
    '正常に完了した各リクエストの開始から完了までの区間を基に算出した、同時実行数の実測平均です。',
  'benchmark.detail.stage.configuredConcurrency': '目標同時実行数',
  'benchmark.detail.stage.configuredRate': '目標リクエストレート',
  'benchmark.detail.stage.measuredConcurrency': '平均同時実行数（実測）',
  'benchmark.detail.stage.measuredRate': '平均リクエストレート（実測）',
  'benchmark.detail.validity.throughputDecline':
    '連続する {points} 個の負荷増加ステージで、総 TPS が実測ピークより {threshold}% 以上低下したため、テストを早期終了しました。SLO 境界は未確認です。',
  'benchmark.detail.stopReason.throughputDecline': 'スループット低下時の保護',
  'benchmark.detail.result.load': '結果の負荷',
  'benchmark.detail.result.boundaryPair':
    '{pass} {unit} は SLO 達成、{fail} {unit} は未達',
  'benchmark.detail.result.sloConcurrency': 'SLO を満たす最大実測同時実行数',
  'benchmark.detail.result.sloRate': 'SLO を満たす最大実測リクエストレート',
  'benchmark.detail.result.totalPeak': '最大実測総スループット',
  'benchmark.detail.result.measured': '測定結果',
  'benchmark.detail.result.currentMeasured': '現在の測定結果',
  'benchmark.detail.result.noSloPoint': 'SLO を満たす測定点がありません',
  'benchmark.detail.result.noSustainedSloRate':
    'SLO を満たしながら目標リクエストレートを維持できた測定点はありません',
  'benchmark.detail.result.boundaryLocated': 'SLO 境界を確認済み',
  'benchmark.detail.result.boundaryUnknown': 'より高い SLO 境界は未確認',
  'benchmark.detail.result.inProgress': '測定中',
  'benchmark.detail.result.peakFact':
    '総スループットのピーク：{throughput} tok/s、{load} {unit}',
  'benchmark.form.load.minimumRate':
    'リクエストレートは {min} req/s 以上で入力してください',
  'benchmark.form.load.positiveConcurrency':
    '同時実行数には正の整数を入力してください',
  'benchmark.form.load.rangeError': '上限は下限より大きくする必要があります',
  'benchmark.title': 'ベンチマーク',
  'benchmark.button.add': 'ベンチマークを追加',
  'benchmark.button.edit': 'ベンチマークを編集',
  'benchmark.button.clone': 'ベンチマークを複製',
  'benchmark.button.compare': '比較',
  'benchmark.table.model': 'モデル',
  'benchmark.form.target': 'ベンチマーク対象',
  'benchmark.form.clone.targetUnavailable':
    '元の負荷テスト対象は現在利用できません。別の対象を選択してください。複製したワークロード設定は保持されます。',
  'benchmark.table.dataset': 'データセット',
  'benchmark.table.requestRate': 'リクエストレート',
  'benchmark.table.gpu': 'GPU ',
  'benchmark.table.tpot': 'TPOT',
  'benchmark.table.ttft': 'TTFT',
  'benchmark.table.rps': 'リクエスト/秒',
  'benchmark.table.tps': 'トークン/秒',
  'benchmark.table.inputLen': '入力長',
  'benchmark.table.outputLen': '出力長',
  'benchmark.form.profile': 'モード',
  'benchmark.form.totalRequests': '総リクエスト数',
  'benchmark.form.concurrencyList': '同時実行数の一覧',
  'benchmark.form.loadType': '負荷の種類',
  'benchmark.form.loadType.fixedRate': '固定レート',
  'benchmark.form.loadType.concurrency': '同時実行数',
  'benchmark.form.loadType.sweep': '自動スキャン',
  'benchmark.form.autoTune': '自動チューニング',
  'benchmark.form.autoTune.rate.tip':
    '負荷軸は毎秒のリクエスト数を制御します。「手動」ではステージ一覧のレートを順に実行します。1 ステージが 1 つの負荷測定点です。',
  'benchmark.form.autoTune.concurrency.tip':
    '負荷軸は同時リクエスト数を制御します。「手動」ではステージ一覧の同時実行数を順に適用し、ステージごとに 1 つの負荷点を測定します。',
  'benchmark.form.autoTune.goal.throughput':
    'レイテンシーの SLO 目標がない場合、自動チューニングは総スループットのピークを探索します。',
  'benchmark.form.autoTune.goal.slo':
    '自動チューニングは、設定された平均、P95、P99 のレイテンシー SLO をすべて満たす最大負荷を探索します。',
  'benchmark.form.autoTune.rangeRate': '探索範囲 · リクエストレート (req/s)',
  'benchmark.form.autoTune.rangeFrom': '開始値',
  'benchmark.form.autoTune.rateFrom': '開始レート (req/s)',
  'benchmark.form.autoTune.rateTo': '終了レート (req/s)',
  'benchmark.form.autoTune.concFrom': '開始時の同時実行数',
  'benchmark.form.autoTune.concTo': '終了時の同時実行数',
  'benchmark.form.autoTune.rangeTo': '終了値',
  'benchmark.form.autoTune.rangeConcurrency': '探索範囲 · 同時実行数',
  'benchmark.form.autoTune.rangeMin': '最小',
  'benchmark.form.autoTune.rangeMax': '最大',
  'benchmark.form.autoTune.range.rate.tip':
    '負荷を段階的に増やす際の探索範囲です。最小値から上限まで負荷を倍増させ、範囲外は測定しません。最小値ですでにサーバーが飽和している場合は、実測した処理可能なレートを表示し、探索範囲の引き下げを案内します。',
  'benchmark.form.autoTune.range.concurrency.tip':
    '負荷を段階的に増やす際の探索範囲です。最小値から上限まで負荷を倍増させ、範囲外は測定しません。最小値ですでにサーバーが飽和している場合は、実測した処理可能なレートを表示し、探索範囲の引き下げを案内します。',
  'benchmark.form.autoTune.maxRate': '最大リクエストレート',
  'benchmark.form.autoTune.maxConcurrency': '最大同時実行数',
  'benchmark.form.load.managedByProfile': 'プリセットで管理',
  'benchmark.form.load.searchLimit': '探索上限',
  'benchmark.form.autoTune.maxPoints': '最大測定点数',
  'benchmark.form.autoTune.maxTotalSeconds': '最大合計時間（秒）',
  'benchmark.form.rateList': 'リクエストレート (req/s)',
  'benchmark.detail.overview.rate': 'レート / 同時実行数',
  'benchmark.detail.running.hint':
    'ベンチマーク実行中 · {progress}% 完了、{points} 点測定済み。各測定点の完了時にページが自動更新されます。',
  'benchmark.detail.running.finalizing':
    'ベンチマークが終了し、最終結果を集計・アップロードしています。このページは自動更新されます。',
  'benchmark.detail.stage.saturationProbe': '飽和点の探索',
  'benchmark.detail.aux.measured': 'リクエスト {requests} 件 / {seconds} 秒',
  'benchmark.detail.aux.ceiling': '上限 {rate} req/s',
  'benchmark.detail.aux.cap': 'ソフト上限 {cap}',
  'benchmark.detail.aux.capClamped': '過大な負荷への上昇を抑制',
  'benchmark.detail.aux.capRelaxed': '探索時の見積もりが低かったため上限を緩和',
  'benchmark.detail.aux.capUnused': '適用なし',
  'benchmark.form.inputTokensList': '入力トークン長のスキャン（複数値）',
  'benchmark.form.inputTokensList.placeholder': '例：128, 4096, 32768',
  'benchmark.form.turns': 'ターン数（マルチターン）',
  'benchmark.form.turns.unit': 'ターン',
  'benchmark.form.multiTurn': 'マルチターン会話',
  'benchmark.form.multiTurn.tips':
    '各サンプルをマルチターンの会話として送信します。各ターンは、蓄積された会話履歴を含む 1 つのリクエストです。合成（ランダム）データセットでのみ使用でき、チャットエンドポイントが必要です。',
  'benchmark.form.stopOnSaturation.tips':
    'スループットが頭打ちになった時点で実行を停止します（guidellm の過飽和制約）。飽和点を超えて負荷を増やし続けません。',
  'benchmark.form.warmup': 'ウォームアップ (%)',
  'benchmark.form.cooldown': 'クールダウン (%)',
  'benchmark.form.warmup.tips':
    '各ステージの先頭 N% のリクエストを測定対象から除外します。時間ではなくリクエスト数を基準にします。最初の数件が定常時より大幅に遅くなるコールドスタートの影響を減らせます。例えば 10 と入力すると各ステージの先頭 10% を除外します。',
  'benchmark.form.cooldown.tips':
    '各ステージの終了時に残ったリクエストを処理する時間の影響を減らすため、末尾 N% のリクエストを測定対象から除外します。例えば 10 と入力すると各ステージの末尾 10% を除外します。',
  'benchmark.form.maxErrors': '最大エラー数',
  'benchmark.form.maxErrorRate': '最大エラー率 (%)',
  'benchmark.form.maxErrorRate.tips':
    '失敗したリクエストの割合が指定値に達すると、現在のステージを停止します。例えば 5 と入力するとエラー率 5% で停止します。空欄の場合、エラー率の上限はありません。',
  'benchmark.form.stopOnSaturation': '過飽和時に停止',
  'benchmark.form.datasetSeed.tips':
    '合成データ生成用のシードです。複数ステージの場合は、初期シードにステージ番号を加算します。「詳細設定」で「ステージごとに異なるシードを使用」をオフにすると固定できます。',
  'benchmark.form.randomSeed': '乱数シード',
  'benchmark.form.randomSeed.tips':
    'オン（デフォルト）では、ベンチマークの作成時に新しいシードを生成し、ステージごとに異なるシードを使用します。同じ設定で再実行してもデータが変わり、初回のプレフィックスキャッシュはヒットしません。オフにするとシードを固定して実行を再現でき、ステージごとにシードを変えるかどうかも選べます。Random データセットでのみ有効です。',
  'benchmark.form.seedIncrement': 'ステージごとに異なるシードを使用',
  'benchmark.form.seedIncrement.tips':
    'オン（デフォルト）では初期シードにステージ番号を加算し、各ステージで異なるデータを生成してキャッシュによる測定の偏りを抑えます。オフでは全ステージで同じシードを使用します。Random データセットでのみ有効です。',
  'benchmark.form.slo.ttft': '平均 TTFT ≤ (ms)',
  'benchmark.form.slo.p95Ttft': 'P95 TTFT ≤ (ms)',
  'benchmark.form.slo.p99Ttft': 'P99 TTFT ≤ (ms)',
  'benchmark.form.slo.tpot': '平均 TPOT ≤ (ms)',
  'benchmark.form.slo.p95Tpot': 'P95 TPOT ≤ (ms)',
  'benchmark.form.slo.p99Tpot': 'P99 TPOT ≤ (ms)',
  'benchmark.form.slo.avgLatency': '平均レイテンシー ≤ (ms)',
  'benchmark.form.slo.p95Latency': 'P95 レイテンシー ≤ (ms)',
  'benchmark.form.slo.p99Latency': 'P99 レイテンシー ≤ (ms)',
  'benchmark.form.slo.metric': 'メトリクス',
  'benchmark.form.slo.aggregation': '集計方法',
  'benchmark.form.slo.threshold': 'しきい値 (ms)',
  'benchmark.form.slo.add': 'SLO 目標を追加',
  'benchmark.form.slo.metric.ttft': 'TTFT',
  'benchmark.form.slo.metric.tpot': 'TPOT',
  'benchmark.form.slo.metric.latency': 'レイテンシー',
  'benchmark.form.slo.agg.avg': '平均',
  'benchmark.form.slo.agg.p95': 'P95',
  'benchmark.form.slo.agg.p99': 'P99',
  'benchmark.form.slo.col.metric': 'メトリクス',
  'benchmark.form.slo.col.threshold': 'しきい値',
  'benchmark.form.preset': 'プリセット',
  'benchmark.form.rate': 'リクエストレート (req/s)',
  'benchmark.form.concurrency': '同時実行数',
  'benchmark.form.stages': 'ステージ',
  'benchmark.form.load.single': '単一実行',
  'benchmark.form.stages.mode.manual': '手動',
  'benchmark.detail.stageLimits': 'ステージごとの上限',
  'benchmark.form.addStage': 'ステージを追加',
  'benchmark.form.maxRequests': '最大リクエスト数',
  'benchmark.form.maxSeconds': '最大時間（秒）',
  'benchmark.form.maxSecondsCap': 'レートごとの最大時間（秒）',
  'benchmark.form.requestsOrSeconds':
    'リクエスト数と最大時間のどちらか一方は必ず指定してください。',
  'benchmark.form.sweepSize': 'スキャン回数',
  'benchmark.form.sweepSize.tip':
    'スループットのピークを探すために自動でスキャンするリクエストレートの段階数です。',
  'benchmark.form.requests': 'リクエスト数',
  'benchmark.form.requestsPerRate': 'レートあたりのリクエスト数',
  'benchmark.form.requestsPerRate.tip':
    '複数のレートを自動スキャンし、各レートでここに指定した件数のリクエストを送信します。',
  'benchmark.form.template': 'シナリオテンプレートを適用',
  'benchmark.form.group.dataset': 'ワークロード',
  'benchmark.form.group.load': '負荷',
  'benchmark.form.group.distribution': 'データ分布',
  'benchmark.form.group.distribution.input': '入力長の分布',
  'benchmark.form.group.distribution.output': '出力長の分布',
  'benchmark.form.dist.spread': 'ばらつき (±)',
  'benchmark.form.dist.spread.tip':
    'トークン長の標準偏差（±）です。値が大きいほど長さのばらつきが大きくなります。',
  'benchmark.form.dist.min': '最小',
  'benchmark.form.dist.max': '最大',
  'benchmark.form.distribution.intro':
    '上で設定した平均値を中心にリクエスト長を変動させます。ばらつきは長さの標準偏差を表し、最小値と最大値で範囲を制限します。空欄の場合はデフォルト値を使用します。',
  'benchmark.form.group.constraints': '制約',
  'benchmark.form.group.slo': 'レイテンシー SLO',
  'benchmark.form.group.execution': '停止条件',
  'benchmark.form.group.advanced': '詳細設定',
  'benchmark.form.inputStdev': '入力長のばらつき (±)',
  'benchmark.form.inputMin': '入力最小値',
  'benchmark.form.inputMax': '入力最大値',
  'benchmark.form.sharegpt.tokenLengthSettings': 'トークン長の設定',
  'benchmark.form.sharegpt.tokenLengthSettings.tip':
    '入力トークン長には最小値と最大値の一方または両方を指定できます。出力トークン長は空欄にすると、各データの元の回答の長さを使用します。',
  'benchmark.form.sharegpt.inputRangeError':
    '入力最大値は入力最小値以上にしてください',
  'benchmark.form.sharegpt.positiveInteger': '正の整数を入力してください',
  'benchmark.form.outputStdev': '出力長のばらつき (±)',
  'benchmark.form.outputMin': '出力最小値',
  'benchmark.form.outputMax': '出力最大値',
  'benchmark.form.sharedPrefix': '共有プレフィックス',
  'benchmark.form.prefix.tip':
    '複数のリクエストで共有するプロンプトのプレフィックス（システムプロンプトや RAG コンテキスト）で、プレフィックスキャッシュの再利用を検証します。各バケットの「プレフィックス長」はトークン数、「個数」は異なるプレフィックスの数、「重み」はそのバケットを使用するリクエストの相対比率です。',
  'benchmark.form.prefix.intro':
    'システムプロンプトや RAG コンテキストなどのプレフィックスを複数のリクエストで共有し、キャッシュの再利用を検証します。バケットを追加すると、異なる長さのプレフィックスを重みに応じて組み合わせられます。',
  'benchmark.form.prefix.length': 'プレフィックス長',
  'benchmark.form.prefix.count': '個数',
  'benchmark.form.prefix.weight': '重み',
  'benchmark.form.prefix.add': 'プレフィックスを追加',
  'benchmark.form.concurrencyList.tips':
    '同時実行数ごと（例：40、60、80）にベンチマークを実行します。空欄の場合は、上記の単一のリクエストレートを使用します。',
  'benchmark.form.concurrencyList.placeholder': '例：40, 60, 80',
  'benchmark.form.profile.maxThroughput.tips':
    'スループットのピークを特定します。GPU やモデルを比較する際の標準的な基準です。',
  'benchmark.form.profile.latencySlo.tips':
    'TTFT/TPOT 目標を満たしたまま処理できる最大負荷を特定します。キャパシティプランニング向け。',
  'benchmark.form.profile.custom': 'カスタム',
  'benchmark.form.profile.custom.tips':
    '自動チューニングの探索範囲または手動のステージ一覧を設定します。すべての項目を調整できます。',
  'benchmark.table.inputTokenLength': '入力トークン長',
  'benchmark.table.outputTokenLength': '出力トークン長',
  'benchmark.detail.summary.title': '概要',
  'benchmark.detail.configure.title': '設定',
  'benchmark.detail.environment.title': '環境',
  'benchmark.detail.logs.title': 'ログ',
  'benchmark.form.totalRequests.tips': '総リクエスト数',
  'benchmark.table.filter.bygpu': 'GPU 検索',
  'benchmark.table.filter.bymodel': 'モデル検索',
  'benchmark.table.filter.bydataset': 'データセットで絞り込み',
  'benchmark.table.filter.byLoadType': '負荷タイプで絞り込み',
  'benchmark.table.filter.byTargetMode': '対象の形態で絞り込み',
  'benchmark.table.filter.byProfile': 'モードで絞り込み',
  'benchmark.table.best': '最適点',
  'benchmark.table.best.unit.concurrency': '同時実行数',
  'benchmark.table.best.unit.rate': 'req/s',
  'benchmark.table.coverage': 'カバレッジ',
  'benchmark.table.coverage.insufficient': '不足',
  'benchmark.table.avg': '平均',
  'benchmark.table.tailLatency': 'テールレイテンシー',
  'benchmark.table.columnSettings': '列の設定',
  'benchmark.detail.summary.results': 'テスト結果',
  'benchmark.detail.summary.recommendation': '主な結果',
  'benchmark.detail.summary.supporting': '詳細メトリクス',
  'benchmark.detail.summary.stages': 'ステージ別の結果',
  'benchmark.detail.summary.totalStages': 'ステージ',
  'benchmark.detail.summary.totalRequests': 'リクエスト',
  'benchmark.detail.summary.totalDuration': '所要時間',
  'benchmark.detail.termination.requestsExhausted':
    'データセットのサンプルを使い切ったため、リクエスト {processed}/{requested} 件で早期終了しました。このステージにはより大きなデータセットをお勧めします。',
  'benchmark.detail.termination.maxSeconds':
    'ステージの制限時間に達したため、リクエスト {processed}/{requested} 件で早期終了しました。',
  'benchmark.detail.termination.maxErrors':
    'エラーが多発したため、リクエスト {processed}/{requested} 件で早期終了しました。',
  'benchmark.detail.termination.default':
    '早期終了（{reason}）。完了したリクエストは {processed}/{requested} 件です。',
  'benchmark.detail.summary.stageDetail': 'ステージ詳細',
  'benchmark.detail.summary.performance': 'パフォーマンス',
  'benchmark.detail.reason.requestsSucceeded': '{total} 件のうち {ok} 件が成功',
  'benchmark.detail.reason.withinSlo': 'SLO を満たす',
  'benchmark.detail.reason.peakExceedsSlo':
    '{rate} {unit} ではさらに高いスループットを記録しましたが、SLO を満たさないため、SLO 境界での運用をお勧めします。',
  'benchmark.detail.reason.matchesPeak': '持続可能な最大スループット',
  'benchmark.detail.validity.title': 'テストカバレッジ',
  'benchmark.detail.validity.ok': '十分',
  'benchmark.detail.validity.overload':
    'スループット探索でレートを制限せずに全リクエストを一斉に送信したため、サーバーが過負荷になりました（成功率 {rate}%）。測定されたピークはサーバーの飽和上限を示しており、安定したスループットの目安にはできません。',
  'benchmark.detail.validity.underRange':
    '測定した中で最も高いレートが最適点です。実際の最適値はさらに高い可能性があります。同時実行数またはレートの上限を引き上げて再測定してください。',
  'benchmark.detail.validity.fewPoints':
    '測定点が少なすぎるため曲線の信頼性が低くなっています。探索上限と測定点数・時間の設定を確認してください。',
  'benchmark.detail.validity.sloNeverMet':
    'レイテンシー目標を満たす測定点がありません。このサーバーでは指定の SLO を満たせないため、目標を緩和するかデプロイを変更してください。',
  'benchmark.detail.validity.sloRateNotSustained':
    '目標リクエストレートは {offered} req/s、実測完了レートは {achieved} req/s でした。レイテンシーと成功率の目標は満たしましたが、完了レートが低いため、この測定点は SLO 容量の算定から除外しました。',
  'benchmark.detail.validity.sloNotBinding':
    'SLO 境界は未確認です。{rate} 付近でスループットが横ばいになり探索を終了しましたが、最大実測負荷でもレイテンシー目標を満たしています。探索範囲と測定上限を調整して探索を続けられます。',
  'benchmark.detail.validity.notSaturated':
    '測定した最大負荷が最適点で、成功率が 95% 未満の測定点はありませんでした。実際の最適値はさらに高い可能性があります。探索上限を引き上げて再測定してください。',
  'benchmark.detail.validity.budgetExhausted':
    '探索完了前に測定上限に達しました。{which, select, seconds{最大合計時間} other{最大測定点数}}を増やして再測定してください。',
  'benchmark.detail.validity.saturatedAtLowerBound':
    '探索下限がこのデプロイの処理能力（約 {ceiling} req/s）を超えており、範囲内に最適点がありません。探索下限を引き下げて再測定してください。',
  'benchmark.detail.validity.peakAtFloor':
    '測定した最小負荷が最適点です。実際の最適値はさらに低い可能性があります。探索下限を引き下げて再測定してください。',
  'benchmark.detail.validity.pointHighError':
    '成功率が {rate}% にとどまる測定点があります。サーバーが過負荷になっており、この測定点の値は信頼できません。',
  'benchmark.detail.reason.confidence': '信頼度',
  'benchmark.detail.confidence.high': '高',
  'benchmark.detail.confidence.medium': '中',
  'benchmark.detail.summary.metadata': 'メタデータ',
  'benchmark.detail.summary.metrics': 'テスト指標',
  'benchmark.detail.summary.latency': 'レイテンシー',
  'benchmark.detail.summary.throughput': 'スループット',
  'benchmark.detail.summary.request': 'リクエスト数',
  'benchmark.detail.avg.reqLatency': '平均リクエストレイテンシー',
  'benchmark.detail.avg.ttft': '平均 TTFT',
  'benchmark.detail.avg.tpot': '平均 TPOT',
  'benchmark.detail.avg.itl': '平均 ITL',
  'benchmark.detail.throughput.totalToken': '総スループット',
  'benchmark.detail.throughput.inputToken': '入力スループット',
  'benchmark.detail.throughput.outputToken': '出力スループット',
  'benchmark.detail.requests.total': '総リクエスト数',
  'benchmark.detail.requests.success': '成功リクエスト数',
  'benchmark.detail.requests.failed': '失敗リクエスト数',
  'benchmark.detail.requests.samplingCancelled':
    'サンプリング目標到達後のキャンセル',
  'benchmark.detail.requests.samplingCancelledTip':
    'サンプリング目標到達後に {count} 件のリクエストをキャンセルし、成功率の分母から除外しました。測定リクエスト総数: {total}。',
  'benchmark.detail.requests.incomplete': '未完了リクエスト数',
  'benchmark.detail.requests.concurrency': '平均同時実行数（実測）',
  'benchmark.detail.requests.concurrency.max': '最大同時実行数（実測）',
  'benchmark.detail.percentile.latency': 'レイテンシー',
  'benchmark.detail.percentile.inputTokens': '入力トークン',
  'benchmark.detail.percentile.outputTokens': '出力トークン',
  'benchmark.detail.percentile.input': '入力',
  'benchmark.detail.percentile.output': '出力',
  'benchmark.detail.percentile.total': '合計',
  'benchmark.detail.configure.tokenLength': 'トークン長（入力／出力）',
  'benchmark.detail.percentile.title': 'パーセンタイル',
  'benchmark.detail.modelName': 'モデル名',
  'benchmark.detail.instanceName': 'インスタンス名',
  'benchmark.detail.members.title': 'メンバー',
  'benchmark.detail.members.role': 'ロール',
  'benchmark.detail.members.autoInjected': '自動注入',
  'benchmark.detail.members.endpoint': 'エンドポイント',
  'benchmark.detail.configure': 'テスト設定',
  'benchmark.detail.config.deployment': 'デプロイ',
  'benchmark.detail.config.benchmark': '負荷テスト設定',
  'benchmark.detail.best.peak': 'ピークスループット',
  'benchmark.detail.best.slo': 'SLO 内最大',
  'benchmark.detail.slo.target': 'SLO 目標',
  'benchmark.detail.slo.capacity': 'SLO 容量',
  'benchmark.detail.slo.capacity.locatedHint':
    'これより上の負荷で SLO 違反が実測されているため、ここが実際の限界です。',
  'benchmark.detail.slo.capacity.floorHint':
    '探索が先に終了し、これより高い負荷は測定していません。この値は今回確認できた下限です。実際に SLO を満たさなくなる負荷はまだ特定できていません。',
  'benchmark.detail.tpot.tip':
    'TPOT はデコード段階のトークンあたりの所要時間です。（最終トークンの時刻 − 先頭トークンの時刻）÷（出力トークン数 − 1）で算出し、最初のトークンまでの待ち時間は含めません。guidellm の inter_token_latency_ms に対応し、vLLM などの TPOT と同じ定義です。低負荷時などにサーバーが全出力を一括で返す場合はこの方法で測定できないため、最初のトークンまでの時間を含むトークンあたりの所要時間を表示します。',
  'benchmark.detail.itl.tip':
    'ITL（Inter-Token Latency）は連続するストリーミング応答間の実測時間です。各間隔を 1 サンプルとして複数のリクエストにわたり集計し、最初のトークンまでの時間は除外します。TPOT はリクエストごとの平均値なので一時的な遅れが目立ちませんが、ITL は各間隔を保持するため、分布の上位パーセンタイルに遅れが現れます。vLLM や SGLang と同じ定義で、投機的デコードなどで 1 回の応答に複数のトークンが含まれていても 1 間隔として数えます。',
  'benchmark.detail.chart.sloBreached': 'SLO 違反',
  'benchmark.detail.chart.success': '成功率',
  'benchmark.detail.reason.peakTradeoff':
    'ピークは {rate} {unit}：総スループット {gain}%、TTFT p99 {cost}',
  'benchmark.detail.unit.avg': '平均',
  'benchmark.detail.p99.ttft': 'TTFT p99',
  'benchmark.detail.p99.tpot': 'TPOT p99',
  'benchmark.detail.p99.itl': 'ITL p99',
  'benchmark.detail.max.itl': 'ITL 最大',
  'benchmark.detail.lowSample':
    'このステージのサンプル {count} 件のうち p99 を上回るのは {tail} 件のみです。少数のリクエストで分布の末尾が決まるため、参考値にとどめ、SLO の判定には使わないでください。p99 の推定には約 1,000 件のサンプルが目安です。',
  'benchmark.detail.successPill': '成功率 {pct}% · {ok} / {total} リクエスト',
  'benchmark.detail.summary.stagesHint':
    '任意の行をクリックすると詳細を表示します',
  'benchmark.detail.chart.loadSweep': '負荷スキャン',
  'benchmark.detail.chart.loadSweep.note':
    '負荷に応じた総スループットと {metric} の変化',
  'benchmark.detail.chart.dualAxisHint':
    '左軸（総スループット）は一定の値ずつ増える線形目盛りです。右軸はレイテンシー指標の対数目盛りで、1 目盛りごとに 10 倍になります。指標名は右軸のタイトルで確認できます。',
  'benchmark.detail.chart.logHint':
    '縦軸は 1 目盛りごとに 10 倍になり、同じ倍率を等間隔で表示します。線形目盛りでは低負荷時の値が 0 付近に集中してしまいます。',
  'benchmark.detail.chart.ttftDist': 'TTFT 分布',
  'benchmark.detail.chart.ttftDist.note':
    'p25～p75 の帯、p50 の実線、p99 の破線を表示します。帯が広がると、ばらつきが大きくなっていることを示します。',
  'benchmark.detail.chart.rateShortfall': 'リクエストレート：設定値と実測値',
  'benchmark.detail.chart.rateShortfall.note':
    '2 本の線が離れる最初のステージが実際の上限',
  'benchmark.detail.chart.latencyComposition': 'レイテンシーの内訳',
  'benchmark.detail.chart.latencyComposition.note':
    '2 本の線の間は、最初のトークン以降の所要時間です。デコード、スケジューラーによるプリエンプション、バッチ待ちを含みます。',
  'benchmark.detail.chart.frontier':
    'レイテンシーとスループットの効率的フロンティア',
  'benchmark.detail.chart.frontier.note':
    'スループット向上に伴うテールレイテンシーの増加を示します。各点が 1 つの負荷ステージです。',
  'benchmark.detail.chart.throughputSplit': 'スループットの構成',
  'benchmark.detail.chart.throughputSplit.note':
    '入出力の比率からプリフィルとデコードのどちらの負荷が大きいかを確認します',
  'benchmark.detail.chart.concShortfall': '同時実行数：設定値と実測値',
  'benchmark.detail.chart.concShortfall.note':
    '不足分 = max(目標同時実行数 − 実測平均同時実行数, 0)。各測定点で個別に計算し、累積しません。平均値と不足分は小数になり得ます。赤線は 0 から始まる右側の独立した目盛りで読み取ります。',
  'benchmark.detail.chart.efficiency': '効率曲線',
  'benchmark.detail.chart.efficiency.note':
    '同時実行中の 1 リクエストあたりの tok/s と、負荷を増やしても効果が小さくなり始める点を示します',
  'benchmark.detail.chart.latencyDist': 'リクエストレイテンシーの分布',
  'benchmark.detail.chart.latencyDist.note':
    '1 リクエストの総所要時間：キュー待ち時間、最初のトークンの生成時間、残りの生成時間の合計',
  'benchmark.detail.chart.tpotPercentiles': 'TPOT パーセンタイル',
  'benchmark.detail.chart.tpotPercentiles.note':
    '最初のトークンを除くデコード時のトークンあたりの所要時間です。リクエストごとの平均値から、負荷の上昇に伴うデコード速度の低下を確認できます。',
  'benchmark.detail.chart.itlPercentiles': 'ITL パーセンタイル',
  'benchmark.detail.chart.itlPercentiles.note':
    '連続するストリーミング応答間の実測時間です。各間隔が 1 サンプルとなり、上位パーセンタイルに一時的な遅れが現れます。',
  'benchmark.detail.chart.success.note':
    '失敗したリクエストがあるため表示しています',
  'benchmark.detail.chart.legend.shortfall': '不足分',
  'benchmark.detail.chart.legend.attainment': '達成率',
  'benchmark.detail.chart.legend.configured': '目標',
  'benchmark.detail.chart.legend.achieved': '実測平均',
  'benchmark.detail.chart.legend.actual': '実測平均',
  'benchmark.detail.chart.legend.generation': '生成段階',
  'benchmark.detail.chart.legend.perRequest': 'リクエストあたり tok/s',
  'benchmark.detail.chart.axis.latency': 'レイテンシー',
  'benchmark.detail.chart.axis.latencySec': 'リクエストレイテンシー（秒）',
  'benchmark.detail.chart.axis.inFlight': '同時リクエスト数',
  'benchmark.detail.chart.axis.shortfall': '不足（リクエスト数）',
  'benchmark.detail.chart.axis.successRate': '成功率 (%)',
  'benchmark.detail.chart.axis.load.rate': '目標リクエストレート (req/s)',
  'benchmark.detail.chart.axis.load.concurrency': '目標同時実行数 (リクエスト)',
  'benchmark.detail.chart.axis.throughput': '総スループット（tok/s）',
  'benchmark.detail.chart.axis.concurrencyAvg': '平均同時実行数（実測、件）',
  'benchmark.detail.reason.peakTradeoffPlain':
    'ピークは {rate} {unit}：総スループット {gain}%',
  'benchmark.detail.summary.showMore': '他 {n} 件を表示',
  'benchmark.detail.summary.showLess': '折りたたむ',
  'benchmark.detail.selectedStage': '選択したステージ',
  'benchmark.detail.showPercentiles': 'パーセンタイルを表示',
  'benchmark.detail.hidePercentiles': 'パーセンタイルを非表示',
  'benchmark.detail.status': 'ステータス',
  'benchmark.detail.status.recommended': 'SLO 達成容量',
  'benchmark.detail.status.peak': '総スループットのピーク',
  'benchmark.detail.status.overloaded': '過負荷',
  'benchmark.detail.status.declining': 'スループット低下',
  'benchmark.detail.status.healthy': '正常',
  'benchmark.state.syncFailed': '結果の同期に失敗',
  'benchmark.state.stoppedAt': '{percent}% で停止',
  'benchmark.detail.stopReason.label': '探索の終了理由',
  'benchmark.detail.stopReason.capacityPlateau': 'スループットの頭打ち',
  'benchmark.detail.stopReason.upperBound': '範囲の上限',
  'benchmark.detail.stopReason.budgetPoints': '測定点数の上限に到達',
  'benchmark.detail.stopReason.budgetSeconds': '測定時間の上限に到達',
  'benchmark.detail.stopReason.sloFailed': 'レイテンシーのしきい値を超過',
  'benchmark.detail.stopReason.converged': '探索の収束',
  'benchmark.detail.stopReason.overloaded': 'サーバー過負荷',
  'benchmark.detail.stopReason.pointFailed': '結果が得られなかった測定点あり',
  'benchmark.detail.stopReason.probeBound': '飽和点の探索上限',
  'benchmark.detail.recommend.text':
    '最適な同時実行数は {rate} 件です。スループットはピークの {pct}%（{tps} tok/s）、TTFT は {ttft} ms です{slo, select, yes{（SLO 達成）} other{}}。',
  'benchmark.detail.analysis.text':
    '同時実行数 {rate} 件で安定して {tps} tok/s を処理できます{prev, select, yes{。{prevRate} 件と比べてスループットが {prevUp}% 向上します} other{}}{next, select, yes{。{nextRate} 件まで増やすとスループットは {nextUp}% しか向上せず、TTFT は {nextTtftUp}% 増加します} other{}}。したがって最適な同時実行数は {rate} 件です{slo, select, yes{（SLO 達成）} other{}}。',
  'benchmark.detail.specDigest': '設定バージョン',
  'benchmark.detail.modelFile': 'モデルファイル',
  'benchmark.detail.kvCache': '拡張 KV キャッシュ',
  'benchmark.detail.cacheService': 'キャッシュサービス',
  'benchmark.detail.speculativeDecoding': '投機的デコード',
  'benchmark.detail.inputOutputTokenLength': 'トークン長（入力／出力）',
  'benchmark.env.gpuName': 'GPU 名',
  'benchmark.env.workerName': 'ワーカーノード名',
  'benchmark.env.hostedMembers': '実行メンバー',
  'benchmark.env.index': 'インデックス',
  'benchmark.env.system': 'システム',
  'benchmark.env.runtimeVersion': 'ランタイムバージョン',
  'benchmark.env.driverVersion': 'ドライバーバージョン',
  'benchmark.env.cpuCounts': 'CPU コア数',
  'benchmark.table.export.config': '設定をエクスポート',
  'benchmark.button.import': '設定をインポート',
  'benchmark.import.select': '設定を選択',
  'benchmark.import.invalid':
    'TokenFlash からエクスポートしたベンチマーク設定の JSON ファイルを選択してください。',
  'benchmark.import.review':
    'インポートを確定すると、ベンチマークが1件作成され、実行キューに追加されます。負荷設定と環境変数を確認し、このサーバーで対象を選択してください。',
  'benchmark.table.export.results': '結果をエクスポート',
  'benchmark.form.nonLlmModel.tips':
    '現在、ベンチマークは LLM にのみ対応しています',
  'benchmark.detail.result.duration': '所要時間',
  'benchmark.detail.result.basic': '基本情報',
  'benchmark.form.pdGroup.tips':
    '分離デプロイではグループ全体を測定します。すべてのリクエストがルーターを経由するため、個別のメンバーは指定できません。サーバーがルーターにリクエストを送り、モデルの重みを保持するノードに負荷テスト用のコンテナを配置します。',
  'benchmark.detail.monitoring': 'モニタリング',
  'benchmark.detail.monitoring.tips':
    '今回の実行期間のモニタリングパネルを開きます。分離デプロイのグループでは PD パネルに移動し、プリフィルキュー、デコードキュー、KV 転送を個別に表示します。',
  'benchmark.form.targetMode': '負荷テスト対象の種類',
  'benchmark.form.targetMode.instance': 'インスタンス（エンジンを計測）',
  'benchmark.form.targetMode.route': 'ルート（デプロイを測定）',
  'benchmark.form.targetMode.tips.instance':
    '負荷を単一のエンジンへ直接送ります（グループのルーター、または通常モデルの 1 レプリカ）。経路上にエンジン以外は入りません。',
  'benchmark.form.targetMode.tips.route':
    'クライアントの呼び出し先を経由し、通常のモデルではすべてのレプリカが対象になります。同じ GPU 枚数で分離型と一体型のデプロイを比較する場合は、このモードを使用してください。',
  'benchmark.form.targetMode.tips.results.title': 'ルートの結果の読み方',
  'benchmark.form.targetMode.tips.results':
    'ルートモードではサーバーのプロキシを経由します。同時実行数が多いと、デプロイしたモデルより先にプロキシが飽和し、リクエストを破棄する場合があります。破棄されたリクエストはレイテンシーに含まれないため、TTFT や TPOT が実際より良く見えることがあります。必ずエラー数と未完了のリクエスト数も確認してください。',
  'benchmark.detail.targetMode.route': 'ルート（デプロイを測定）· {route}',
  'benchmark.detail.targetMode.router': 'インスタンス（ルーターを測定）',
  'benchmark.form.target.route': 'ルート',
  'benchmark.form.target.route.empty':
    'このクラスターには、利用可能な LLM に接続するルートがありません。ルートをデプロイするか、インスタンスモードに切り替えてください。',
  'benchmark.monitoring.awaitingStages': '負荷ステージの測定結果を待っています',
  'benchmark.monitoring.recordedRuntime':
    'グラフはテストに記録されたメンバーのエンジン観測値に基づくため、他のリクエストも含まれる場合があります。クライアントのステージ結果とリソース統計にはそれぞれの測定範囲を適用します。',
  'benchmark.monitoring.rollingContext':
    '傾向の算出には {seconds} 秒の移動集計区間を使用するため、テスト開始前やステージ間の観測値を含む場合があります。',
  'benchmark.monitoring.measurement': '測定点',
  'benchmark.monitoring.measurements': '回の測定',
  'benchmark.monitoring.pointView': '測定点の表示',
  'benchmark.monitoring.loadComparison': '負荷の比較',
  'benchmark.monitoring.explorationProcess': '探索の過程',
  'benchmark.monitoring.loadComparisonHelp':
    '同じ入力長の測定点を目標負荷の昇順で比較します。各測定点の元の監視サンプルを保持します。',
  'benchmark.monitoring.explorationProcessHelp':
    '記録された実行順序と探索グループで測定点を表示します。監視は実際の時間軸を使い、全実行とステージ拡大は表示期間のみを変更します。',
  'benchmark.monitoring.timeLegendHelp':
    '凡例は表示期間内の最後の有効サンプルを示します。ホバーまたはカーソル固定時は対象のサンプルを表示します。',
  'benchmark.monitoring.highestMeasuredPass': '測定済み最大 SLO 達成負荷',
  'benchmark.monitoring.adjacentBreach': '直近の上位未達負荷',
  'benchmark.monitoring.measuredPeak': '測定済みスループット最大値',
  'benchmark.monitoring.designation.capacity': 'SLO 達成負荷の上限',
  'benchmark.monitoring.designation.breach': '境界外',
  'benchmark.monitoring.search.expand': '範囲を拡大',
  'benchmark.monitoring.search.refineSlo': 'SLO 境界を絞り込み',
  'benchmark.monitoring.search.refinePeak': 'スループット範囲を絞り込み',
  'benchmark.monitoring.search.manual': '手動測定',
  'benchmark.monitoring.search.single': '単一測定',
  'benchmark.monitoring.search.probe': '飽和点の探索',
  'benchmark.monitoring.searchHistoryHelp':
    '記録された測定順序と負荷に基づいて分類します。最大負荷の更新は範囲拡大、既知の範囲内の測定は絞り込みです。並べ替えても番号と監視時刻は変わりません。',
  'benchmark.monitoring.executionHelp':
    '記録された実行順序で測定点を表示します。並べ替えても番号と監視時刻は変わりません。',
  'benchmark.monitoring.adjacentLoad': '隣接する低負荷',
  'benchmark.monitoring.previousPoint': '前の測定点',
  'benchmark.monitoring.nextPoint': '次の測定点',
  'benchmark.monitoring.previousMeasurement': '前の測定',
  'benchmark.monitoring.nextMeasurement': '次の測定',
  'benchmark.monitoring.compareAdjacentLoad': '隣接負荷と比較',
  'benchmark.monitoring.comparePreviousMeasurement': '前の測定と比較',
  'benchmark.monitoring.inputLength': '入力長',
  'benchmark.monitoring.title': 'ステージとモニタリング',
  'benchmark.monitoring.stageResults': 'ステージ結果',
  'benchmark.monitoring.stageDetails': 'ステージ詳細',
  'benchmark.monitoring.concurrencyUnit': '同時実行数',
  'benchmark.monitoring.stage': 'ステージ',
  'benchmark.monitoring.selectedStage': '選択ステージ',
  'benchmark.monitoring.resourceObservations': 'リソース観測',
  'benchmark.monitoring.statistics': 'ベンチマーク統計',
  'benchmark.monitoring.stageComparison': 'ステージ比較',
  'benchmark.monitoring.backResults': 'ステージ結果に戻る',
  'benchmark.monitoring.previous': '前のステージ',
  'benchmark.monitoring.next': '次のステージ',
  'benchmark.monitoring.designation.recommended': '推奨',
  'benchmark.monitoring.designation.peak': 'ピーク',
  'benchmark.monitoring.designation.declining': '低下',
  'benchmark.monitoring.baseline': '比較基準',
  'benchmark.monitoring.custom': '基準ステージを選択',
  'benchmark.monitoring.comparePrevious': '前のステージと比較',
  'benchmark.monitoring.compareCharts': 'チャートで比較',
  'benchmark.monitoring.endComparison': '比較を終了',
  'benchmark.monitoring.comparisonDefinition':
    'クライアント側のパーセンタイルは各ステージの元の統計値を保持します。リソース使用率の変化はパーセントポイントで表示します。値が欠損している場合や基準値が 0 の場合は — を表示します。',
  'benchmark.monitoring.metric': 'メトリクス',
  'benchmark.monitoring.change': '変化',
  'benchmark.monitoring.percentagePoints': 'パーセントポイント',
  'benchmark.monitoring.fullRun': 'テスト全体',
  'benchmark.monitoring.zoomStage': 'ステージを拡大',
  'benchmark.monitoring.curveRange': 'チャート時間',
  'benchmark.monitoring.successfulRequests': '成功リクエスト',
  'benchmark.monitoring.samplingDefinition':
    'GPU の平均値とピークは関連デバイスのサンプルから算出します。KV と CPU はサンプルの最大値、GPU メモリはステージ内の最後のサンプルを使用します。物理リソースは共有される場合があります。欠損値は 0 で補完しません。',
  'benchmark.monitoring.instanceResources': 'インスタンス／リソース',
  'benchmark.monitoring.inference': '推論',
  'benchmark.monitoring.gpuAveragePeak': 'GPU 平均／ピーク',
  'benchmark.monitoring.gpuPeak': 'GPU サンプルピーク',
  'benchmark.monitoring.kvPeak': 'KV サンプルピーク',
  'benchmark.monitoring.cpuPeak': 'CPU サンプルピーク',
  'benchmark.monitoring.waitingPeak': '待機リクエスト数のサンプル最大値',
  'benchmark.monitoring.memoryEnd': 'GPU メモリ · ステージ終了時／合計',
  'benchmark.monitoring.peakAt': 'ピーク時刻',
  'benchmark.monitoring.highSamples': '90% 以上のサンプルの割合',
  'benchmark.monitoring.samples': 'サンプル数',
  'benchmark.monitoring.sampling': 'サンプル状態',
  'benchmark.monitoring.sampled': '有効サンプルあり',
  'benchmark.monitoring.restricted':
    'リソースの観測値を閲覧する権限がありません',
  'benchmark.monitoring.queryFailed': 'モニタリングデータの取得に失敗しました',
  'benchmark.monitoring.historyNotRecorded':
    'この実行では監視対象の関連付けが記録されていません。元のベンチマーク結果は引き続き確認できます。',
  'benchmark.monitoring.historyAssociationNotVisible':
    '記録されたモデルまたはインスタンスを利用・参照できません。ベンチマーク結果は確認できます。',
  'benchmark.monitoring.historyAssociationChanged':
    '記録された実行時の関連付けが変わったため、履歴を正確に表示できません。ベンチマーク結果は確認できます。',
  'benchmark.monitoring.noSamples': '選択した期間内にサンプル記録がありません',
  'benchmark.monitoring.noHistory': 'この期間の履歴はありません',
  'benchmark.monitoring.partial': '一部のサンプルが欠損しています',
  'benchmark.monitoring.timingUnavailable': '正確なステージ時刻がありません',
  'benchmark.monitoring.sloUnset': 'SLO 未設定',
  'benchmark.monitoring.insufficient': 'データ不足',
  'benchmark.monitoring.sloPass': '✓ SLO 達成',
  'benchmark.monitoring.sloFail': '✕ SLO 未達',
  'benchmark.monitoring.timeline': 'ステージタイムライン',
  'benchmark.monitoring.totalThroughput': '総スループット',
  'benchmark.monitoring.instances': 'インスタンス',
  'benchmark.monitoring.focus': 'インスタンスを強調',
  'benchmark.monitoring.allInstances': 'すべてのインスタンス',
  'benchmark.monitoring.instanceOutput': 'インスタンス別出力スループット',
  'benchmark.monitoring.instanceLoad':
    'インスタンス別の実行中・待機中のリクエスト',
  'benchmark.monitoring.associatedResources': '関連リソース',
  'benchmark.monitoring.participation': '参加期間',
  'benchmark.monitoring.noVisibleResources':
    '表示できる関連リソースがありません',
  'benchmark.monitoring.expandAll': 'すべて展開',
  'benchmark.monitoring.collapseAll': 'すべて折りたたむ',
  'benchmark.monitoring.viewData': 'データを表示',
  'benchmark.monitoring.backChart': 'チャートに戻る',
  'benchmark.monitoring.segmentedHistory':
    '長いテストの履歴は区間ごとに表示します',
  'benchmark.monitoring.samplingCoverage': 'クエリ評価点のカバレッジ',
  'benchmark.monitoring.peakDevice': 'ピーク時のデバイス',
  'benchmark.monitoring.associationCaptured': '実行時の関連を記録',
  'benchmark.monitoring.resourceChanged':
    'インスタンスの世代またはリソースが変更されました',
  'benchmark.monitoring.loading': '観測を読み込み中…',
  'benchmark.monitoring.notLoaded': '未照会',
  'benchmark.monitoring.lowerBound': '下限',
  'benchmark.monitoring.upperBound': '上限',
  'benchmark.monitoring.viewPhaseLatency':
    'リクエストとステージの所要時間を表示',
  'benchmark.monitoring.refreshMonitoring': '観測を更新',
  'benchmark.monitoring.allMeasurements': 'すべての測定点',
  'benchmark.monitoring.zoomMeasurement': '測定点を拡大',
  'benchmark.monitoring.segmentCount': '{count} 個の測定点',
  'benchmark.monitoring.rawByLoad': '元の監視データ・負荷別の区間',
  'benchmark.monitoring.rawByTime': '元の監視データ・実際の時間軸',
  'benchmark.monitoring.segmentProgress':
    '負荷の昇順・区間内は進捗 0–100%・測定間は不連続',
  'benchmark.monitoring.segmentHelp':
    '各測定点を同じ幅で表示し、区間内のステージ進捗を 0～100% で示します。サンプルの順序、値、移動集計区間は元のままです。実際の所要時間は異なるため、区間をまたぐ線や区間内の傾きから時間変化を判断できません。ホバーすると各グラフの同じ時刻を表示し、クリックすると固定します。測定点を拡大するとステージの実際の時間軸を確認できます。',
  'benchmark.monitoring.segmentLegendHelp':
    '凡例：選択した測定点の最後の有効サンプル。ホバー時は確認中のサンプル。',
  'benchmark.monitoring.untimedSegments':
    'ほか {count} 件の測定点にステージ時刻の記録がありません',
  'benchmark.monitoring.originalTime': '元の時刻',
  'benchmark.monitoring.pinnedSample': '固定済み',
  'benchmark.monitoring.segmentLegendReadout':
    '凡例：{measurement}の最後の有効サンプル',
  'benchmark.monitoring.directRouterObservation':
    '今回は TokenFlash ゲートウェイを経由せず、PD ルーターに直接接続しました。独立したエンドポイントの TTFT とリクエスト所要時間は取得できません。クライアントの結果と、ルーターおよび P/D の観測値は引き続き確認できます。',
  'benchmark.monitoring.directInstanceObservation':
    'この実行はインスタンスに直接接続し、TokenFlash ゲートウェイを経由しません。クライアント結果とインスタンスの観測は確認できます。',
  'benchmark.form.env.error.invalidKey':
    '環境変数名 "{key}" が無効です。英数字とアンダースコアのみを使用し、数字で始めないでください。',
  'benchmark.form.env.error.reservedKey':
    '環境変数 "{key}" は TokenFlash の予約変数のため、ベンチマークでは設定できません。',
  'benchmark.form.env.error.nulValue':
    '環境変数 "{key}" の値に NUL バイトを含めることはできません。'
};
