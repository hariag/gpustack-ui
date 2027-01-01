export default {
  'nim.profile': 'NIM プロファイル（任意）',
  'nim.profileHint':
    '自動検出、またはこのイメージの list-model-profiles の ID や名前を指定します。',
  'nim.invalidProfile':
    '有効な NIM プロファイルの ID または名前を指定してください。',
  'nim.memoryPercent': 'GPU メモリ使用率（%）',
  'nim.memoryHint': '空欄なら既定値を使用します。',
  'nim.invalidMemory': 'vLLM 自動設定で 1 から 100 の整数を入力してください。',
  'nim.wrongOwner':
    'レシピとクラスターの組織が異なります。クラスターの組織に切り替えて選択または公開してください。',
  'nim.invalidImage':
    'タグまたは SHA-256 で NIM イメージを固定してください。latest は使用できません。',
  'nim.invalidRecipe':
    'レシピの組織、エンジン、状態、ダイジェストを確認してください。',
  'nim.invalidModel':
    '所有者/リポジトリまたはモデルの絶対パスを入力してください。',
  'nim.invalidRevision': '40 桁の 16 進コミット ID を入力してください。',
  'nim.invalidFile': '1 MiB 以下の空でない UTF-8 YAML を選択してください。',
  'nim.incompatible':
    '事前検証に失敗しました。モデルとクラスターの設定を確認してください。',
  'nim.capacity':
    '全レプリカを配置できません。リソースかクラスターを変更してください。',
  'nim.stale': '設定または組織が変更されました。更新して再検証してください。',
  'nim.upload': 'YAML をアップロード',
  'nim.remoteURL': '公開 YAML ファイルの URL（HTTPS）',
  'nim.remoteHint':
    '公開直リンク、コミット固定の Git ファイルまたは NGC URL を使用し、トークンは含めないでください。',
  'nim.newVersion': '新規バージョンとして保存',
  'nim.add': 'NIM レシピを作成',
  'nim.publish': 'バージョンを公開',
  'nim.check': 'レシピを検証',
  'nim.versionInfo': 'バージョン情報',
  'nim.version': 'レシピのバージョン',
  'nim.engine': '推論エンジン',
  'nim.description': '説明',
  'nim.yaml': 'レシピファイル',
  'nim.validated':
    '検証済み。SHA-256 を確認してください。公開後に別途デプロイします。',
  'nim.local': 'ローカルモデルディレクトリ',
  'nim.dedicated': 'モデル専用 NIM',
  'nim.review': 'NIM デプロイの確認',
  'nim.deploy': 'NVIDIA NIM をデプロイ',
  'nim.checkDeployment': '事前検証',
  'nim.runtime': 'インスタンスとイメージ',
  'nim.noCluster':
    '利用可能なクラスターがありません。ワーカーを確認してください。',
  'nim.invalidName':
    '英数字、ピリオド、下線、ハイフンを使用し、先頭と末尾は英数字にしてください。',
  'nim.cluster': 'クラスター',
  'nim.mirrorHint':
    '認可済みミラーを使用できます。エンジンとバージョンは維持してください。',
  'nim.distributionHint':
    '451 の場合は権限を確認し、販売元が提供する完全なイメージ参照を指定してください。',
  'nim.distributors': 'NVIDIA 中国販売元',
  'nim.image': 'NIM イメージ参照',
  'nim.checkpoint': 'モデルの重み',
  'nim.source': '重みの取得元',
  'nim.repository': 'モデルリポジトリ ID',
  'nim.localHint': 'ワーカーから読み取り可能な絶対パスを指定してください。',
  'nim.revision': '重みのコミット ID（任意）',
  'nim.revisionHint':
    'リポジトリ全体を取得します。空欄は既定のリビジョンです。',
  'nim.dedicatedHint':
    '内蔵設定を使用します。モデルと精度を一致させてください。起動時に NVIDIA サービスへの接続が必要な場合があります。',
  'nim.recipe': 'NIM レシピ',
  'nim.mode': '設定方法',
  'nim.auto': 'イメージの既定値',
  'nim.library': '公開済みバージョン',
  'nim.temporary': '一時 YAML',
  'nim.temporaryHint': '事前検証時に自分専用のスナップショットが保存されます。',
  'nim.requires': '必要なベースイメージ · ',
  'nim.noRecipe': 'このエンジンの公開済みレシピはありません。',
  'nim.scheduling': 'リソースとサービス',
  'nim.category': 'モデルの種類',
  'nim.unsupportedCategory': '対応する種類を選択 · ',
  'nim.devices': 'GPU を指定',
  'nim.automatic': '自動配置',
  'nim.deviceHint':
    '空欄なら自動配置します。各レプリカに同じ台数の同一ノードの GPU が必要です。空き容量は推定値です。',
  'nim.deviceError': 'GPU 一覧を取得できません。自動配置は利用できます。',
  'nim.invalidDevices':
    '各レプリカに同一ノードの CUDA GPU を同数割り当ててください。',
  'nim.chooseCategory': '重みに合ったモデルの種類を選択してください。',
  'nim.replicas': 'レプリカ数',
  'nim.route': 'モデルルートを作成',
  'nim.noRoute': 'ルートなし',
  'nim.ready': '事前検証完了',
  'nim.verification':
    '送信後はリソースが使用されます。イメージ取得、重みの読み込み、準備状態、初回推論を確認してください。',
  'nim.unpinned': '既定のリビジョン、固定なし',
  'nim.notEstimated':
    '配置プレビューがありません。割り当てはスケジューラーが決定します。',
  'nim.noPermission': '組織管理者の権限が必要です。',
  'nim.status': '状態',
  'nim.disabled': '無効',
  'nim.published': '公開済み',
  'nim.created': '公開日時',
  'nim.actions': '操作',
  'nim.enableHint': '新しいデプロイでこのバージョンを許可しますか？',
  'nim.disableHint': '今後のデプロイでこのバージョンを無効にしますか？',
  'nim.search': '名前、バージョン、エンジン、ハッシュ',
  'nim.snapshotHint':
    '公開後は読み取り専用です。変更は新規バージョンに保存します。',
  'nim.publishSuccess': 'バージョンを公開しました。未デプロイです。',
  'nim.submitted': 'デプロイを送信しました。一覧で進捗を確認してください。'
};
