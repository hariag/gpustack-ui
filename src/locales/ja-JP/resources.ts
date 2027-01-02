export default {
  'inventorySummary.nfs': 'NFS',
  'inventorySummary.s3': 'S3',
  'inventorySummary.clusters': 'クラスター総数',
  'inventorySummary.workers': 'ワーカーノード総数',
  'inventorySummary.gpus': 'GPU 総数',
  'inventorySummary.models': 'モデル数',
  'inventorySummary.types': 'インスタンスタイプ',
  'inventorySummary.enabled': '有効',
  'inventorySummary.accelerator': 'アクセラレーター対応',
  'inventorySummary.clustersUsed': '所属クラスター',
  'inventorySummary.instances': 'インスタンス総数',
  'inventorySummary.ready': '準備完了',
  'inventorySummary.waiting': '待機中',
  'inventorySummary.stopped': '停止済み',
  'inventorySummary.volumes': 'ストレージ総数',
  'inventorySummary.volumeTypes': 'ストレージの種類',
  'inventorySummary.mounted': 'マウント済み',
  'inventorySummary.templates': 'インスタンステンプレート',
  'inventorySummary.images': 'イメージの種類',
  'inventorySummary.platforms': 'ハードウェアプラットフォーム',
  'inventorySummary.hosts': '所属ワーカーノード',
  'inventorySummary.memory': 'GPU メモリの合計',
  'inventorySummary.modelTypes': 'GPU モデル',
  'inventorySummary.files': 'モデルファイル',
  'inventorySummary.size': 'ファイルサイズの合計',
  'inventorySummary.lora': 'LoRA ファイル',
  'inventorySummary.page': 'このページ · ',
  'inventorySummary.readyWorkers': '準備完了のノード',
  'inventorySummary.reportedGpu': '報告済み GPU',

  'resources.filter.label': 'ラベルで絞り込み',
  'resources.filter.label.action': 'ラベル {label} で絞り込み',
  'resources.title': 'リソース',
  'resources.nodes': 'ワーカーノード',
  'resources.container': 'コンテナ',
  'resources.button.create': 'ノードを追加',
  'resources.button.edit': 'ワーカーノードを編集',
  'resources.button.edittags': 'ラベルを編集',
  'resources.button.update': 'ラベルを更新',
  'resources.table.labels': 'ラベル',
  'resources.table.hostname': 'ホスト名',
  'resources.table.key.tips': '同じキーが存在します。',
  'resources.form.label': 'ラベル',
  'resources.form.advanced': '詳細設定',
  'resources.form.enablePartialOffload': 'CPU オフロードを許可',
  'resources.form.placementStrategy': '配置ポリシー',
  'resources.form.workerSelector': 'ノードセレクター',
  'resources.form.enableDistributedInferenceAcrossWorkers':
    'ノード間の分散推論を許可',
  'resources.form.spread.tips':
    'クラスター全体のリソースを各ワーカーノードにほぼ均等に分散します。個々のノードではリソースの断片化が進む場合があります。',
  'resources.form.binpack.tips':
    'クラスター全体のリソース利用率を優先し、GPU やワーカーノードでのリソースの断片化を抑えます。',
  'resources.form.workerSelector.description':
    'モデルインスタンスのデプロイ時に、事前に定義したラベルに基づいて最適なワーカーノードを選択します。',
  'resources.table.ip': 'IP',
  'resources.table.cpu': 'CPU',
  'resources.table.memory': 'メモリ',
  'resources.table.gpu': 'GPU',
  'resources.table.disk': 'ディスク',
  'resources.table.vram': 'GPU メモリ',
  'resources.table.index': 'インデックス',
  'resources.table.gpuIndex': 'カード番号',
  'resources.table.workername': 'ワーカーノード名',
  'resources.table.vendor': 'ベンダー',
  'resources.table.temperature': '温度',
  'resources.table.core': 'コア数',
  'resources.table.utilization': '利用率',
  'resources.table.gpuutilization': 'GPU 使用率',
  'resources.gpu.all': 'すべての GPU',
  'resources.worker.topology': 'ワーカーノードと GPU のトポロジー',
  'resources.worker.interconnect': '相互接続トポロジー',
  'resources.table.deviceAverage': '平均',
  'resources.table.vramutilization': 'GPU メモリ使用率',
  'resources.table.total': '合計',
  'resources.table.used': '使用済み',
  'resources.table.allocated': '割り当て済み',
  'resources.table.vramallocated': '割り当て済み GPU メモリ',
  'resources.table.allocatable': '割り当て可能',
  'resources.table.systemReserved': 'システム予約',
  'resources.gpu.allocation.view':
    'GPU {index} の VRAM 割り当てを表示（{percent}% 割り当て済み）',
  'resources.gpu.allocation.tips':
    '割り当て済み VRAM は、スケジューラーがモデルインスタンス用に確保した VRAM です。実際の使用量とは異なる場合があります。',
  'resources.gpu.allocation.empty':
    'この GPU の VRAM を占有しているモデルインスタンスはありません',
  'resources.gpu.allocation.hidden': '表示権限のないインスタンス',
  'resources.gpu.allocation.failed':
    'VRAM 割り当て情報の読み込みに失敗しました',
  'resources.table.wokers': 'ワーカーノード',
  'resources.worker.linuxormaxos': 'Linux または macOS',
  'resources.table.unified': '統合メモリ',
  'resources.worker.add.step1':
    'トークンを取得<span class="note-text">（サーバーで実行）</span>',
  'resources.worker.add.step2': 'ワーカーノードを登録',
  'resources.worker.add.step2.tips':
    '（追加するワーカーノードで実行してください。）',
  'resources.worker.add.step3':
    '登録後、ワーカーノード一覧を更新すると、新しいノードが表示されます。',
  'resources.worker.container.supported':
    'macOS と Windows には対応していません。',
  'resources.worker.current.version': '現在のバージョンは {version} です。',
  'resources.worker.driver.install':
    'TokenFlash をインストールする前に、必要なドライバーとライブラリをインストールしてください。 <a href="https://www.fanttec.com/" target="_blank" rel="noopener noreferrer">范特科技 公式サイト</a>',
  'resources.worker.select.command':
    'ラベルを選択してコマンドを生成し、コピーボタンでコピーしてください。',
  'resources.worker.script.install': 'スクリプトでインストール',
  'resources.worker.container.install': 'コンテナでインストール（Linux のみ）',
  'resources.worker.cann.tips':
    'マウントする NPU のインデックスに合わせて <span class="bold-text">--device /dev/davinci{index}</span> を指定します。例えば、NPU 0 と NPU 1 をマウントするには、<span class="bold-text">--device /dev/davinci0 --device /dev/davinci1</span> を追加します。',
  'resources.modelfiles.form.path': 'ストレージパス',
  'resources.modelfiles.modelfile': 'モデルファイル',
  'resources.modelfiles.download': 'モデルファイルを追加',
  'resources.modelfiles.size': 'サイズ',
  'resources.modelfiles.selecttarget': '保存先を選択',
  'resources.modelfiles.form.localdir': 'ローカルディレクトリ',
  'resources.modelfiles.form.localdir.tips':
    'デフォルトの保存先は <span class="desc-block">/var/lib/tokenflash/cache</span> です。<span class="desc-block">--cache-dir</span>（優先）または <span class="desc-block">--data-dir</span> でディレクトリを指定できます。',
  'resources.modelfiles.retry.download': '再ダウンロード',
  'resources.modelfiles.storagePath.holder':
    'ダウンロード完了を待っています...',
  'resources.filter.worker': 'ワーカーノードで絞り込み',
  'resources.filter.source': 'ソースで絞り込み',
  'resources.filter.status': 'ステータスで絞り込み',
  'resources.modelfiles.delete.tips': 'ディスク上のファイルも削除',
  'resources.modelfiles.delete.disabled.tips':
    'ローカルパスまたはカスタムローカルディレクトリのモデルファイルはディスクからの削除に対応していません。',
  'resources.modelfiles.delete.mixed.tips':
    'ローカルパスおよびカスタムローカルディレクトリのモデルファイルはレコードのみ削除され、ディスク上のファイルは削除されません。',
  'resources.modelfiles.copy.tips': 'フルパスをコピー',
  'resources.filter.path': 'パスで検索',
  'resources.register.worker.step1':
    'アプリのメニューで<span class="bold-text">トークンをコピー</span>をクリックしてください。',
  'resources.register.worker.step2':
    'アプリケーションの <span class="bold-text">クイック設定</span> メニューをクリックしてください。',
  'resources.register.worker.step3':
    '<span class="bold-text">全般</span> タブをクリックしてください。',
  'resources.register.worker.step4':
    'サービスの役割として<span class="bold-text">ワーカーノード</span>を選択してください。',
  'resources.register.worker.step5':
    '<span class="bold-text">Server URL</span> に {url} を入力してください。',
  'resources.register.worker.step6':
    '<span class="bold-text">トークン</span>を貼り付けてください。',
  'resources.register.worker.step7':
    '<span class="bold-text">再起動</span> をクリックして設定を適用してください。',
  'resources.register.install.title': '{os} に TokenFlash をインストール',
  'resources.register.download':
    '<a href={url} target="_blank">インストーラー</a>をダウンロードしてインストールしてください。対応バージョン: {versions}。',
  'resource.register.maos.support':
    'Apple Silicon（M シリーズ）、macOS 14 以降',
  'resource.register.windows.support': 'Windows 10、Windows 11',
  'resources.model.instance': 'モデルインスタンス',
  'resources.worker.download.privatekey': '秘密鍵をダウンロード',
  'resources.worker.ssh.view': 'SSH 接続情報を表示',
  'resources.worker.ssh.title': 'SSH 接続情報',
  'resources.worker.ssh.host': 'ホスト',
  'resources.worker.ssh.port': 'ポート',
  'resources.worker.ssh.command': '接続コマンド',
  'resources.worker.ssh.privatekey': '秘密鍵',
  'resources.worker.ssh.pending': 'まだ利用できません',
  'resources.worker.ssh.tip':
    'このワーカーノードの秘密鍵でログインします。秘密鍵をダウンロードし、ファイルに chmod 600 を適用してから接続してください。',
  'resources.worker': 'ワーカーノード',
  'resources.worker.kvTransferInterface': 'KV 転送用の NIC',
  'resources.worker.kvTransferInterface.placeholder':
    '例：ens5f0 または mlx5_2:1',
  'resources.worker.kvTransferInterface.inherit':
    '組み込みの vLLM NIXL と SGLang NIXL のデプロイに適用されます。空欄の場合はワーカーノードの起動設定またはクラスターのデフォルト値を使用します。',
  'resources.modelfiles.form.exsting': 'ダウンロード済み',
  'resources.modelfiles.form.added': '追加済み',
  'resources.modelfiles.form.isLora': 'LoRA モデル',
  'resources.modelfiles.deploy.workerNotFound':
    'このモデルファイルがあるワーカーノードが見つかりません。ページを更新してからもう一度お試しください。',
  'resources.modelfiles.deploy.clusterNotFound':
    'このモデルファイルが属するクラスターは現在デプロイに利用できません。ページを更新してからもう一度お試しください。',
  'resources.modelfiles.deploy.workerLoadFailed':
    'このモデルファイルのワーカーノードとクラスターの情報を読み込めませんでした。もう一度お試しください。',
  'resources.worker.maintenance.title': 'システムメンテナンス',
  'resources.worker.maintenance.enable': 'メンテナンスモードを開始',
  'resources.worker.maintenance.disable': 'メンテナンスモードを終了',
  'resources.worker.maintenance.remark': '備考',
  'resources.worker.maintenance.remark.rules':
    'メンテナンスに関する備考を入力してください',
  'resources.worker.maintenance.tips':
    'メンテナンスモードでは、このワーカーノードに新たなモデルインスタンスのデプロイタスクは割り当てられません。稼働中のインスタンスには影響しません。',
  'resources.worker.noCluster.tips':
    '利用できるクラスターがありません。ワーカーノードを追加する前にクラスターを作成してください。',
  'resources.metrics.details': 'モニタリング',
  'resoureces.worker.upgrade.tips':
    'ワーカーノードと TokenFlash サーバーのバージョンが一致していません。同じバージョンを使用してください。',
  'resources.worker.version': 'ワーカーノードのバージョン：{version}',
  'resources.server.version': 'サーバーのバージョン：{version}',
  'resources.worker.currentVersion': '現在のバージョン：{version}',
  'resources.worker.targetVersion': '更新先のバージョン：{version}',
  'resources.driver.version': 'ドライバーのバージョン：{version}',

  'resources.worker.setLabels': 'ラベルを設定',
  'resources.worker.setLabels.count': 'ワーカーノードを {count} 台選択中',
  'resources.worker.setLabels.hint':
    '選択したすべてのワーカーノードにラベルを追加し、同じキーの値を更新します。他のラベルは保持されます。ラベルを削除するには、ワーカーノードを個別に編集してください。',
  'resources.worker.maintenance.tag': 'メンテナンス中',
  'resources.gpu.edit': 'GPU を編集',
  'resources.gpu.maintenance.title': 'GPU メンテナンス',
  'resources.gpu.maintenance.tips':
    'メンテナンスモードでは、この GPU に新たなモデルのデプロイタスクは割り当てられません。同じノード上の他の正常な GPU や稼働中のインスタンスには影響しません。',
  'resources.gpu.setLabels': 'ラベルを設定',
  'resources.gpu.setLabels.count': '{count} 基の GPU を選択中',
  'resources.gpu.setLabels.hint':
    '選択したすべての GPU にラベルを追加し、同じキーの値を更新します。他のラベルは保持されます。ラベルを削除するには、GPU を個別に編集してください。',
  'resources.gpu.filter.maintenance': 'メンテナンス状態で絞り込み',
  'resources.gpu.filter.maintenance.enabled': 'メンテナンス中',
  'resources.gpu.filter.maintenance.disabled': 'スケジュール可能',
  'resources.form.gpuLabelSelector': 'GPU ラベルセレクター',
  'resources.form.gpuLabelSelector.description':
    '指定したすべての GPU ラベルに一致する GPU にモデルインスタンスを配置します。GPU のラベルとワーカーノードのラベルは互いに独立しています。'
};
