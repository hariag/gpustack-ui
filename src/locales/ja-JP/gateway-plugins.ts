export default {
  'tf.policy.input_limit': '入力文字数の制限',
  'tf.policy.input_limit.hint':
    '入力テキストや検索語が文字数の上限を超えると、送信前にリクエストを拒否します。',
  'tf.policy.keyword_block': '禁止語のブロック',
  'tf.policy.keyword_block.hint':
    'モデルへの入力、ツールの引数、検索結果に禁止語が含まれる場合はブロックします。',
  'tf.policy.pii_mask': '個人情報のマスキング',
  'tf.policy.pii_mask.hint':
    'テキスト内のメールアドレスや中国本土の携帯電話番号を隠します。キーや機密情報を含む検索は引き続きブロックされます。',
  'tf.policy.output_limit': '出力トークン数の上限',
  'tf.policy.output_limit.hint':
    'モデルが生成するトークン数に上限を設けます。リクエストの値が小さい場合は、その値を維持します。',
  'tf.policy.temperature': 'サンプリング温度の上限',
  'tf.policy.temperature.hint':
    '明示的に指定された温度のみ制限します。省略時はモデルの既定値を使用します。',
  'tf.policy.mcp_read_only': '読み取り専用ツールのみ',
  'tf.policy.mcp_read_only.hint':
    '承認済みの読み取り専用ツールに限定します。この設定を無効にしても書き込みは許可されません。',
  'tf.policy.mcp_tool_block': '指定ツールの無効化',
  'tf.policy.mcp_tool_block.hint':
    '指定したツールを検出対象から外します。クライアントが保存済みの名前で呼び出しても拒否します。',
  'tf.policy.mcp_result_limit': 'ツールの応答サイズ',
  'tf.policy.mcp_result_limit.hint':
    '上限を超える検索結果を拒否します。プラットフォームの上限は 64 KiB です。',
  'tf.policy.tokens': '最大出力トークン数',
  'tf.policy.maximum': '温度の上限',
  'tf.policy.characters': '文字数',
  'tf.policy.kilobytes': '応答サイズ（KiB）',
  'tf.policy.words': '禁止項目',
  'tf.policy.email': 'メールアドレス',
  'tf.policy.phone': '中国本土の携帯電話番号',
  'tf.policy.mcp': 'MCP ツール',
  'tf.policy.model': 'モデル推論',
  'tf.policy.shared': '推論と MCP',
  'tf.policy.all': 'すべてのポリシー',
  'tf.policy.history': 'バージョン履歴',
  'tf.policy.allow': '許可',
  'tf.policy.denyTools': '非表示のツール',
  'tf.policy.published': '新しいバージョンを公開しました',
  'tf.policy.invalid':
    'パラメーターを確認するか、最新のバージョンを読み込んでから再試行してください。',
  'tf.policy.enabled': 'ポリシーを有効にする',
  'tf.policy.cancel': 'キャンセル',
  'tf.policy.preview': '差分を確認',
  'tf.policy.publish': '公開',
  'tf.policy.confirm':
    'プラットフォーム全体の対象リクエストに変更を適用します。公開しますか？',
  'tf.policy.platform': 'プラットフォーム全体',
  'tf.policy.floor': 'プラットフォームの読み取り専用制限は維持されます。',
  'tf.policy.synthetic': 'プレビュー用サンプル',
  'tf.policy.safeSample':
    '架空のデータを使用してください。プレビューでは実際のモデルや外部サービスを呼び出しません。',
  'tf.policy.before': '現在の設定',
  'tf.policy.after': '変更後',
  'tf.policy.refresh': '更新',
  'tf.policy.failed':
    'ポリシーを読み込めません。しばらくしてから更新してください。',
  'tf.policy.guard': '基本の保護は常に有効です',
  'tf.policy.guardHint':
    '以下の設定にかかわらず、ワークスペースの分離、権限確認、外部通信の制限、ツール監査は有効です。',
  'tf.policy.active': '有効なポリシー',
  'tf.policy.version': '現在のバージョン',
  'tf.policy.noHistory': '公開されたポリシーはありません',
  'tf.policy.actor': '公開者',
  'tf.policy.restore': '復元',
  'tf.policy.confirmRestore':
    '選択した設定を新しいバージョンとして公開しますか？現在のアクセス権は変更されません。',
  'tf.policy.current': '適用中',
  'tf.policy.reset': '初期設定に戻す',
  'tf.policy.on': '有効',
  'tf.policy.off': '無効',
  'tf.policy.template': '組み込みテンプレート',
  'tf.policy.configure': '設定',
  'tf.policy.coverage':
    '標準のテキスト推論 API と許可された MCP 呼び出しが対象です。プロキシへの直接接続、クライアント内のツール、プラットフォームを経由しない通信は対象外です。'
};
