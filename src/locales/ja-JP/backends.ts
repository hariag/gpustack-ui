export default {
  'backends.title': 'バックエンド',
  'backend.button.add': 'バックエンドを追加',
  'backend.button.marketplace': 'コミュニティマーケット',
  'backend.button.browseMarketplace': 'コミュニティマーケットを見る',
  'backend.button.edit': 'バックエンドを編集',
  'backend.versions': 'バージョン一覧',
  'backend.defaultVersion': 'デフォルトバージョン',
  'backend.version': 'バージョン',
  'backend.imageName': 'イメージ名',
  'backend.runCommand': '実行コマンド',
  'backend.framework': 'フレームワーク',
  'backend.builtin': '組み込み',
  'backend.custom': 'カスタム',
  'backend.community': 'コミュニティ',
  'backend.isDefault': 'デフォルト',
  'backend.availableFrameworks': '対応フレームワーク',
  'backend.addVersion': 'バージョンを追加',
  'backend.filter.framework': 'フレームワークで絞り込み',
  'backend.export.yaml': 'YAML をエクスポート',
  'backend.mode.form': 'フォームモード',
  'backend.mode.yaml': 'YAML モード',
  'backend.form.family': '互換エンジン',
  'backend.form.family.tips':
    'このバックエンドがエンジンの起動引数と分散推論に対応している場合のみ選択してください。',
  'backend.form.healthCheckPath': 'ヘルスチェックのパス',
  'backend.form.defaultEntrypoint': 'イメージのデフォルトエントリーポイント',
  'backend.form.defaultExecuteCommand': 'デフォルトの実行コマンド',
  'backend.form.defaultExecuteCommand.tips':
    "'{{'model_path'}}'、'{{'port'}}'、'{{'worker_ip'}}'、'{{'model_name'}}' は、デプロイ時に実際の値に置き換えられるプレースホルダーです。",
  'backend.form.defaultBackendParameters':
    'デフォルトのバックエンドパラメーター',
  'backend.form.flagFormat': 'パラメーター形式',
  'backend.form.flagFormat.tips':
    'オプション名と値の区切り方です。空欄の場合は各パラメーターの元の形式を維持します。',
  'backend.form.flagFormat.space': 'スペース区切り (--key value)',
  'backend.form.flagFormat.equal': 'イコール記号 (--key=value)',
  'backend.form.commonParameters': 'よく使うバックエンドパラメーター',
  'backend.form.commonParameters.tips':
    'モデルのデプロイ時にバックエンドパラメーターの候補として表示されます。',
  'backend.form.versionConfig': 'バージョン設定',
  'backend.form.addParameter': 'パラメーターを追加',
  'backend.form.noVersion': 'バージョンが追加されていません',
  'backend.noVersion': 'バージョンが見つかりません',
  'backend.versionInfo.autoImage': '実行時に自動選択',
  'backend.version.rules.builtin': '末尾は「-custom」にする必要があります',
  'backend.version.no.tips':
    '組み込みバックエンドのカスタムバージョン名は「-custom」で終わる必要があります。',
  'backend.backend.rules.custom':
    'カスタムバックエンド名は、末尾を「-custom」にする必要があります。',
  'backend.quickConfig': 'クイック設定',
  'backend.version.default.not.exists':
    'デフォルトバージョンが {versions} に存在しません。',
  'backend.replaceEntrypoint': 'イメージのエントリーポイントを上書き',
  'backend.entrypoint': 'イメージのエントリーポイント',
  'backend.entrypoint.tips':
    '指定した場合、イメージで定義された ENTRYPOINT は無視され、以下のコマンドがコンテナ起動時のエントリーポイントとして使用されます。',
  'backend.form.defaultEnvironment': 'デフォルトの環境変数',
  'backend.recommendModels': '推奨モデル',
  'backend.filter.source': 'ソースで絞り込み',
  'backend.community.title': 'コミュニティバックエンドのマーケット',
  'backend.form.add.hint':
    '組み込みバックエンド（vLLM、SGLang、MindIE など）の別バージョンを使用する場合は、該当するバックエンドに新しいバージョンを追加してください。カスタムバックエンドの追加は不要です。',
  // Backend source configuration (built-in backend versions + community library + built-in routers)
  'backend.source.title': 'バックエンドのソース',
  'backend.source.builtin.title': '組み込みバックエンド',
  'backend.source.builtin.official':
    '組み込みバックエンド（vLLM、SGLang、MindIE、VoxBox）向けに TokenFlash が公開するイメージのバージョンを使用します。',
  'backend.source.community.title': 'コミュニティバックエンド',
  'backend.source.community.official':
    'このリリースに同梱された一覧に加え、TokenFlash が公開するコミュニティバックエンドの一覧を使用します。',
  'backend.source.router.title': '組み込みルーター',
  'backend.source.router.official':
    'PD 分離デプロイ向けに TokenFlash が公開する vLLM Router、SGLang Router、MindIE-Motor の公式イメージを使用します。ルーターのバージョンカタログ自体を変更するときだけカスタム URL を設定してください。プライベートレジストリのイメージを使うだけなら不要です。',
  'backend.source.router.empty.hint':
    '独自の URL を指定すると公式のルーターバージョンカタログが完全に置き換わります。プライベートレジストリミラーから取得するだけの場合は、レジストリまたは名前空間の上書きを使用してください。',
  'backend.source.router.siblingHint':
    '組み込みバックエンドに独自の runner.py.json URL が設定されています。同じディレクトリのルーターカタログの URL を入力できます：{url}',
  'backend.source.router.siblingHint.fill': '入力',
  'backend.yaml.error.unquotedDate':
    '引用符で囲まれていない日付の値はフォームモードに変換できません。テキストとして扱う場合は引用符で囲んでください。',
  'backend.yaml.error.numericVersionName':
    '数値のバージョン名は引用符で囲む必要があります（例: "24.10"）。'
};
