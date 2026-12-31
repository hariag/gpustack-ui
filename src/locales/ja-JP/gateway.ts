export default {
  'gateway.audit.operations.excluded': '除外された操作',
  'gateway.comingSoon.title': '近日公開',
  'gateway.comingSoon.subtitle':
    '{name}は開発中です。準備が整い次第、このページに表示されます。',

  // --- Gateway > Audit: the per-request audit list ---
  'gateway.audit.filter.caller': 'ユーザー / API キー',
  'gateway.audit.filter.route': 'ルート',
  'gateway.audit.filter.model': 'モデル',
  'gateway.audit.filter.provider': 'プロバイダー',
  'gateway.audit.filter.cluster': 'クラスター',
  'gateway.audit.filter.method': 'メソッド',
  'gateway.audit.filter.uri': 'URI（* と ? はワイルドカード）',
  'gateway.audit.filter.tagValue': '値（* と ? はワイルドカード）',
  'gateway.audit.filter.tag': 'タグで絞り込み',
  'gateway.audit.filter.tagTruncated':
    '期間内のタグの一部のみ表示されています。任意の値を入力して絞り込むこともできます。',
  'gateway.audit.requestId': 'リクエスト ID',
  'gateway.audit.col.tags': 'タグ',
  'gateway.audit.col.request': 'リクエスト',
  'gateway.audit.col.uri': 'URI',
  'gateway.audit.col.status': 'ステータス',
  'gateway.audit.apiKey': 'API キー：{name}',
  'gateway.audit.apiKeyDeleted': '削除済み · API キー：{name}',
  'gateway.audit.col.caller': '呼び出し元',
  'gateway.audit.col.route': 'ルート',
  'gateway.audit.col.modelProvider': 'モデル / プロバイダー',
  'gateway.audit.col.tokens': '使用量',
  'gateway.audit.col.tokens.shares':
    '入力（キャッシュ外）{input} · キャッシュヒット {cached} · 出力 {output}',
  'gateway.audit.col.tokens.tip':
    '入力（括弧内はキャッシュヒット）/ 出力トークン。バーは割合です。メディアリクエストではネイティブ単位（画像枚数/ピクセル、動画本数/時間、TTS 文字数、STT 時間）を表示します。',
  'gateway.audit.col.images.tip': '{images} 枚の画像 / {pixels} ピクセル',
  'gateway.audit.videoSource.unrecorded': '出典未記録',
  'gateway.audit.videoSource.estimated': 'リクエストによる推定を含む',
  'gateway.audit.videoSource.incomplete': '上流報告（一部不明）',
  'gateway.audit.videoSource.reported': '上流報告',
  'gateway.audit.videoSource.count': '本数：{source}',
  'gateway.audit.videoSource.duration': '時間：{source}',
  'gateway.audit.videoSource.resolution': '解像度：{source}',
  'gateway.audit.videoSource.upstream_reported': '上流報告（独立計測ではない）',
  'gateway.audit.videoSource.request_fallback': 'リクエスト値または既定値',
  'gateway.audit.videoSource.reported_duration_request_count':
    '報告された1本の時間 × リクエスト本数',
  'gateway.audit.videoSource.request_duration_reported_count':
    'リクエストした1本の時間 × 報告された本数',
  'gateway.audit.videoSource.unknown': '不明',
  'gateway.audit.videoSource.countLimit':
    '本数が保存上限に達しました。元の本数はより多い可能性があります',
  'gateway.audit.videoSource.durationLimit':
    '時間が保存上限に達しました。元の時間はより長い可能性があります',
  'gateway.audit.col.videos.tip': '{videos} 本の動画 / {seconds} 秒',
  'gateway.audit.col.videosWithSize.tip':
    '{videos} 本の動画 / {seconds} 秒 · {width}×{height}',
  'gateway.audit.col.audioSpeech.tip': 'TTS: {characters} 文字',
  'gateway.audit.col.audioTranscription.tip': 'STT: {seconds} 秒',
  'gateway.audit.col.duration': '所要時間',
  'gateway.audit.col.duration.tip':
    'リクエスト時間 / {ttft}（最初のレスポンスまでの時間）。2 行目は {tps}（デコード速度、最初のトークン以降の毎秒トークン数）。ストリーミングの数値のみ。',
  'gateway.audit.col.tps': 'tokens/s',
  'gateway.audit.col.ttft.tip':
    '{ttft}：リクエスト到着から最初のレスポンス chunk までの時間。ストリーミングリクエストのみ。',
  'gateway.audit.col.ttft': 'TTFT',
  'gateway.audit.upstreamResponseId': 'レスポンス ID: {id}',
  'gateway.audit.provider': 'プロバイダー：{name}',
  'gateway.audit.cluster': 'クラスター: {name}',
  'gateway.audit.status.allOf': '{status}すべて',
  'gateway.audit.status.ok': '成功',
  'gateway.audit.status.failed': '失敗',
  'gateway.audit.archived': 'アーカイブ済み',
  'gateway.audit.link': '監査を表示',

  // --- Gateway > Priority Classes: what a request priority is granted as ---
  'gateway.priorityClasses.add': 'クラスを追加',
  'gateway.priorityClasses.edit': 'クラスを編集',
  'gateway.priorityClasses.delete.tips':
    'ユーザーや API キーに付与済みのクラスは削除できません。先に割り当てを変更してください。',
  'gateway.priorityClasses.filter.name': '名前で検索',
  'gateway.priorityClasses.builtin': '組み込み',
  'gateway.priorityClasses.table.name': 'クラス',
  'gateway.priorityClasses.table.value': '値',
  'gateway.priorityClasses.form.rule.name':
    '小文字で始め、a-z、0-9、-、_ のみを使用してください（最大 32 文字）。',
  'gateway.priorityClasses.form.name.placeholder': '小文字で、例: realtime',
  'gateway.priorityClasses.form.value.description':
    '-100 から 100 の間。値が大きいほど緊急で、0 が基準です。1 つの値が属するクラスは 1 つだけです。',
  'gateway.priorityClasses.default': 'デフォルト',
  'gateway.priorityClasses.setDefault': 'デフォルトに設定',
  'gateway.priorityClasses.builtin.urgent':
    'キューの先頭：ほかのすべてより先に処理すべき対話型リクエスト。本当に必要な場合のみ付与してください。',
  'gateway.priorityClasses.builtin.elevated':
    '基準より上：レイテンシに敏感なオンラインサービス。',
  'gateway.priorityClasses.builtin.baseline':
    '基準：優先度を指定しないリクエストはここで実行され、新規ユーザーに付与される既定値です。',
  'gateway.priorityClasses.builtin.deferred':
    '基準より下：待ち時間を受け入れられるリクエスト。'
};
