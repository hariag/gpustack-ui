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
  'gateway.audit.filter.method': 'リクエストメソッド',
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
    '入力（キャッシュミス）{input} · キャッシュヒット {cached} · 出力 {output}',
  'gateway.audit.col.tokens.tip':
    '入力トークン数（括弧内はキャッシュヒット数）と出力トークン数です。色分けしたバーはキャッシュミス、キャッシュヒット、出力の割合を示します。メディアのリクエストでは、画像の枚数とピクセル数、動画の本数と長さ、TTS の文字数、または STT の音声の長さを表示します。',
  'gateway.audit.col.images.tip': '{images} 枚の画像 / {pixels} ピクセル',
  'gateway.audit.col.videos.tip': '{videos} 本の動画 / {seconds} 秒',
  'gateway.audit.col.videosWithSize.tip':
    '{videos} 本の動画 / {seconds} 秒 · {width}×{height}',
  'gateway.audit.col.audioSpeech.tip': 'TTS: {characters} 文字',
  'gateway.audit.col.audioTranscription.tip': 'STT: {seconds} 秒',
  'gateway.audit.col.duration': '所要時間',
  'gateway.audit.col.duration.tip':
    'リクエストの所要時間 / {ttft}（最初の応答までの時間）です。2 行目には {tps}（最初のトークンの後に 1 秒あたりに生成されるトークン数で表すデコード速度）を表示します。ストリーミング関連の値はストリーミングリクエストでのみ表示されます。',
  'gateway.audit.col.tps': 'tokens/s',
  'gateway.audit.col.ttft.tip':
    '{ttft}：リクエストを受け付けてから応答の最初のチャンクを受信するまでの時間です。ストリーミングリクエストでのみ表示されます。',
  'gateway.audit.col.ttft': 'TTFT',
  'gateway.audit.upstreamResponseId': 'レスポンス ID: {id}',
  'gateway.audit.provider': 'プロバイダー：{name}',
  'gateway.audit.cluster': 'クラスター: {name}',
  'gateway.audit.status.allOf': '{status}（すべて）',
  'gateway.audit.status.ok': '成功',
  'gateway.audit.status.failed': '失敗',
  'gateway.audit.archived': 'アーカイブ済み',
  'gateway.audit.link': '監査を表示',

  // --- Gateway > Priority Classes: what a request priority is granted as ---
  'gateway.priorityClasses.unsupported':
    '現在のバックエンドはリクエスト優先度クラスに対応していません。設定するには、バックエンドをアップグレードしてください。',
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
  'gateway.priorityClasses.form.name.placeholder':
    '半角英小文字（例：realtime）',
  'gateway.priorityClasses.form.value.description':
    '-100～100 の範囲で指定します。値が大きいほど優先度が高く、基準値は 0 です。同じ値を複数のクラスには割り当てられません。',
  'gateway.priorityClasses.default': 'デフォルト',
  'gateway.priorityClasses.setDefault': 'デフォルトに設定',
  'gateway.priorityClasses.builtin.urgent':
    'キューの先頭：ほかのすべてより先に処理すべき対話型リクエスト。本当に必要な場合のみ付与してください。',
  'gateway.priorityClasses.builtin.elevated':
    '基準より上：レイテンシーに敏感なオンラインサービス。',
  'gateway.priorityClasses.builtin.baseline':
    '基準：優先度を指定しないリクエストはここで実行され、新規ユーザーに付与される既定値です。',
  'gateway.priorityClasses.builtin.deferred':
    '基準より下：キューでの待ち時間を許容できるリクエスト。'
};
