export default {
  'nim.profile': 'NIM プロファイル（任意）',
  'nim.profileHint':
    '既定では自動で選択します。現在のイメージで list-model-profiles に表示される ID または名前を指定することもできます。',
  'nim.invalidProfile':
    '有効な NIM プロファイルの ID または名前を指定してください。',
  'nim.memoryPercent': 'GPU メモリ使用率（%）',
  'nim.memoryHint': '空欄にするとイメージの既定値を使用します。',
  'nim.invalidMemory':
    'GPU メモリ使用率は 1～100 の整数で指定してください。vLLM の組み込み設定にのみ適用されます。',
  'nim.wrongOwner':
    'レシピとクラスターの組織が異なります。クラスターの組織に切り替えて選択または公開してください。',
  'nim.invalidImage':
    'タグまたは SHA-256 で NIM イメージを固定してください。latest は使用できません。',
  'nim.invalidRecipe':
    'レシピのバージョンを利用できません。組織、エンジン、状態、ダイジェストを確認してください。',
  'nim.invalidModel':
    '組織名/リポジトリ名、またはローカルモデルのディレクトリの絶対パスを入力してください。',
  'nim.invalidRevision': '40 桁の 16 進コミット ID を入力してください。',
  'nim.invalidFile': '1 MiB 以下の空でない UTF-8 YAML を選択してください。',
  'nim.incompatible':
    '事前検証に失敗しました。モデルとクラスターの設定を確認してください。',
  'nim.capacity':
    'クラスターにすべてのレプリカを配置できません。リソースを調整するか、クラスターを切り替えてください。',
  'nim.stale':
    '設定または組織が変更されました。再読み込みして事前チェックをやり直してください。',
  'nim.upload': 'YAML をアップロード',
  'nim.remoteURL': '公開 YAML ファイルの URL（HTTPS）',
  'nim.remoteHint':
    '公開の直接リンク、コミットを固定した Git の生ファイルへのリンク、または NGC のダウンロードリンクを使用してください。トークンを含めないでください。',
  'nim.newVersion': '新規バージョンとして保存',
  'nim.add': 'NIM レシピを作成',
  'nim.publish': 'バージョンを公開',
  'nim.check': 'レシピを検証',
  'nim.versionInfo': 'バージョン情報',
  'nim.version': 'レシピのバージョン',
  'nim.engine': '推論エンジン',
  'nim.description': 'バージョンの説明',
  'nim.yaml': 'レシピファイル',
  'nim.validated':
    '検証に合格しました。SHA-256 を確認してください。公開後も別途デプロイが必要です。',
  'nim.local': 'ローカルモデルディレクトリ',
  'nim.dedicated': 'モデル専用 NIM',
  'nim.review': 'NIM デプロイの確認',
  'nim.deploy': 'NVIDIA NIM をデプロイ',
  'nim.checkDeployment': 'デプロイの事前チェック',
  'nim.runtime': 'インスタンスとイメージ',
  'nim.noCluster':
    '準備完了状態のクラスターがありません。先にクラスターとワーカーノードを確認してください。',
  'nim.invalidName':
    '英数字、ピリオド、下線、ハイフンを使用し、先頭と末尾は英数字にしてください。',
  'nim.cluster': 'デプロイ先クラスター',
  'nim.mirrorHint':
    'エンジンとバージョンを維持したまま、利用権限のあるプライベートイメージに変更できます。',
  'nim.distributionHint':
    '取得時に 451 が返された場合は、利用権限を確認したうえで、配布元が提供するイメージの完全なアドレスを入力してください。',
  'nim.distributors': 'NVIDIA の中国向け配布チャネル',
  'nim.image': 'NIM イメージ参照',
  'nim.checkpoint': 'モデルの重み',
  'nim.source': '重みの取得元',
  'nim.repository': 'モデルリポジトリ ID',
  'nim.localHint':
    '対象ノードから読み取れるディレクトリの絶対パスを指定してください。',
  'nim.revision': '重みのコミット ID（任意）',
  'nim.revisionHint':
    'リポジトリ全体を取得します。空欄は既定のリビジョンです。',
  'nim.dedicatedHint':
    '専用イメージでは組み込み設定を使用します。重みのモデルと精度がイメージに合っていることを確認してください。起動時に NVIDIA のサービスにアクセスする場合があります。',
  'nim.recipe': 'NIM レシピ',
  'nim.mode': '設定方法',
  'nim.auto': 'イメージの組み込み設定',
  'nim.library': '公開済みバージョン',
  'nim.temporary': '一時 YAML',
  'nim.temporaryHint':
    '事前チェック時に、自分だけが閲覧できる一時スナップショットを保存します。デプロイ時にこのスナップショットを読み込みます。',
  'nim.requires': '対応するベースイメージを使用してください ·',
  'nim.noRecipe': 'このエンジンの公開済みレシピはありません。',
  'nim.scheduling': 'リソースとサービス',
  'nim.category': 'モデルの種類',
  'nim.unsupportedCategory': 'イメージが対応する種類を選択してください ·',
  'nim.devices': 'GPU を指定',
  'nim.automatic': '自動スケジューリング',
  'nim.deviceHint':
    '空欄の場合は自動でスケジューリングします。手動で選ぶ場合は、各レプリカに同一ノード上の GPU を同数ずつ割り当てます。割り当て可能な GPU メモリはスケジューラーによる推定値です。',
  'nim.deviceError':
    'GPU 一覧を取得できません。自動スケジューリングは引き続き利用できます。',
  'nim.invalidDevices':
    '各レプリカに同一ノードの CUDA GPU を同数割り当ててください。',
  'nim.chooseCategory':
    'イメージにモデルの種類が指定されていません。実際の重みに合わせて選択してください。',
  'nim.replicas': 'レプリカ数',
  'nim.route': 'モデルルートを作成',
  'nim.noRoute': 'ルートなし',
  'nim.ready': 'デプロイの事前チェックに合格',
  'nim.verification':
    '送信後にリソースが使用されます。デプロイ一覧でイメージの取得、重みの読み込み、レディネスプローブ、初回の推論結果を確認してください。',
  'nim.unpinned': '取得元の既定バージョンを使用（コミット未固定）',
  'nim.notEstimated':
    '配置プレビューがありません。割り当てはスケジューラーが決定します。',
  'nim.noPermission': '組織管理者の権限が必要です。',
  'nim.status': '状態',
  'nim.disabled': '無効',
  'nim.published': '公開済み',
  'nim.created': '公開日時',
  'nim.actions': '操作',
  'nim.enableHint': '新しいデプロイでこのバージョンを許可しますか？',
  'nim.disableHint':
    'このバージョンを無効にして新しいデプロイでの使用を禁止しますか？',
  'nim.search': '名前、バージョン、エンジン、ダイジェストで検索',
  'nim.snapshotHint':
    '公開後は読み取り専用です。変更は新規バージョンに保存します。',
  'nim.publishSuccess':
    'レシピのバージョンを公開しました。デプロイはまだ行われていません。',
  'nim.submitted': 'デプロイを送信しました。一覧で進捗を確認してください。'
};
