export default {
  'models.recipe.contribute.action': 'コミュニティにレシピを提供',
  'models.recipe.contribute.title': 'TokenFlash のレシピを共有',
  'models.recipe.contribute.export':
    '共有する構成を選び、「YAML をエクスポート」をクリックします。',
  'models.recipe.contribute.review':
    'ファイルを確認し、認証情報、非公開モデル名、ローカルパス、内部アドレスを削除します。',
  'models.recipe.contribute.paste':
    'ハードウェア構成、ソフトウェアのバージョンとテスト結果を添えて、公式サイトから范特科技にご連絡ください。',
  'models.recipe.contribute.notice':
    '公式サイトを開くだけで、ファイルや設定はアップロードされません。',
  'models.recipe.contribute.create': '范特科技の公式サイトへ',
  'models.recipe.title': 'レシピ',
  'models.recipe.identifying': 'デプロイレシピを確認中…',
  'models.recipe.waiting.model': 'モデルを選択するとデプロイレシピを検索します',
  'models.recipe.waiting.path':
    'モデルのパスを入力するとデプロイレシピを検索します',
  'models.recipe.none': 'このモデルのデプロイレシピが見つかりません',
  'models.recipe.search': 'デプロイレシピを検索',
  'models.recipe.backend': '推論バックエンド',
  'models.recipe.noVariants': 'このモデルの重みに対応する構成はありません。',
  'models.recipe.fit.matched': 'クラスターに適合',
  'models.recipe.fit.matched.tips':
    'クラスターがこの構成で指定されたハードウェア要件を満たしており、デプロイできます。',
  'models.recipe.fit.compatible': 'デプロイ可能',
  'models.recipe.fit.compatible.tips':
    'デプロイは可能ですが、クラスターのハードウェアはこの構成で指定された範囲外です。',
  'models.recipe.fit.incompatible': 'デプロイ不可',
  'models.recipe.fit.incompatible.tips':
    'このクラスターにはデプロイできません。',
  'models.recipe.verification.upstream-verified': 'アップストリームで検証済み',
  'models.recipe.verification.upstream-supported': 'アップストリームでサポート',
  'models.recipe.verification.upstream-provided': 'アップストリーム提供',
  'models.recipe.verification.tokenflash-verified': 'TokenFlash で検証済み',
  'models.recipe.verification.upstream-verified.by': '{upstream} で検証済み',
  'models.recipe.verification.upstream-supported.by': '{upstream} でサポート',
  'models.recipe.verification.upstream-provided.by': '{upstream} 提供',
  'models.recipe.features': '機能',
  'models.recipe.notes': '注意事項',
  'models.recipe.apply': '適用',
  'models.recipe.from': '{source} より',
  'models.recipe.evaluating': 'クラスターのハードウェアを評価中…',
  'models.recipe.gpus': '{label} × {count}',
  'models.recipe.verification.custom-provided': 'ユーザー定義',
  'models.recipe.anyHardware': 'ハードウェア指定なし',
  'models.recipe.hardware': 'ハードウェア',
  'models.recipe.checkpoint': 'バリアント',
  'models.recipe.strategy': 'デプロイ戦略',
  'models.recipe.parallel.single': 'シングル GPU',
  'models.recipe.parallel.multiStage': '多段階デプロイ',
  'models.recipe.parallel.tensor': 'テンソル並列',
  'models.recipe.parallel.pipeline': 'パイプライン並列',
  'models.recipe.parallel.data': 'データ並列',
  'models.recipe.parallel.prefillContext': 'プリフィル時のコンテキスト並列',
  'models.recipe.parallel.dataAttention': 'アテンションのデータ並列',
  'models.recipe.parallel.expert': 'エキスパート並列',
  'models.recipe.advanced': '詳細設定',
  'models.recipe.advanced.tips': 'パフォーマンスチューニング',
  'models.recipe.advanced.batchedTokens':
    'バッチあたりのトークン上限を調整できます。バランスのよい設定として 8192 がよく使われます。',
  'models.recipe.advanced.numSeqs':
    '1 バッチで同時に処理するシーケンス数の上限です。値を下げると低レイテンシを、上げるとスループットを優先します。',
  'models.recipe.advanced.memoryUtilization':
    'KV キャッシュに割り当てる GPU メモリを増やします。GPU を共有する場合は注意してください。',
  'models.recipe.advanced.modelLen':
    'KV キャッシュに収まるサイズでコンテキスト長を自動設定',
  'models.recipe.preview.empty': '追加パラメーターなし',
  'models.recipe.preview.router': 'TokenFlash が管理',
  'models.recipe.orientation.latency': 'レイテンシ重視',
  'models.recipe.orientation.throughput': 'スループット重視',
  'models.recipe.orientation.balanced': 'バランス',
  'models.recipe.orientation.production': '本番運用向け',
  'models.recipe.orientation.balanced.tips':
    '迷った場合はまず「バランス」をお試しください。個々のリクエストへの応答速度と同時に処理できるリクエスト数の両方を考慮します。',
  'models.recipe.orientation.latency.tips':
    '少人数でのチャットやコード補完など、素早い応答が必要な場合に適しています。',
  'models.recipe.orientation.throughput.tips':
    '一括処理や多数の同時利用に適しています。毎秒の処理量を優先するため、個々の応答に時間がかかる場合があります。',
  'models.recipe.orientation.production.tips':
    '高負荷が続くオンラインサービス向けです。入力処理と応答生成には別々の GPU を使用するため、それぞれの処理にリソースを確保する必要があります。',
  'models.recipe.orientation.standard.tips':
    'モデルカタログの既定の設定を使用します。特定の性能目標に合わせた調整はありません。',
  'models.recipe.none.manual':
    'このモデルにはデプロイレシピがありません。以下で手動で設定してください。',
  'models.recipe.anyCard': 'GPU の機種を問わない',
  'models.recipe.needsVendor':
    '{vendor} GPU が必要ですが、このクラスターにはありません。',
  'models.recipe.none.fit': 'このクラスターに適したデプロイレシピはありません',
  'models.recipe.needsModelScope':
    '起動時にダウンロードする {repos} は ModelScope にありません。',
  'models.recipe.needsMemory':
    'この構成には約 {required} GiB の GPU メモリが必要です。1 台のワーカーノードで利用できるのは最大 {available} GiB です。',
  'models.recipe.needsVersion':
    '{backend} {version} が必要ですが、このクラスターに該当するバージョンがありません。',
  'models.recipe.needsAnyVersion':
    'このクラスターには利用可能な {backend} バージョンがありません。',
  'models.recipe.offHardware':
    '{hardware} を搭載したワーカーノードがないため、このレシピでのデプロイは未検証です。',
  'models.recipe.gpusOnWorkers':
    'ワーカーノード {workers} 台 × {label} × {count}',
  'models.recipe.needsWorkers':
    'この GPU を搭載したワーカーノードが {required} 台必要ですが、クラスターには {available} 台しかありません。',
  'models.recipe.needsGpusOnWorker':
    '1 台のワーカーノードにこの GPU が {gpus} 枚必要ですが、クラスターに該当するノードはありません。',
  'models.recipe.needsGpusOnWorkers':
    'ワーカーノードが {required} 台必要で、それぞれにこの GPU が {gpus} 枚必要です。クラスターには該当するノードが {available} 台しかありません。',
  'models.recipe.needsMemoryWorkers':
    'この構成には約 {required} GiB の GPU メモリが必要です。{workers} 台のワーカーノードで利用できるのは合計で最大 {available} GiB です。',
  'models.recipe.needsMemoryForGpus':
    'この構成には約 {required} GiB の GPU メモリが必要です。1 台のワーカーノードで {gpus} 枚の GPU を使う場合、利用できるのは最大 {available} GiB です。',
  'models.recipe.needsMemoryForGpusOnWorkers':
    'この構成には約 {required} GiB の GPU メモリが必要です。{workers} 台のワーカーノードでそれぞれ {gpus} 枚の GPU を使う場合、利用できるのは合計で最大 {available} GiB です。',
  'models.recipe.offHardwareWorkers':
    '{hardware} を搭載したワーカーノードが {workers} 台未満のため、このレシピでのデプロイは未検証です。',
  'models.catalog.view.models': 'モデル',
  'models.catalog.view.recipes': 'レシピ',
  'models.recipe.manage.model': 'モデル',
  'models.recipe.manage.modelName': 'モデル名',
  'models.recipe.manage.modelNameTips':
    '既存のモデル名を入力するとそのモデルに構成が追加され、新しい名前を入力すると新規モデルとして登録されます。新規モデルはレシピにのみ表示されます。モデルカタログにも表示するには、カタログのソースからモデルを追加してください。このバージョンをすでに含むモデルは自動入力され、構造の同じモデル（ファインチューニング元など）は候補として表示されます。',
  'models.recipe.manage.alike': '同じ構造',
  'models.recipe.manage.localPathTips':
    'サーバーまたはワーカーノード上のモデルディレクトリです。保存時はモデルリポジトリにアクセスせず、ここにある config.json を読み取ってモデルを識別します。オフライン環境でローカルパスからデプロイした場合も同じモデルとして認識できます。',
  'models.recipe.manage.nameTaken':
    'このレシピには同じ名前の構成がすでにあります',
  'models.recipe.manage.displayName': '表示名',
  'models.recipe.manage.nameTips':
    '下で選択したモデルのバージョン、ハードウェア、バックエンドからプレフィックスが生成されます。区別しやすい名前をその後に入力してください。',
  'models.recipe.manage.namePlaceholder': '名前（例: long-context）',
  'models.recipe.manage.version': 'バージョン要件',
  'models.recipe.manage.version.any': 'バージョン指定なし',
  'models.recipe.manage.version.atLeast': '以上',
  'models.recipe.manage.version.exactly': '一致',
  'models.recipe.manage.card': 'GPU を指定',
  'models.recipe.manage.vendor': 'GPU ベンダー',
  'models.recipe.manage.gpuModel': 'GPU モデル',
  'models.recipe.manage.gpuModelPlaceholder': 'GPU のモデルを選択または入力',
  'models.recipe.manage.gpuModelTips':
    'GPU 名に含まれる型番で、ベンダー名は含めません。H200 は H200 NVL や H200-SXM にも一致しますが、H20 には一致しません。',
  'models.recipe.manage.gpuCount': 'ワーカーノードあたりの GPU 数',
  'models.recipe.manage.workerCount': 'ワーカーノード数',
  'models.recipe.manage.features': '既定で有効な機能',
  'models.recipe.manage.pdFailed':
    '分離デプロイのオプションを読み込めませんでした。',
  'models.recipe.manage.pdMode': '転送方式',
  'models.recipe.manage.disaggregation': 'P/D と E/P/D の分離デプロイ',
  'models.recipe.manage.readyAll': 'すべてのレプリカの準備完了を待つ',
  'models.recipe.manage.recompute':
    'KV キャッシュの読み込みに失敗した場合は再計算',
  'models.recipe.manage.pdTips':
    '各エンジンロールは上の共有設定に加え、ロールごとにパラメーターと環境変数を指定できます。投機的デコードは Prefill と Decode にのみ適用されます。Router と KV Conductor は個別に設定します。',
  'models.recipe.manage.new': 'レシピを追加',
  'models.recipe.manage.add': '{name} に構成を追加',
  'models.recipe.manage.copy': '構成を複製',
  'models.recipe.manage.edit': '構成を編集',
  'models.recipe.manage.delete': '構成を削除',
  'models.recipe.manage.delete.confirm': '構成 {name} を削除しますか？',
  'models.recipe.manage.addAction': '構成を追加',
  'models.recipe.manage.verification': '検証',
  'models.recipe.manage.sourceColumn': 'ソース',
  'models.recipe.manage.filter.all': 'すべてのソース',
  'models.recipe.manage.community': 'コミュニティ',
  'models.recipe.manage.source.custom': 'カスタム',
  'models.recipe.manage.source.tokenflash-catalog': 'TokenFlash モデルカタログ',
  'models.recipe.manage.source.custom-catalog': 'カスタムモデルカタログ',
  'models.recipe.manage.noCard':
    'このレシピのモデルはカタログにないため、ここからはデプロイできません。',
  'models.recipe.manage.includeEnv': 'デプロイの環境変数を取り込む',
  'models.recipe.manage.loadFailed': 'デプロイレシピを読み込めませんでした。',
  'models.recipe.manage.changed':
    '構成が変更されました。更新された一覧を確認してください。',
  'models.recipe.manage.platform': 'すべての組織',
  'models.recipe.manage.visibility':
    'このレシピの公開範囲は {scope} です。保存前に、起動パラメーターと環境変数に認証情報が含まれていないか確認してください。',
  'models.recipe.manage.omittedRoleSettings':
    'レシピにカスタムイメージ、起動コマンド、マウント、スケジューリングルール、共有キャッシュサービスは含まれません。保存前に各ロールの設定を確認してください。',
  'models.recipe.manage.saveFromDeployment': 'レシピとして保存',
  'models.recipe.manage.exportTips': 'エクスポートする構成を選択してください',
  'models.recipe.manage.import.tips':
    '「YAML をエクスポート」と同じ形式のレシピファイルです。各構成は対象モデルのカスタムレシピに追加され、同名の構成がある場合は上書きされます。',
  'models.recipe.manage.import.empty':
    'レシピファイルをアップロードするか、内容を貼り付けてください',
  'models.recipe.manage.import.done': '{count} 件の構成をインポートしました',
  'models.recipe.generic': '汎用レシピ',
  'models.recipe.generic.tips':
    'どのモデルにも適用できる構成です。バックエンド、バージョン、パラメーターだけを設定し、デプロイ時に選んだモデルをそのまま使用します。',
  'models.recipe.manage.search': 'モデルまたはレシピを検索',
  'models.recipe.manage.verified': '検証済み',
  'models.recipe.manage.verifiedOnly': '検証済みのみ',
  'models.recipe.manage.anyModel': '任意のモデル',
  'models.recipe.manage.anyModelDeployTips':
    'このレシピは任意のモデルに適用できます。デプロイするには、先にモデルを選択してください。',
  'models.recipe.manage.scope.model': '指定したモデル',
  'models.recipe.manage.any': '指定なし',
  'models.recipe.manage.recipe': 'レシピ',
  'models.recipe.title.nodes': '×{count} ノード',
  'models.recipe.builder': 'レシピビルダー',
  'models.recipe.group.matched': '現在のクラスターに適合',
  'models.recipe.group.others': 'その他のハードウェア',
  'models.recipe.group.showOthers':
    'その他のハードウェア向けレシピを表示（{count}）',
  'models.recipe.group.hideOthers': 'その他のハードウェア向けレシピを非表示',
  'models.recipe.adjusted': '{title}（調整済み）',
  'models.recipe.select.placeholder': 'デプロイレシピを選択'
};
