export default {
  'playground.provider.external': '外部プロバイダー',
  'playground.provider.notice':
    '会話履歴を含むメッセージが外部プロバイダーに送信されます。料金が発生する場合があります。',
  'playground.provider.params':
    'プロバイダーが指定のパラメーターを受け付けませんでした。モデルと生成設定を確認してください。',
  'playground.provider.credential':
    'プロバイダーの認証に失敗しました。管理者にプロバイダーの API キーの確認を依頼してください。',
  'playground.provider.balance':
    'プロバイダーの残高が不足しています。管理者にお問い合わせください。',
  'playground.provider.denied':
    'プロバイダーからこのモデルへのアクセスが許可されていません。管理者にお問い合わせください。',
  'playground.provider.model':
    'プロバイダー側でモデルが見つかりません。モデル名とエンドポイントを確認してください。',
  'playground.provider.rate':
    'プロバイダーのレート制限に達しました。しばらくしてから再試行してください。',
  'playground.provider.timeout':
    'プロバイダーからの応答がタイムアウトしました。しばらくしてから再試行してください。',
  'playground.provider.failed':
    'プロバイダー側でリクエストを処理できませんでした。しばらくしてから再試行してください。',
  'playground.ocr.task': '認識タスク',
  'playground.ocr.task.placeholder':
    '抽出したいテキスト、表、フィールドを指定してください',
  'playground.ocr.prompt.plain':
    '画像内の読み取れる文字をすべて、原文の言語と読む順序を保って抽出してください。説明を加えず、プレーンテキストだけを出力してください。',
  'playground.ocr.prompt.markdown':
    '原文の言語、見出しの階層、リスト、表の構造を保ったまま、文書を Markdown に変換してください。',
  'playground.ocr.prompt.tables':
    'すべての表を原文の順序で抽出し、表ごとに Markdown 形式で出力してください。列見出しと各セルの内容を保持してください。',
  'playground.ocr.prompt.json':
    '文書の内容を有効な JSON 形式で抽出してください。原文の項目名と値を保持し、JSON だけを出力してください。',
  'playground.ocr.template': 'タスクテンプレート',
  'playground.ocr.template.plain': 'プレーンテキストを抽出',
  'playground.ocr.template.markdown': '文書の構造を保持',
  'playground.ocr.template.tables': '表を抽出',
  'playground.ocr.template.json': '構造化データを抽出',
  'playground.ocr.input': '入力ファイル',
  'playground.ocr.upload':
    'クリックしてアップロードするか、ここにファイルをドラッグ＆ドロップ',
  'playground.ocr.preview': 'ファイルのプレビュー',
  'playground.ocr.pages': '認識するページ',
  'playground.ocr.pagesHint': '例：1-3,5（空欄の場合は先頭の 8 ページ）',
  'playground.ocr.page': '{page} ページ',
  'playground.ocr.fileLimit':
    '画像 8 枚まで、または PDF 1 ファイル、合計 32 MiB まで',
  'playground.ocr.imageLimit': '画像 8 枚まで、合計 32 MiB まで',
  'playground.ocr.result': '認識結果',
  'playground.ocr.recognizing': '認識中',
  'playground.ocr.clear': 'クリア',
  'playground.ocr.recognize': '認識を開始',
  'playground.ocr.stop': '停止',
  'playground.ocr.parameters': '認識設定',
  'playground.ocr.imageMode': '画像モード',
  'playground.ocr.return_markdown': 'Markdown を返す',
  'playground.ocr.return_layout_json': 'レイアウト JSON を返す',
  'playground.ocr.formula': '数式を認識',
  'playground.ocr.table': '表を認識',
  'playground.ocr.error.request':
    '認識に失敗しました。モデルと入力ファイルを確認してください。',
  'playground.ocr.error.render':
    'ファイルをプレビューできません。形式またはページ範囲を確認してください。',
  'playground.ocr.error.format':
    'このモデルは指定したファイル形式に対応していません。',
  'playground.ocr.result.empty':
    'ファイルをアップロードして認識を開始すると、ここに結果が表示されます。',
  'playground.ocr.result.rendered': 'プレビュー',
  'playground.ocr.result.layout': 'レイアウト',
  'playground.ocr.result.raw': '原文',
  'playground.ocr.result.no_layout': 'レイアウトの座標が返されませんでした。',
  'playground.ocr.system': 'システムプロンプト',
  'playground.ocr.systemHint': '出力言語、形式、ルールを指定できます（任意）',
  'playground.ocr.fit': '幅に合わせる',
  'playground.ocr.actual': '実際のサイズ',
  'playground.ocr.save': '結果をダウンロード',
  'playground.ocr.generation': '生成パラメーター',
  'playground.ocr.mineru':
    '文書のレイアウトを自動で解析し、テキスト、表、数式を抽出します。',
  'playground.ocr.empty':
    'デプロイ済みの OCR モデルを選ぶと認識を開始できます。先にファイルをアップロードしてプレビューすることもできます。',
  'playground.audio.operation': '操作',
  'playground.audio.operation.transcription': '文字起こし',
  'playground.audio.operation.vad': 'FSMN-VAD',
  'playground.audio.operation.punctuation': 'CT-PUNC',
  'playground.audio.operation.diarization': 'CAM++',
  'playground.audio.usage.transcription.title': '音声の文字起こし',
  'playground.audio.usage.transcription.description':
    '音声ファイルをアップロードするか録音すると、文字起こしの結果を区間ごとに確認できます。',
  'playground.audio.usage.transcription.output':
    '文字起こししたテキスト、またはタイムスタンプ付きの区間別データ',
  'playground.audio.usage.vad.title': '音声区間検出',
  'playground.audio.usage.vad.description':
    '音声区間の開始・終了時刻を検出します。',
  'playground.audio.usage.vad.output': '音声区間 JSON',
  'playground.audio.usage.punctuation.title': '句読点の復元',
  'playground.audio.usage.punctuation.description':
    '句読点のないテキストを文に区切り、句読点を自動で補います。',
  'playground.audio.usage.punctuation.output': '句読点付きテキスト',
  'playground.audio.usage.diarization.title': '話者分離',
  'playground.audio.usage.diarization.description':
    '話者ごとに音声を分け、それぞれの発話区間を確認します。',
  'playground.audio.usage.diarization.output': '話者別の発話区間 JSON',
  'playground.audio.usage.input': '入力',
  'playground.audio.usage.output': '出力',
  'playground.audio.usage.endpoint': 'エンドポイント',
  'playground.audio.example.load': '例を読み込む',
  'playground.audio.enhance': '文字起こしの精度向上',
  'playground.audio.dedup': '重複区間を除去',
  'playground.audio.diagnostics': '診断情報を含める',
  'playground.audio.speakerEmbedding': '話者ベクトルを含める',
  'playground.audio.speakerEmbedding.result': '話者ベクトル',
  'playground.audio.hotword': 'ホットワード',
  'playground.audio.hotword.description':
    '1 行に 1 語ずつ入力してください（例：范特科技）',
  'playground.audio.postprocessHotwords': 'ホットワードの誤認識を修正',
  'playground.audio.postprocessHotwords.description':
    '「元の語=>置換後の語」の形式で 1 行に 1 件ずつ入力してください',
  'playground.audio.responseFormat': '応答形式',
  'playground.audio.timestampGranularities': 'タイムスタンプの粒度',
  'playground.audio.chunkSize': 'チャンクの長さ（秒）',
  'playground.audio.operation.text.placeholder':
    '句読点を補うテキストを入力してください',
  'playground.audio.operation.text.required': 'テキストを入力してください',
  'playground.audio.operation.audio.required':
    '音声ファイルをアップロードするか録音してください。',
  'playground.audio.source': '音声入力',
  'playground.audio.textSource': 'テキスト入力',
  'playground.audio.run': '処理を開始',
  'playground.audio.unsupported':
    'この操作には音声処理の拡張機能に対応した FunASR モデルが必要です。パラメーター欄でモデルを切り替えてください。',
  'playground.audio.empty': '結果がここに表示されます',
  'playground.audio.upload': '音声をアップロード',
  'playground.audio.result': '処理結果',
  'playground.audio.details': 'セグメント',
  'playground.audio.text': 'テキスト',
  'playground.audio.error':
    '処理に失敗しました。入力内容とモデルの状態を確認してください。',
  'playground.audio.recording.https':
    '録音するには HTTPS でアクセスしてください。現在は音声ファイルをアップロードできます。',
  'playground.audio.recording': '録音中',
  'playground.video.extraParams': 'カスタムパラメーター（JSON）',
  'playground.video.extraParams.tips':
    'モデル固有のパラメーターを JSON オブジェクトで指定できます。空欄のままでも構いません。',
  'playground.video.extraParams.invalid':
    '有効な JSON オブジェクトを入力するか、空欄にしてください。',
  'playground.video.extraParams.conflict':
    '以下のパラメーターはフォームで設定します：{keys}。',
  'playground.video.cancelGeneration': '生成をキャンセル',
  'playground.video.clearRecord': '履歴を消去',
  'playground.video.clearTitle':
    'このブラウザーに保存した動画の履歴を消去しますか？',
  'playground.video.clearConfirm':
    'このブラウザーに保存した動画 ID とパラメーターを消去します。現在のタスクとプレビューはこのページに残ります。',
  'playground.video.cacheUnavailable':
    'ブラウザーに保存された動画の履歴にアクセスできません。',
  'playground.video.task.t2va': 'テキストから動画を生成',
  'playground.video.task.fl2va': '最初と最後のフレームから動画を生成',
  'playground.video.task.ref2va': '参照素材から動画を生成',
  'playground.video.tasks.preview': '動画プレビュー',
  'playground.video.tasks.playbackError':
    'ブラウザーでこの動画を再生できませんでした。',
  'playground.video.loading': '動画を読み込み中…',
  'playground.video.tasks.status.queued': 'キューで待機中',
  'playground.video.tasks.status.in_progress': '生成中',
  'playground.video.tasks.status.completed': '完了',
  'playground.video.tasks.status.failed': '失敗',
  'playground.video.tasks.status.cancelled': 'キャンセル済み',
  'playground.video.tasks.status.expired': '期限切れ',

  'playground.params.aspectRatio': 'アスペクト比',
  'playground.params.modelDefault': 'モデルの既定値',
  'playground.image.compare.invalidParameters':
    '次のパラメーターを確認してください：{fields}。',
  'playground.image.compare.applyFailed':
    '次のモデルにパラメーターを適用できませんでした：{models}。',
  'playground.system.tips': 'ここにシステムメッセージを入力',
  'playground.title': '体験センター',
  'playground.system': 'システム',
  'playground.systemMessage': 'システムメッセージ',
  'playground.user': 'ユーザー',
  'playground.assistant': 'AI アシスタント',
  'playground.newMessage': '新しいメッセージ',
  'playground.viewcode': 'コードを表示',
  'playground.model': 'モデル',
  'playground.parameters': 'パラメーター',
  'playground.viewcode.info':
    '以下のコードを使用して、現在のプロンプトと設定をアプリケーションに統合できます。',
  'playground.completion': '補完',
  'playground.prompt': 'プロンプト',
  'playground.timeToFirstToken': '最初のトークンを出力するまでの時間',
  'playground.timePerOutputToken': '1 トークンあたりの生成時間',
  'playground.tokenusage': 'トークン使用量',
  'models.openinplayground': '体験センターで開く',
  'playground.tokenoutput': '出力',
  'playground.cachehitrate': 'キャッシュヒット率',
  'playground.cached': 'キャッシュヒット',
  'playground.cachewrite': 'キャッシュへの書き込み',
  'playground.params.temperature.tips':
    '出力のランダム性を調整します。温度を下げると出力のばらつきが小さくなり、0 に近づくほど同じ結果が出やすくなります。',
  'playground.params.maxtokens.tips':
    '生成できるトークン数の上限です。入力と出力のトークン数の合計は、モデルのコンテキスト長を超えることはできません。',
  'playground.params.topp.tips':
    '累積確率で候補を絞り、出力の多様性を調整します。0.5 の場合、確率が高い順に累積確率が 50% 以上になるまでトークンを選び、その中からサンプリングします。',
  'playground.params.seed.tips':
    'シード値を指定すると、同じシード値とパラメーターで繰り返しリクエストしたときに、可能な限り同じ結果が得られるようにサンプリングします。完全な一致は保証されません。',
  'playground.params.stop.tips':
    'あらかじめ定義された文字列、またはユーザーが指定した文字列です。出力にこの文字列が現れると、モデルはトークンの生成を停止します。',
  'playground.viewcode.tips':
    'API キーは {here} で確認できます。環境変数またはシークレット管理ツールを使用して、アプリケーションにキーを渡してください。',
  'playground.viewcode.here': 'こちら',
  'playground.delete.img': '画像を削除',
  'playground.img.upload': '画像をアップロード',
  'playground.img.upload.success': 'アップロードが完了しました',
  'playground.img.upload.error': 'アップロードに失敗しました',
  'playground.toolbar.clearmsg': 'メッセージをクリア',
  'playground.toolbar.autoplay': '自動再生',
  'playground.toolbar.prompts': 'プロンプト',
  'playground.toolbar.compare2Model': '2 つのモデルを比較',
  'playground.toolbar.compare3Model': '3 つのモデルを比較',
  'playground.toolbar.compare4Model': '4 つのモデルを比較',
  'playground.toolbar.compare6Model': '6 つのモデルを比較',
  'playground.input.holder': '<kbd>/</kbd> キーを押して入力を開始',
  'playground.input.prompt.holder': '<kbd>/</kbd> キーを押してプロンプトを入力',
  'playground.input.keyword.holder': '<kbd>/</kbd> キーを押してクエリを入力',
  'playground.input.text.holder': '<kbd>/</kbd> キーを押してテキストを入力',
  'playground.compare.apply': '適用',
  'playground.compare.applytoall': 'すべてのモデルに適用',
  'playground.composer.send': '送信',
  'playground.composer.keys': 'Enter で送信、Shift + Enter で改行',
  'playground.fields.temperature': '温度 · Temperature',
  'playground.fields.maxTokens': '最大出力トークン数',
  'playground.fields.topP': 'Top P（核サンプリング）',
  'playground.fields.frequency': '頻度ペナルティ',
  'playground.fields.presence': '存在ペナルティ',
  'playground.fields.reasoning': '推論の強度',
  'playground.fields.seed': 'シード値',
  'playground.fields.stop': '停止シーケンス',
  'playground.sample.document': 'サンプルの帳票（中国語）',
  'playground.sample.audio': 'サンプルの会話（中国語）',
  'playground.sample.error': 'サンプルを読み込めません。再試行してください。',
  'playground.starter.knowledge': '推論の基本',
  'playground.starter.code': '指標の計算',
  'playground.starter.translation': '運用のお知らせ',
  'playground.embedding.emptyChart':
    '2 件以上の文書を送信すると、ここで埋め込みベクトルの分布を比較できます。',
  'playground.embedding.emptyJson':
    '文書を送信すると、埋め込みベクトルがここに JSON 形式で表示されます。',
  'playground.availability.empty': '利用可能な{type}モデルがありません',
  'playground.availability.deploy':
    'モデルカタログからモデルを選んでデプロイし、起動後にこの一覧を更新してください。',
  'playground.availability.access':
    'モデルの状態とアクセス権を管理者に確認してから、一覧を更新してください。',
  'playground.availability.error': 'モデル一覧の取得に失敗しました',
  'playground.availability.retry':
    '入力内容は保持されます。時間をおいて再試行してください。',
  'playground.model.noavailable': '利用可能なモデルがありません',
  'playground.model.noavailable.tips':
    '最初にモデルをデプロイしてください。埋め込み専用モデルは使用できません。',
  'playground.params.counts': 'カウント',
  'playground.params.quality': '品質',
  'playground.params.style': 'スタイル',
  'playground.params.size': 'サイズ',
  'playground.params.voice': '音声',
  'playground.params.format': '形式',
  'playground.params.speed': '再生速度',
  'playground.params.language': '言語',
  'playground.params.width': '幅',
  'playground.params.height': '高さ',
  'playground.params.custom': 'カスタム',
  'playground.params.empty.tips': '生成された画像はここに表示されます。',
  'playground.video.empty.tips': '生成された動画はここに表示されます。',
  'playground.video.generating': '生成中…',
  'playground.video.taskUnsupported':
    'このデプロイには、体験センターで実行できるタスクがありません。モデルの構成を確認するか、API で参照素材を指定して生成してください。',
  'playground.video.firstFrame': '最初のフレーム',
  'playground.video.lastFrame': '最後のフレーム',
  'playground.video.media.uploadImage': '画像をアップロード',
  'playground.video.keyframes.required':
    '最初のフレームと最後のフレームの少なくとも一方を指定してください。',
  'playground.video.references': '参照メディア',
  'playground.video.references.required':
    '参照素材の URL を入力するか、ファイルをアップロードしてください。',
  'playground.video.references.visualRequired':
    '参照画像または参照動画を少なくとも 1 件指定してください。',
  'playground.video.media.image': '画像',
  'playground.video.media.video': '動画',
  'playground.video.media.audio': '音声',
  'playground.video.media.url': 'HTTP(S) URL を入力',
  'playground.video.media.invalid':
    '有効な HTTP または HTTPS URL を入力してください。',
  'playground.video.media.formats':
    '{formats}（1 ファイルあたり {size} MiB まで）',
  'playground.params.refImage': '参照画像',
  'playground.params.refImage.tips':
    '画像の URL を入力するか、PNG または JPEG をアップロードしてください。',
  'playground.params.refImage.invalid':
    '有効な HTTP または HTTPS の画像 URL を入力してください。',
  'playground.params.standard': '標準',
  'playground.params.hd': 'HD',
  'playground.params.style.vivid': '鮮やか',
  'playground.params.style.natural': '自然',
  'playground.embedding.documents': 'ドキュメント',
  'playground.embedding.addtext': '文書を追加',
  'playground.embedding.inputyourtext': 'テキストを入力するか画像を追加',
  'playground.embedding.output': '出力',
  'playground.embedding.chart': 'グラフ',
  'playground.document.label': '文書 {index}',
  'playground.document.clear': '文書 {index} の内容をクリア',
  'playground.document.delete': '文書 {index} を削除',
  'playground.document.upload': '文書 {index} に画像をアップロード',
  'playground.rerank.clearQuery': 'クエリをクリア',
  'playground.rerank.query': 'クエリ',
  'playground.rerank.rank': 'ランク',
  'playground.rerank.score': 'スコア',
  'playground.rerank.query.holder': 'クエリを入力してください',
  'playground.rerank.topN.placeholder': '空欄の場合はすべての文書を返します',
  'playground.rerank.topN.tips':
    '関連度の高い順に返す文書の上限数です。空欄の場合はすべての文書を返します。',
  'playground.image.prompt': 'プロンプトを入力',
  'playground.audio.textinput': 'テキスト入力',
  'playground.audio.texttospeech': 'テキストから音声へ',
  'playground.audio.speechtotext': '音声からテキストへ',
  'playground.audio.texttospeech.tips': '生成された音声はここに表示されます',
  'playground.audio.speechtotext.tips':
    '音声ファイルをアップロードするか録音を開始してください',
  'playground.audio.enablemic':
    '録音を開始するには、ブラウザーにマイクへのアクセスを許可してください。',
  'playground.audio.enablemic.doc': '参考ドキュメント',
  'playground.audio.startrecord': '録音を開始',
  'playground.audio.stoprecord': '録音を停止',
  'playground.audio.generating.tips':
    '生成されたテキストはここに表示されます。',
  'playground.audio.uploadfile.tips':
    '音声ファイルをアップロードしてください。対応形式：{formats}',
  'playground.input.multiplePaste': '一括入力',
  'playground.input.multiplePaste.tips':
    '有効にすると、貼り付けたテキストが改行ごとに分割され、フォームに 1 行ずつ別の項目として追加されます。',
  'playground.audio.button.generate': 'テキストを生成',
  'playground.multiple.on': '有効',
  'playground.multiple.off': '無効',
  'playground.image.params.sampler': 'サンプリング方式',
  'playground.image.params.schedule': 'スケジューリング方式',
  'playground.image.params.samplerSteps': 'サンプリングステップ数',
  'playground.image.params.seed': 'シード',
  'playground.image.params.randomseed': '乱数シード',
  'playground.image.params.negativePrompt': 'ネガティブプロンプト',
  'playground.image.params.cfgScale': 'プロンプトのガイダンススケール',
  'playground.image.params.custom': '詳細設定',
  'playground.image.params.custom.tips': 'API 形式',
  'playground.image.params.openai': 'OpenAI 互換',
  'playground.embedding.handler.tips': '高さを調整',
  'playground.embedding.pcatips1':
    'PCA（主成分分析）は、埋め込みベクトルの次元を削減し、視覚化を容易にします。',
  'playground.embedding.pcatips2':
    'グラフ上の 2 点が近いほど、対応する文書の類似度が高いことを示します。',
  'playground.audio.button.play': '再生',
  'playground.audio.button.download': 'ダウンロード',
  'playground.audio.button.stop': '停止',
  'playground.image.prompt.random': 'ランダムプロンプト',
  'playground.audio.button.fast': '早送り',
  'playground.audio.button.slow': 'スロー再生',
  'playground.audio.generating': '生成中',
  'playgorund.audio.voice.error':
    '音声を利用できません。モデルを初期化している可能性があります。しばらくしてからページを再読み込みしてください。',
  'playground.params.size.description':
    '生成画像の最大サイズはモデルのデプロイパラメーターによって決まります。 <a href="https://www.fanttec.com/" target="_blank" rel="noopener noreferrer">范特科技 公式サイト</a>',
  'playground.documents.verify.embedding': '文書を 2 件以上入力してください。',
  'playground.documents.verify.rerank': '文書の内容を入力してください。',
  'playground.image.guidance.tip':
    'ガイダンススケールは、画像の品質と多様性に影響を与えます。',
  'playground.image.cfg_scale.tip':
    '分類器なしガイダンス（CFG）の強度です。生成画像がプロンプトにどの程度従うかを調整します。',
  'playground.image.strength.tip':
    '値が高いほど、元の画像への変更が大きくなります。',
  'playground.image.edit.tips':
    'クリックするか、ここに画像をドラッグ＆ドロップしてアップロード',
  'playground.image.saveMask': 'マスクを保存',
  'playground.image.negativeMask': 'マスクを反転',
  'playground.image.brushSize': 'ブラシサイズ',
  'playground.image.download': '画像をダウンロード',
  'playground.image.generate': '画像を生成',
  'playground.image.edit': '画像を編集',
  'playground.image.fitview': '画面に合わせる',
  'playground.chat.aithought': '思考プロセス',
  'playground.chat.thinking': '思考中…',
  'playground.image.mask.uploaded': 'マスクがアップロードされました',
  'playground.image.mask.upload':
    'マスクをアップロードすると、それ以降はマスクを描画できません。',
  'playground.params.frequency_penalty.tips':
    '−2.0～2.0 の値を指定します。正の値にすると、これまでの出現頻度が高いトークンほど強く抑制され、同じ内容がそのまま繰り返されにくくなります。',
  'playground.params.presence_penalty.tips':
    '−2.0～2.0 の値を指定します。正の値にすると、すでに一度でも出現したトークンが抑制され、新しい話題が出やすくなります。',
  'playground.image.origin': '元の画像',
  'playground.image.mask': 'マスク',
  'playground.image.negativeMask.tips':
    '1. この項目を選択するとマスクを描画できなくなるため、先にマスクを描いてください。\n2. マスク画像をアップロードすると、新しいマスクは生成できません。',
  'playground.model.noavailable.tips2':
    '目的のモデルが表示されない場合は、モデルが正常に稼働し、正しく分類されているかを確認してください。分類に誤りがある場合は、モデルを編集してカテゴリーを変更してください。',
  'playground.rerank.query.validate': 'クエリを入力してください。',
  'playground.image.generate.error':
    'エラーが発生し、画像を生成できませんでした。',
  'playground.uploadfile.sizeError':
    'ファイルサイズが上限の {size} を超えています。',
  'playground.uploadImage.url.invalid':
    '画像の直リンクを入力してください（例：https://…/image.png）。Esc キーでキャンセルできます。',
  'playground.uploadImage.url.holder': '画像の URL を入力',
  'playground.uploadImage.url.button': 'URL から画像を追加',
  'playground.params.duration': '長さ（秒）',
  'playground.params.resolution': '解像度',
  'playground.params.taskType': 'タスクの種類',
  'playground.params.instructions': '指示',
  'playground.params.instructions.tips': '声のスタイルや感情に関する指示',
  'playground.params.maxTokens': '最大生成トークン数',
  'playground.params.refAudio': '参照音声',
  'playground.params.refAudio.tips':
    '参照音声の URL を入力するか、音声ファイルをアップロードしてください。',
  'playground.params.refAudio.text':
    '参照音声の文字起こし（文脈内学習モード用）',
  'playground.params.refAudio.vectorMode':
    '話者埋め込みのみを使用（文脈内学習なし）',
  'playground.params.streamMode': 'ストリーミング出力を有効にする',
  'playground.speech.rules.refAudio':
    '参照音声の文字起こしを入力するか、「話者埋め込みのみを使用」を選択してください。',
  'playground.decision.state': '状態',
  'playground.decision.state.tooltip':
    '意思決定の前提となる状況をプレーンテキスト、JSON オブジェクト、または配列（例：チャットメッセージ）で記述します。',
  'playground.decision.state.invalidJson': 'JSON が無効です: {message}',
  'playground.decision.state.required': '状態を入力してください。',
  'playground.decision.run.noModel': '実行するにはモデルを選択してください。',
  'playground.decision.run': '意思決定を実行',
  'playground.decision.run.scope':
    '現在の状態とすべての質問に基づいて意思決定を行います。',
  'playground.decision.answers.expand': '回答を展開',
  'playground.decision.answers.collapse': '回答を折りたたむ',
  'playground.decision.answers.resize': '回答パネルの高さを調整',
  'playground.decision.answers.resize.tooltip':
    'ドラッグまたは矢印キーで高さを調整します。',
  'playground.decision.questions': '質問',
  'playground.decision.questions.type.choice': '選択式',
  'playground.decision.questions.type.score': '評点式',
  'playground.decision.questions.type.noul': 'はい／いいえ',
  'playground.decision.questions.format': '整形',
  'playground.decision.questions.invalidJson': 'JSON が無効です: {message}',
  'playground.decision.questions.notObject':
    '質問は JSON オブジェクトである必要があります。',
  'playground.decision.answers': '回答',
  'playground.decision.answers.placeholder':
    '実行するとここに意思決定の結果が表示されます。',
  'playground.decision.answers.empty': 'レスポンスに回答が含まれていません。',
  'playground.decision.answer.choice': '選択',
  'playground.decision.answer.score': 'スコア',
  'playground.decision.answer.confidence': '信頼度',
  'playground.decision.images.upload': '画像',
  'playground.decision.images.copyPlaceholder': 'プレースホルダーをコピー',
  'playground.decision.images.notReferenced': '未参照',
  'playground.decision.assets': 'アセット',
  'playground.decision.assets.tooltip':
    'assets マップとして送信する画像です。state または questions（指示、判定基準）の文字列から、プレースホルダー（例：img-1）で参照できます。',
  'playground.decision.assets.empty':
    'アセットはありません。画像をアップロードすると img-N で参照できます。',
  'playground.decision.assets.deletedStillReferenced':
    'アセットから削除しましたが、質問にはまだ {placeholders} への参照があります。必要に応じて質問を修正してください。',
  'playground.decision.error.incompatibleImageParam':
    'この推論エンジンは画像パラメーター「{field}」に対応していません。アップロードした画像を削除して再試行するか、対応する画像の入力形式を確認してください。',
  'playground.decision.error.incompatibleImageInput':
    'この推論エンジンは今回のリクエストの画像入力形式に対応していません。アップロードした画像を削除して再試行するか、このエンジンがサポートする画像入力形式を確認してください。',
  'playground.tool': 'ツール',
  'playground.tools.title': 'ツール',
  'playground.tools.tips':
    'ツールを有効にすると、組み込みのサンプルは会話に出てくる数値を使ってブラウザー上で計算します。カスタム関数の戻り値は手動で入力してください。',
  'playground.tools.example.token_throughput': 'トークンスループット',
  'playground.tools.example.cache_hit_rate': 'キャッシュヒット率',
  'playground.tools.example.mean_latency': 'リクエストの平均処理時間',
  'playground.decision.confidenceHint':
    '信頼度はモデルが個別に返すスコアです。下のパーセンテージは各選択肢の相対確率を示すため、信頼度とは異なる場合があります。',
  'playground.tools.examples': 'サンプル',
  'playground.tools.definition': '定義',
  'playground.tools.tag.builtin': '組み込み',
  'playground.tools.tag.custom': 'カスタム',
  'playground.tools.modal.addTitle': '関数を追加',
  'playground.tools.modal.editTitle': '関数を編集',
  'playground.tools.modal.customHint':
    "OpenAI 関数の JSON Schema（'{' name, description, parameters '}'）を記述するか、右側でサンプルを選んで編集してください。",
  'playground.tools.error.empty': 'ツール定義 JSON は空にできません。',
  'playground.tools.error.invalidJson':
    'JSON の形式が正しくありません：{message}',
  'playground.tools.error.mustBeObject':
    'ツール定義は JSON オブジェクトである必要があります。',
  'playground.tools.error.invalidType':
    'ツールの "type" は "function" である必要があります。',
  'playground.tools.error.missingFunction':
    'ツール定義には "function" オブジェクトが必要です。',
  'playground.tools.error.invalidName':
    '関数名 "name" は必須で、英数字・アンダースコア・ハイフンのみ使用できます（最大 64 文字）。',
  'playground.tools.error.duplicateName':
    '"{name}" という名前のツールは既に存在します。',
  'playground.tools.error.invalidParameters':
    '関数の "parameters" は JSON Schema オブジェクトである必要があります。',
  'playground.tools.error.invalidDescription':
    '関数の "description" は文字列である必要があります。',
  'playground.tools.error.invalidStrict':
    '関数の "strict" は真偽値である必要があります。',
  'playground.tools.error.schemaMustBeObject':
    '{field} はオブジェクトである必要があります。',
  'playground.tools.error.schemaMustBeObjectType':
    '{field} は "object" である必要があります。',
  'playground.tools.error.schemaInvalidType':
    '{field} は有効な JSON Schema 型（string、number、integer、boolean、object、array、null）またはそれらの配列である必要があります。',
  'playground.tools.error.schemaMustBeString':
    '{field} は文字列である必要があります。',
  'playground.tools.error.schemaMustBeBoolean':
    '{field} は真偽値である必要があります。',
  'playground.tools.error.schemaMustBeNumber':
    '{field} は数値である必要があります。',
  'playground.tools.error.schemaMustBePositiveNumber':
    '{field} は正の数値である必要があります。',
  'playground.tools.error.schemaMustBeNonNegativeInteger':
    '{field} は 0 以上の整数である必要があります。',
  'playground.tools.error.schemaMustBeStringArray':
    '{field} は文字列の配列である必要があります。',
  'playground.tools.error.schemaMustBeNonEmptyArray':
    '{field} は空でない配列である必要があります。',
  'playground.tools.error.schemaMustBeSchemaArray':
    '{field} にはスキーマオブジェクトを 1 件以上含む配列を指定してください。',
  'playground.tools.error.schemaInvalidItems':
    '{field} はスキーマオブジェクトまたはスキーマオブジェクトの配列である必要があります。',
  'playground.tools.error.schemaInvalidAdditionalProperties':
    '{field} は真偽値またはスキーマオブジェクトである必要があります。',
  'playground.tools.error.schemaTooDeep': '{field} のネストが深すぎます。',
  'playground.tools.error.emptyMockOutput':
    'ツールの模擬応答を入力してください。',
  'playground.tools.status.calling': '呼び出し中…',
  'playground.tools.status.completed': '完了',
  'playground.tools.status.error': 'エラー',
  'playground.tools.status.awaiting': '模擬応答を待機中',
  'playground.tools.arguments': '呼び出し時の引数',
  'playground.tools.result': '戻り値',
  'playground.tools.mockOutput': 'ツールの模擬応答',
  'playground.tools.mockOutput.hint':
    '会話を続けるには、模擬応答を JSON またはテキストで入力してください',
  'playground.tools.submitOutput': 'ツールの実行結果を送信'
};
