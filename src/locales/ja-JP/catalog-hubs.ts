export default {
  'catalog.hub.hfMirror': 'Hugging Face ミラー',
  'catalog.hub.hfMirrorHint':
    '公開モデルのリポジトリ全体のみをダウンロードし、デプロイ時にバージョンを自動で固定します。ミラーにはアクセストークンを送信しません。GGUF と単一ファイルのデプロイには対応していません。',
  'catalog.hub.hfMirrorFiles': 'ミラー非対応',
  'catalog.hub.hfMirrorFilesHint':
    'ミラーではリポジトリ全体のみデプロイできます。GGUF などの単一ファイルをデプロイするには、モデルカタログで HF_ENDPOINT をオフにして、モデルとファイルを選び直してください。',
  'catalog.hub.hfMirrorRevisionError': 'リポジトリのバージョンを固定できません',
  'catalog.hub.hfMirrorRevisionHint':
    'ミラーから有効なコミットを取得できませんでした。再試行するか、モデルカタログで HF_ENDPOINT をオフにして既定の取得元を使用してください。',
  'catalog.hub.hfMirrorScope':
    'このブラウザの自分のアカウントと現在の組織のみが対象です。オフにするとプラットフォームの設定を使用します。',
  'catalog.hub.hfMirrorWriteError':
    'ミラー設定を保存できません。ログイン状態とブラウザのストレージ権限を確認してください。',
  'catalog.hub.builtinSources': '組み込みモデルのソースを設定',
  'catalog.hub.chooseVersion': 'バージョンを指定',
  'catalog.hub.notSupported': '未対応',
  'catalog.hub.versionHint':
    '公開済みのタグまたは SHA256 ダイジェストを入力してください。固定バージョンが必要なため latest は使用できません。',
  'catalog.hub.versionInput': 'イメージタグまたは sha256:…',
  'catalog.hub.badVersion':
    '固定タグ、または sha256: に続けて小文字の 16 進数 64 桁を入力してください。',
  'catalog.hub.unsupportedFamily':
    '標準の vLLM および SGLang Model-Free NIM のみ対応しています。この系列はデプロイできません。',
  'catalog.hub.invalidReference':
    'イメージのリポジトリパスまたはバージョン形式に対応していません。元のアドレスを確認してください。',
  'catalog.hub.domestic': '中国ミラー',
  'catalog.hub.unclassified': '未分類',
  'catalog.hub.lockRevision': 'リポジトリのバージョンを固定',
  'catalog.hub.lockImpact':
    'このコミットのリポジトリ全体を取得します。各レプリカは単一ノードで実行し、ノード間推論はオフになります。複数ロール、プリフィルとデコードの分離、LoRA、投機的デコードは使用できません。',
  'catalog.hub.lockConflict':
    '現在の設定はバージョンの固定と両立しません。リポジトリ全体を選択し、複数ロール、プリフィルとデコードの分離、LoRA、投機的デコードを無効にするか、バージョンの固定を解除してください。',
  'catalog.hub.reservedRevision':
    '環境変数 TOKENFLASH_SOURCE_REVISION を削除してください。バージョンは「リポジトリのバージョンを固定」でのみ指定できます。',
  'catalog.hub.loaded': '{count} 件を読み込み済み',
  'catalog.hub.builtin': 'システム標準',
  'catalog.hub.visit': '{name} を開く',
  'catalog.hub.searchImage': 'イメージ名または参照先',
  'catalog.hub.searchRepo': 'モデル名またはリポジトリ ID',
  'catalog.hub.images': 'NVIDIA NIM イメージ · nvcr.io',
  'catalog.hub.emptyImages':
    'このカタログには利用可能な NVIDIA NIM イメージはありません。',
  'catalog.hub.emptyRepo': 'この提供元に利用可能なモデルはありません。',
  'catalog.hub.copyImage': 'イメージのアドレスをコピー',
  'catalog.hub.copyRepo': 'リポジトリ ID をコピー',
  'catalog.hub.image': '実行イメージ',
  'catalog.hub.details': 'モデル詳細',
  'catalog.hub.imageDetails': 'イメージ詳細',
  'catalog.hub.author': '公開元',
  'catalog.hub.tags': 'タグ',
  'catalog.hub.categories': 'タスクの種類',
  'catalog.hub.license': 'ライセンス',
  'catalog.hub.updated': '最終更新',
  'catalog.hub.downloads': 'ダウンロード数',
  'catalog.hub.notes': 'デプロイ手順',
  'catalog.hub.unavailable':
    '有効なリポジトリ ID または完全なイメージ参照がありません。カタログを更新してください。',
  'catalog.hub.mismatch':
    'デプロイ元またはファイルが変わりました。カタログで再選択してください。',
  'catalog.hub.detailError':
    '詳細を読み込めません。再試行するかカタログを更新してください。',
  'catalog.hub.platformRecipes': 'プラットフォームレシピ',
  'catalog.hub.nimRecipes': 'NIM サービスレシピ'
};
