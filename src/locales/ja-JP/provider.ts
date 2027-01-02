export default {
  'providers.title': 'プロバイダー',
  'providers.button.add': 'プロバイダーを追加',
  'providers.button.clone': 'プロバイダーを複製',
  'providers.row.renderError': 'この項目は表示できません。',
  'providers.form.tokens.savedTokenlessWarning':
    'このプロバイダーには API キーが保存されていません。モデルの取得とテストには現在キーが必要です。モデルは手動で追加できます。',
  'providers.table.builtin': '組み込み',
  'providers.table.providerName': 'プロバイダー',
  'providers.table.models': 'モデル',
  'providers.table.proxy': 'プロキシ',
  'providers.form.tokens.title': 'API キー',
  'providers.form.tokens.add': 'API キーを追加',
  'providers.form.models.add': 'モデルを追加',
  'providers.form.proxy.enable': 'プロキシを有効化',
  'providers.form.proxy.url': 'プロキシ URL',
  'providers.form.proxy.timeout': 'プロキシのタイムアウト（秒）',
  'providers.form.customConfig': 'カスタム設定',
  'providers.form.model.test': 'テスト',
  'providers.form.model.test.tips': '接続テスト（LLM のみ）',
  'providers.form.target.placeholder': 'プロバイダー/モデル',
  'providers.form.fallback.token': 'フォールバック用 API キー',
  'providers.form.custombeckendUrl': 'カスタムベース URL',
  'providers.form.claudeCustomUrl': 'カスタム API URL',
  'providers.form.claudeCustomUrl.tips':
    '設定すると、このプロバイダーは Anthropic プロトコル（/v1/messages）のみを提供し、OpenAI 形式のリクエストは変換されません。空欄にすると、OpenAI プロトコル経由で api.anthropic.com を使用します。',
  'providers.form.qwenDomain': 'カスタムドメイン',
  'providers.form.qwenDomain.tips':
    '任意です。ドメインは Alibaba Cloud Model Studio（DashScope）のコンソールで対象のワークスペースを開くと確認できます（例：maas.aliyuncs.com）。既定ドメインの dashscope.aliyuncs.com では互換モードの画像生成 API を利用できないため、画像モデルにはワークスペースのドメインを指定してください。',
  'providers.form.qwenDomain.imageNotice':
    'image カテゴリーのモデルが選択されています。既定ドメインの dashscope.aliyuncs.com では互換モードの画像生成 API を利用できません。上の「カスタムドメイン」に DashScope ワークスペースのドメインを指定してください。指定しない場合、画像のリクエストで 404 エラーが発生します。',
  'providers.form.more': 'ほか {count} 件',
  'providers.form.addAll': 'すべて追加',
  'providers.form.rules.models': 'モデルを 1 つ以上選択してください',
  'providers.form.rules.tokens': '有効な API キーを入力してください',
  'providers.form.rules.model': 'モデルを選択してください',
  'providers.form.rules.absoluteHttpUrl':
    'http:// または https:// で始まる完全な URL を入力してください。ポートを指定する場合は番号も含めてください（例：https://gateway.example.com:8080）。',
  'providers.form.rules.openaiCustomUrl':
    'プロトコルとパスを含む完全な URL を入力してください（例：https://gateway.example.com:8080/v1）。',
  'providers.form.rules.claudeCustomUrl.credentials':
    'URL にユーザー名やパスワードなどの認証情報を含めないでください。リクエストごとに Host ヘッダーに含まれて送信されるおそれがあります。アクセスキーはプロバイダーの「API キー」欄に入力してください。',
  'providers.form.rules.claudeCustomUrl.query':
    '指定できるのはオリジンと任意のパスプレフィックスのみです。クエリ文字列（?…）やフラグメント（#…）は破棄されます。',
  'providers.form.rules.qwenDomain':
    'ドメイン名のみを入力してください。ポートが 443 以外の場合はポート番号も指定してください（例：maas.aliyuncs.com、my-gateway.example.com:8443）。',
  'providers.form.model.duplicate': '同じモデルがすでに存在します',
  'providers.table.registerRoute': 'ルートを登録',
  'providers.form.azureServiceUrl': 'Azure OpenAI Service の URL',
  'providers.form.ollamaServerHost': 'Ollama サーバーのホスト',
  'providers.form.ollamaServerPort': 'Ollama サーバーのポート',
  'providers.form.hunyuanAuthId': 'Hunyuan 認証 ID',
  'providers.form.hunyuanAuthKey': 'Hunyuan 認証キー',
  'providers.form.cloudflareAccountId': 'Cloudflare アカウント ID',
  'providers.form.targetLang': '翻訳先の言語',
  'providers.form.modelVersion': 'モデルのバージョン',
  'providers.form.tritonDomain': 'Triton Server のドメイン',
  'providers.form.modelVersion.tips':
    'Triton Server で使用するモデルのバージョンを指定します。',
  'providers.form.tritonDomain.tips':
    'Triton Server のデプロイにリクエストを送信するためのドメインです。',
  'providers.form.awsRegion': 'AWS リージョン',
  'providers.form.systemoneEndpoint': 'カスタムベース URL',
  'providers.form.systemoneEndpoint.tips':
    'Jev 互換の意思決定サービスのベース URL を指定します（任意）。パスは不要です（例：http://jev.example.com:8010）。空欄の場合は TypeSafe のマネージドサービス https://api.typesafe.ai を使用します。',
  'providers.form.decision': '意思決定',
  'providers.form.decisionTest.tips':
    '意思決定サービスを 1 回呼び出し、接続先、トークン、意思決定用のパスをまとめて検証します。'
};
