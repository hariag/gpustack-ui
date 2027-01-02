export default {
  'clusters.yaml.container_namespace':
    'ワーカー、ランナー、ランタイムの既定イメージの名前空間',
  'clusters.yaml.worker_ifname':
    'ワーカーのアドレスに使用するネットワークインターフェース。未指定の場合は自動検出します。',
  'clusters.yaml.benchmark_dir': 'ベンチマークファイルのディレクトリ',
  'clusters.yaml.benchmark_max_duration_seconds':
    'ベンチマーク 1 回あたりの制限時間（秒）',
  'clusters.yaml.benchmark_image_repo':
    'ベンチマークランナーのイメージリポジトリ',
  'clusters.yaml.gateway_namespace': 'ゲートウェイの Kubernetes 名前空間',
  'clusters.yaml.intro':
    'ワーカーの設定例です。適用する項目だけコメントを外してください。',
  'clusters.yaml.paths': 'ディレクトリ',
  'clusters.yaml.images': 'コンテナイメージ',
  'clusters.yaml.network': 'サービスとネットワーク',
  'clusters.yaml.device':
    'ワーカーの実際のインターフェース名を指定します。サービスとメトリクスには異なるポートを使います。',
  'clusters.yaml.reserve': 'システム用に予約するメモリと GPU メモリ（GiB）',
  'clusters.yaml.tls': 'サーバー証明書の検証は有効のままにしてください。',
  'clusters.yaml.monitor': '監視とプロキシ',
  'clusters.yaml.chart':
    'フォームにない項目だけ、ここで Helm の値を指定します。',
  'clusters.yaml.merge':
    '自動生成された設定を上書きします。リストは全体が置き換わります。',
  'clusters.yaml.scope':
    '最上位のキーは TokenFlash 用です。Operator の設定は tokenflash-operator の下に記述します。',
  'clusters.yaml.component':
    'クラスターに別途導入済みのコンポーネントだけ、インストールを無効にできます。',
  'clusters.yaml.warning':
    'Operator の起動には Kueue と Node Feature Discovery の CRD が必要です。',
  'clusters.yaml.loss':
    'このリリースで導入したコンポーネントを無効にすると、Workload や ClusterQueue などのリソースが削除されることがあります。',
  'clusters.yaml.invalidPort':
    'worker_port と worker_metrics_port は 1 ～ 65535 の整数で指定してください。',
  'clusters.yaml.samePort':
    'サービスとメトリクスには異なるポートを指定してください。既定値はそれぞれ 10150 と 10151 です。',
  'clusters.yaml.debug': 'デバッグログを有効化',
  'clusters.yaml.cache_dir': 'キャッシュディレクトリ',
  'clusters.yaml.log_dir': 'ログディレクトリ',
  'clusters.yaml.bin_dir': '実行ファイルのディレクトリ',
  'clusters.yaml.system_default_container_registry':
    'デフォルトのコンテナレジストリ',
  'clusters.yaml.image_name_override': 'コンテナイメージ名を上書き',
  'clusters.yaml.image_repo': 'コンテナイメージのリポジトリ',
  'clusters.yaml.gateway_mode': 'ゲートウェイモード',
  'clusters.yaml.gateway_kubeconfig':
    'ゲートウェイの kubeconfig ファイルのパス',
  'clusters.yaml.service_discovery_name': 'サービス検出名',
  'clusters.yaml.huggingface_token': 'Hugging Face アクセストークン',
  'clusters.yaml.insecure_tls':
    'サーバー証明書の検証を省略します。通常は無効のままにしてください。',
  'clusters.yaml.disable_worker_metrics': 'ワーカーのメトリクス収集を無効化',
  'clusters.yaml.kv_transfer_ifname':
    'NIXL の KV 転送に使う既定のインターフェース（例：ens5f0）。ワーカーごとの設定を優先します。',
  'clusters.yaml.worker_port': 'ワーカーのサービスポート（既定値 10150）',
  'clusters.yaml.worker_metrics_port':
    'ワーカーのメトリクスポート（既定値 10151）',
  'clusters.yaml.service_port_range':
    '推論サービスのポート範囲（既定値 40000-40063）',
  'clusters.yaml.ray_port_range': 'Ray のポート範囲（既定値 41000-41999）',
  'clusters.yaml.system_reserved': 'システム用の予約メモリ',
  'clusters.yaml.ram': '予約メモリ（GiB）',
  'clusters.yaml.vram': '予約 GPU メモリ（GiB）',
  'clusters.yaml.pipx_path': 'pipx 実行ファイルのパス',
  'clusters.yaml.tools_download_base_url': 'ツールのダウンロード元ベース URL',
  'clusters.yaml.proxy_mode': '推論リクエストの接続モード',
  'clusters.yaml.legacy': 'この設定は廃止され、現在は効果がありません。',
  'clusters.yaml.chartPort':
    'worker.port と worker.metricsPort は 1 ～ 65535 の整数で指定してください。',
  'clusters.yaml.chartSamePort':
    'Helm の値を適用するとサービスとメトリクスが同じポートを使用します。ノード設定と Helm の値を確認してください。',
  'clusters.title': 'クラスター',
  'clusters.table.provider': 'プロバイダー',
  'clusters.table.deployments': 'デプロイ',
  'clusters.button.add': 'クラスターを追加',
  'clusters.button.addCredential': '認証情報を追加',
  'clusters.button.editCredential': 'クラウド認証情報を編集',
  'clusters.filterBy.cluster': 'クラスターで絞り込み',
  'clusters.add.cluster': '{cluster} クラスターを追加',
  'clusters.edit.cluster': '{cluster} を編集',
  'clusters.provider.custom': 'カスタム',
  'clusters.button.register': 'クラスターを登録',
  'clusters.button.addNodePool': 'ノードプールを追加',
  'clusters.button.add.credential': '{provider} の認証情報を追加',
  'clusters.credential.title': 'クラウド認証情報',
  'clusters.credential.filter.allProviders': 'すべてのプロバイダー',
  'clusters.credential.signinToCreate':
    '{name} をまだお持ちでない場合は、<a href="{link}" target="_blank">ログインまたは新規登録</a>して作成してください。',
  'clusters.credential.token': 'アクセストークン',
  'clusters.workerpool.region': 'リージョン',
  'clusters.workerpool.zone': 'アベイラビリティーゾーン',
  'clusters.workerpool.instanceType': 'インスタンスタイプ',
  'clusters.workerpool.replicas': 'レプリカ数',
  'clusters.workerpool.batchSize': 'バッチサイズ',
  'clusters.workerpool.osImage': 'OS イメージ',
  'clusters.workerpool.volumes': 'ボリューム',
  'clusters.workerpool.format': 'ファイルシステム形式',
  'clusters.workerpool.size': '容量（GiB）',
  'clusters.workerpool.title': 'ノードプール',
  'clusters.workerpool.cloudOptions': 'クラウド設定を追加',
  'clusters.workerpool.volumes.add': 'ボリュームを追加',
  'clusters.create.provider.self': 'セルフホスト',
  'clusters.create.provider.cloud': 'クラウド環境',
  'clusters.create.steps.selectProvider': '環境を選択',
  'clusters.create.configBasic': '基本設定',
  'clusters.create.execCommand': 'コマンドを実行',
  'clusters.create.supportedGpu': '対応 GPU',
  'clusters.create.skipfornow': '今はスキップ',
  'clusters.create.noImages': '利用可能なイメージがありません',
  'clusters.create.noInstanceTypes': '利用可能なインスタンスタイプがありません',
  'clusters.create.noRegions': '利用可能なリージョンがありません',
  'clusters.workerpool.batchSize.desc':
    'ノードプールで同時に作成するノードの数です。',
  'clusters.create.addworker.tips':
    '次のコマンドを実行する前に、<a href={link} target="_blank">前提条件</a>を満たしていることを確認してください。',
  'clusters.create.addCommand.tips':
    '追加するノードで次のコマンドを実行し、クラスターに参加させてください。',
  'clusters.create.addCommand.k8s.tips':
    '登録する Kubernetes クラスターで以下のコマンドを実行し、Kubernetes リソースを作成してクラスターを登録します。',
  'clusters.create.addCommand.k8s.version.warning':
    'サポートされる Kubernetes の最小バージョンは 1.23 です。GPU サービス機能を使用する場合、Kubernetes 1.27 以降が必要です。',
  'cluster.create.checkEnv.tips':
    '次のコマンドで環境の準備ができているか確認してください。',
  'clusters.create.register.tips':
    '追加する Kubernetes クラスターで次のコマンドを実行し、そのノードをクラスターに参加させてください。',
  'cluster.provider.comingsoon': '近日公開',
  'clusters.addworker.nvidiaNotes-01':
    'ノードに送信元 IP アドレスが複数ある場合は、<span class="bold-text">WORKER_IP</span> に使用する IP アドレスを指定してください。<span class="bold-text">hostname -I | xargs -n1</span> で確認できます。',
  'clusters.addworker.nvidiaNotes-02':
    'ノードにモデルディレクトリがすでにある場合は、そのパスを指定してマウントできます。',
  'clusters.addworker.hygonNotes':
    '<span class="bold-text">/opt/hyhal</span> または <span class="bold-text">/opt/dtk</span> が存在しない場合は、対応する Hygon のインストール先を指すシンボリックリンクを作成してください。\n  <span class="desc-fill line-6">ln -s /path/to/hyhal /opt/hyhal</span>\n  <span class="desc-fill line-6">ln -s /path/to/dtk /opt/dtk</span>',
  'clusters.addworker.corexNotes':
    '<span class="bold-text">/usr/local/corex</span> ディレクトリが存在しない場合は、Iluvatar SDK のインストール先を指すシンボリックリンクを作成してください:\n<span class="bold-text">ln -s /path/to/corex /usr/local/corex</span>。',
  'clusters.addworker.metaxNotes':
    '<span class="bold-text">/opt/mxdriver</span> または <span class="bold-text">/opt/maca</span> ディレクトリが存在しない場合は、MetaX のドライバーと SDK のインストール先を指すシンボリックリンクを作成してください:\n<span class="desc-fill">ln -s /path/to/mxdriver /opt/mxdriver</span>\n<span class="desc-fill">ln -s /path/to/maca /opt/maca</span>。',
  'clusters.addworker.cambriconNotes':
    '<span class="bold-text">/usr/local/neuware</span> ディレクトリが存在しない場合は、Cambricon のインストール先を指すシンボリックリンクを作成してください:\n<span class="bold-text">ln -s /path/to/neuware /usr/local/neuware</span>。',
  'clusters.addworker.hygonNotes-02':
    'デバイスの検出に失敗する場合は、<span class="bold-text">--env ROCM_SMI_LIB_PATH=/opt/hyhal/lib</span> を削除してみてください。',
  'clusters.addworker.ascendNotes':
    'Ascend A5（Ascend 950）を使用する場合は、<span class="bold-text">--volume /:/host:ro</span> を追加してホストのルートディレクトリ <span class="bold-text">/</span> を読み取り専用でマウントし、TokenFlash が <span class="bold-text">/etc/hccl_rootinfo.json</span>、<span class="bold-text">/lib/route.conf</span>、および <span class="bold-text">/etc/hixlep</span>（ホストに存在する場合）などのホスト設定ファイルを確認できるようにしてください。 このディレクトリを自動マウントしないランタイム（0.2.10 など）で Host RoCE を使用する場合は、<span class="bold-text">--volume /etc/hixlep:/etc/hixlep:ro</span> を指定して、読み取り専用の明示的なマウントを維持してください。',
  'clusters.addworker.selectCluster': 'クラスターを選択',
  'clusters.addworker.selectCluster.tips':
    '<span class="bold-text">Docker 以外</span>の場合は、クラスターページでクラスターを登録するか、ノードプールを管理してください。',
  'clusters.addworker.selectGPU': 'GPU ベンダーを選択',
  'clusters.addworker.selectGPU.multiTag': '複数選択',
  'clusters.addworker.selectHardware': 'ハードウェアタイプを選択',
  'clusters.addworker.selectHardware.subtitle':
    'このクラスターでワーカーをデプロイするハードウェアの種類をすべて選択してください',
  'clusters.addworker.cpuNode.tips':
    'GPU のないすべてのノードにワーカーをデプロイします。コントロールプレーンと GPU ノードが同じクラスターにあり、CPU ノードでワーカーを実行しない場合は選択しないでください。',
  'clusters.addworker.noWorkerSelected.error':
    'ハードウェアの種類を 1 つ以上選択してください。CPU ノードと GPU ベンダーのどちらも選択しないと、ワーカーはデプロイされません。',
  'clusters.addworker.checkEnv': '環境を確認',
  'clusters.addworker.checkEnv.cpuOnlyTips':
    'CPU 専用クラスターを登録しています。次のコマンドで、Kubernetes クラスターに準備完了のノードが少なくとも 1 台あることを確認してください。',
  'clusters.addworker.specifyArgs': '引数を指定',
  'clusters.addworker.dtkVersion': 'DTK バージョン',
  'clusters.addworker.runCommand': 'コマンドを実行',
  'clusters.addworker.specifyWorkerIP': 'ノード IP',
  'clusters.addworker.detectWorkerIP': 'ノード IP を自動検出',
  'clusters.addworker.specifyWorkerAddress': 'ノードの外部アドレス',
  'clusters.addworker.detectWorkerAddress': 'ノードの外部アドレス',
  'clusters.addworker.detectWorkerAddress.tips':
    '指定しない場合はノード IP を使用します。',
  'clusters.addworker.externalIP.tips':
    'VPC やプライベートネットワークで実行する場合は、TokenFlash サーバーから到達可能なノードの外部アドレスを指定してください。',
  'clusters.addworker.enterWorkerIP': 'ノード IP を入力',
  'clusters.addworker.enterWorkerIP.error': 'ノード IP を入力してください',
  'clusters.addworker.enterWorkerAddress': 'ノードの外部アドレスを入力',
  'clusters.addworker.enterWorkerAddress.error':
    'ノードの外部アドレスを入力してください',
  'clusters.addworker.kvTransferInterface.tips':
    '組み込みの vLLM NIXL と SGLang NIXL のデプロイに適用されます。ワーカーノードに複数のネットワークインターフェースがある場合は、KV 転送に使用するものを指定してください。',
  'clusters.addworker.findRdmaPorts': 'RDMA ポートを確認',
  'clusters.addworker.rdmaPorts.tips':
    'ワーカーのホストで実行し、KV 転送に使用するアクティブな HCA ポートを貼り付けてください。複数のポートはカンマで区切ります。',
  'clusters.addworker.extraVolume': '追加ボリュームのマウント',
  'clusters.addworker.cacheVolume': 'モデルキャッシュボリュームのマウント',
  'clusters.addworker.cacheVolume.tips':
    'モデルキャッシュのディレクトリを変更する場合は、マウントするパスを指定できます。',
  'clusters.addworker.configSummary': '設定の概要',
  'clusters.addworker.gpuVendor': 'GPU ベンダー',
  'clusters.addworker.workerIP': 'ノード IP',
  'clusters.addworker.workerExternalIP': 'ノードの外部アドレス',
  'clusters.addworker.notSpecified': '未指定',
  'clusters.addworker.autoDetect': '自動検出',
  'clusters.addworker.extraVolume.holder':
    '例: /data/models（パスは / で始めてください）。複数のパスはカンマで区切ってください。',
  'clusters.addworker.cacheVolume.holder':
    '例: /data/cache（パスは / で始めてください）',
  'clusters.addworker.vendorNotes.title': '{vendor} デバイスに関する注意事項',
  'clusters.addworker.amdNotes-01':
    '<span class="bold-text">/opt/rocm</span> ディレクトリが存在しない場合は、ROCm のインストール先を指すシンボリックリンクを作成してください: <span class="bold-text">ln -s /path/to/rocm /opt/rocm</span>。',
  'clusters.addworker.amdNotes-02': `ホスト上で複数の ROCm バージョンを管理している場合、検出の失敗を避けるために <span class="bold-text">/opt/rocm/lib</span> をマウントする必要があります。`,
  'clusters.addworker.message.success_single':
    '新しいノードを {count} 台クラスターに追加しました。',
  'clusters.addworker.message.success_multiple':
    '新しいノードを {count} 台クラスターに追加しました。',
  'clusters.create.serverUrl': 'TokenFlash サーバー URL',
  'clusters.create.workerConfig': 'ノード設定',
  'clusters.chartValues.title': 'チャート値（YAML）',
  'clusters.chartValues.tip':
    'TokenFlash の Helm チャート用の値です。チャートと同じキーを使用し、サーバーが導出した値にマージされます。上に専用の項目がない、チャートやサブチャートの設定を指定できます（例：クラスターが既に提供しているコンポーネントを無効にする）。Helm と同様、リストは追記されず、置き換えられます。',
  'clusters.chartValues.reapply.tip':
    'クラスターを保存しても Kubernetes 側は変更されません。「クラスターを登録」を再実行してマニフェストを取得し、再度適用してください。クラスター内の Job がマニフェストの設定と現在の Helm リリースの設定を比較し、差分がある場合にのみアップグレードします。',
  'clusters.chartValues.doc.chart': 'チャート値',
  'clusters.chartValues.doc.operator': 'Operator のチャート',
  'clusters.chartValues.error.invalidYaml': 'YAML 形式のエラー：{reason}',
  'clusters.chartValues.error.notJson':
    '{path} の値が文字列・数値・真偽値・リスト・マッピングのいずれでもありません。YAML が日付またはバイナリ値として解釈しており、そのままでは渡せません。引用符で囲むとテキストとして保持されます。',
  'clusters.chartValues.error.unsafeInteger':
    '{path} の整数は正確に扱える範囲を超えています。YAML の解析時点で丸められているため、別の値が送信されます。引用符で囲むと桁がそのまま保たれます。',
  'clusters.chartValues.error.notMapping':
    'チャート値は YAML のキーと値のマッピングで指定してください。単一の値や配列は指定できません。',
  'clusters.edit.registration.changed.tip':
    'ノード登録時に適用される設定を変更しました。変更を有効にするには、対象クラスターで登録コマンドを再実行してください。',
  'clusters.addworker.containerName': 'ワーカーコンテナ名',
  'clusters.addworker.containerName.tips':
    'ワーカーコンテナの名前を指定してください。',
  'clusters.addworker.dataVolume': 'TokenFlash データボリューム',
  'clusters.addworker.dataVolume.tips':
    'TokenFlash のデータ保存先パスを指定してください。',
  'clusters.table.ip.internal': '内部',
  'clusters.table.ip.external': '外部',
  'clusters.form.serverUrl.tips':
    'ノードから TokenFlash サーバーに直接アクセスできない場合は、到達可能なサーバーの外部アドレスを指定してください。例：{example}',
  'clusters.form.setDefault': 'デフォルトに設定',
  'clusters.form.setDefault.tips': 'デプロイ時のデフォルトクラスターです。',
  'clusters.addworker.noClusters':
    '利用可能な Docker クラスターが見つかりません',
  'clusters.create.steps.complete.tips': 'クラスターを作成しました。',
  'clusters.create.steps.complete': '完了',
  'clusters.create.steps.configure': '設定',
  'clusters.create.dockerTips1':
    '次に、このクラスターにノードを追加してください。',
  'clusters.create.dockerTips2':
    'この手順をスキップし、後からクラスター一覧で追加することもできます。',
  'clusters.create.k8sTips1':
    '次に、既存の Kubernetes クラスターを登録してください。',
  'clusters.create.k8sTips2':
    'この手順をスキップし、後からクラスター一覧で登録することもできます。',
  'clusters.addworker.theadNotes':
    '<span class="bold-text">/usr/local/PPU_SDK</span> ディレクトリが存在しない場合は、T-Head PPU SDK のインストール先を指すシンボリックリンクを作成してください: <span class="bold-text">ln -s /path/to/PPU_SDK /usr/local/PPU_SDK</span>。',
  'clusters.addworker.theadNotes-02':
    'T-Head PPU は、デバイスの割り当てに Container Device Interface（CDI）を使用します。CDI の生成には <span class="bold-text">/var/run/cdi</span> ディレクトリが利用可能である必要があります。',
  'clusters.addworker.intelNotes':
    'Intel GPU は、デバイスの割り当てに Docker Container Device Interface（CDI）を使用します。Docker で CDI を有効にし、CDI の生成に <span class="bold-text">/var/run/cdi</span> ディレクトリが利用可能であることを確認してください。CDI ポリシーはワーカーノード全体に適用されるため、複数ベンダー混在ホスト（例：Intel + NVIDIA）では他ベンダーの CDI 仕様も生成してください（例：<span class="bold-text">nvidia-ctk</span>）。',
  'clusters.addworker.denglinNotes':
    'Denglin GPU には <span class="bold-text">dlrt</span> コンテナランタイムが必要です。ワーカーノードを追加する前に Docker に登録してください。DLRT は DLML とデバイスノードをワーカーノードコンテナに注入します。',
  'clusters.addworker.nvidiaNotes':
    'TokenFlash の組み込み推論バックエンドには <span class="bold-text">CUDA 12.8</span> 以降が必要です。NVIDIA ドライバーがバージョン <span class="bold-text">570</span> 以降であることを確認してください。',
  'clusters.volume.confirmExistingPath':
    'このクラスターにはデータボリュームが登録されていません。各ノードのデータディレクトリを確認し、ホストパスを入力してください。設定を保存してもファイルは移動しません。',
  'clusters.volume.title': 'ボリュームマウント',
  'clusters.volume.name': 'ボリューム名',
  'clusters.volume.mountPath': 'コンテナ内のパス',
  'clusters.volume.mountPath.format': 'パスは / で始める必要があります',
  'clusters.volume.readOnly': '読み取り専用',
  'clusters.volume.sourceType': 'ストレージの提供元',
  'clusters.volume.sourceType.hostPath': 'ホストパス',
  'clusters.volume.sourceType.pvc': '永続ボリューム要求（PVC）',
  'clusters.volume.sourceType.configMap': 'ConfigMap',
  'clusters.volume.hostPath.path': 'ホストパス',
  'clusters.volume.hostPath.type': 'パスの種類',
  'clusters.volume.hostPath.type.directory': 'ディレクトリ',
  'clusters.volume.hostPath.type.directoryOrCreate':
    'ディレクトリ（存在しない場合は作成）',
  'clusters.volume.hostPath.type.file': 'ファイル',
  'clusters.volume.hostPath.type.fileOrCreate':
    'ファイル（存在しない場合は作成）',
  'clusters.volume.hostPath.type.socket': 'ソケット',
  'clusters.volume.hostPath.type.charDevice': 'キャラクターデバイス',
  'clusters.volume.hostPath.type.blockDevice': 'ブロックデバイス',
  'clusters.volume.pvc.claimName': 'PVC 名',
  'clusters.volume.pvc.readOnly': '読み取り専用',
  'clusters.volume.configMap.name': 'ConfigMap 名',
  'clusters.volume.configMap.optional': '任意',
  'clusters.volume.add': 'ボリュームマウントを追加',
  'clusters.systemDefaultContainerRegistry.title':
    'デフォルトのコンテナレジストリ',
  'clusters.systemDefaultContainerRegistry.tip':
    'このクラスターで TokenFlash イメージを解決する際に使用するデフォルトのレジストリです。未設定の場合はサーバーのデフォルトを使用します。',
  'clusters.systemDefaultContainerRegistry.dockerHubUnreachable':
    '{provider} のインスタンスは Docker Hub にアクセスできません。ミラーまたはプライベートレジストリを使用してください。',
  'clusters.k8sOptions.title': 'Kubernetes デプロイオプション',
  'clusters.imageCredentials.title': 'レジストリの認証情報',
  'clusters.imageCredentials.add': '認証情報を追加',
  'clusters.imageCredentials.registry': 'レジストリのアドレス',
  'clusters.imageCredentials.username': 'ユーザー名',
  'clusters.imageCredentials.password': 'パスワード',
  'clusters.nodeSelector.title': 'ノードセレクター',
  'clusters.nodeSelector.tip':
    '各ワーカーの DaemonSet に含まれる Pod の nodeSelector に適用します。ラベルが一致するノードにのみワーカーが配置されます。',
  'clusters.operatorImage.title': 'Operator イメージ',
  'clusters.operatorImage.tip':
    'TokenFlash Operator のコンテナイメージを上書きします。空欄にするとサーバーのデフォルトを使用します。',
  'clusters.namespace.title': '名前空間',
  'clusters.namespace.tip':
    'クラスターのマニフェストを生成する Kubernetes の名前空間です。空欄にすると tokenflash-system を使用します。',
  'clusters.clusterType.title': 'クラスターの種類',
  'clusters.modelService.title': 'モデルサービス',
  'clusters.modelService.tip':
    '大規模モデルの推論や API の提供に適しています。モデル API の公開やトークンベースのサービスなどに使用できます。',
  'clusters.gpuInstances.title': 'GPU サービス',
  'clusters.gpuInstances.tip':
    'オンデマンドの GPU 計算に使用します。対話的な開発、学習ジョブ、カスタム環境などが対象です。',
  'clusters.gpuInstances.staticAddress': 'GPU サービスの固定アクセスアドレス',
  'clusters.gpuInstances.staticAddress.tip':
    'Operator がこのクラスター内の GPU インスタンスにアクセスする際の固定アドレスです（LoadBalancer の VIP など）。Operator のデフォルトは空欄で、ホストの IP からアクセスアドレスを生成します。変更は新しく作成するインスタンスにのみ適用され、デプロイ済みの GPU インスタンスのアドレスは変わりません。',
  'clusters.gpuInstances.derivedFromNode':
    'ノードからインスタンスタイプを自動生成',
  'clusters.gpuInstances.derivedFromNode.tip':
    'Operator がノードのハードウェアからインスタンスタイプと対応するキューを自動生成するかどうかを指定します。有効にすると、ノードの構成ごとにインスタンスタイプを生成します。無効にすると、リソース構成のみを整合させ、すべてのインスタンスタイプを手動で定義する必要があります。Operator のデフォルトは有効です。',
  'clusters.gpuInstances.mixedOnNode':
    'ノード上で異なるインスタンスタイプの混在を許可',
  'clusters.gpuInstances.mixedOnNode.tip':
    '同じノードでアクセラレーター付きと CPU のみの両方のインスタンスタイプを提供できるかを指定します。有効にすると、ノードは提供可能なすべてのタイプに含まれます。無効にすると、アクセラレーターがあるノードはアクセラレーター付きのタイプに、CPU のみのノードは汎用タイプにのみ含まれます。Operator のデフォルトは有効です。',
  'clusters.gpuInstances.setting.enabled': '有効',
  'clusters.gpuInstances.setting.disabled': '無効',
  'clusters.gpuInstances.setting.unmanaged':
    '管理対象外（クラスターの設定を維持）',

  // Topology: where this cluster's workers sit.
  'clusters.topology.title': 'トポロジー設定',
  'clusters.topology.load.failed': 'トポロジーを読み込めませんでした。',
  'clusters.topology.save.failed': '保存できませんでした。',
  'clusters.topology.preview.failed':
    'このマッピングをプレビューできませんでした。',
  'clusters.topology.preview.noWorkers':
    'このクラスターにはまだノードがありません。',
  'clusters.topology.preview.capacity':
    'ノード {workers} 台 · GPU {gpus} 枚 · 未割り当て {free}',
  'clusters.topology.cluster': 'クラスター',
  'clusters.topology.discard.ok': '変更を破棄',
  'clusters.topology.field.region': 'リージョン',
  'clusters.topology.field.zone': 'アベイラビリティーゾーン',
  'clusters.topology.field.room': 'マシンルーム',
  'clusters.topology.field.row': 'ラック列',
  'clusters.topology.field.rack': 'ラック',
  'clusters.topology.field.switch': 'アクセススイッチ',
  'clusters.topology.field.acceleratorDomain': 'アクセラレータードメイン',
  'clusters.topology.field.host': 'ホスト',
  'clusters.topology.field.region.tips':
    'クラウドリージョンまたはデータセンター',
  'clusters.topology.field.zone.tips':
    'クラウドのアベイラビリティーゾーンまたはマシンルーム',
  'clusters.topology.field.room.tips': 'マシンルーム',
  'clusters.topology.field.row.tips': 'ラックの列',
  'clusters.topology.field.rack.tips': 'ラックまたはキャビネット',
  'clusters.topology.field.switch.tips':
    '手入力、または Topograph などのツールが書き込む',
  'clusters.topology.field.acceleratorDomain.tips':
    'デバイスが報告しない場合は手入力',
  'clusters.topology.overview.workers': 'ノード {count} 台',
  'clusters.topology.overview.domains': '{field} {count} 個',
  'clusters.topology.overview.unfilled':
    '{count} 台のノードで {field} が未設定です',
  'clusters.topology.previewing': '● プレビュー中',
  'clusters.topology.previewing.long':
    '● プレビュー中：メインパネルには未保存のマッピングを表示しています',
  'clusters.topology.view.table': '表',
  'clusters.topology.view.tree': 'ツリー',
  'clusters.topology.search.placeholder': 'ホストを検索',
  'clusters.topology.columns': '列の設定',
  'clusters.topology.columns.fields': 'トポロジー階層',
  'clusters.topology.columns.manage': '階層を管理',
  'clusters.topology.columns.mapping': '階層を管理',
  'clusters.topology.batch.button': '階層の値を設定',
  'clusters.topology.batch.title': '階層の値を設定',
  'clusters.topology.batch.selected': '{count} 台選択中',
  'clusters.topology.batch.field': 'トポロジー階層',
  'clusters.topology.batch.value': 'ラベル値',
  'clusters.topology.batch.value.placeholder': 'ラベル値を選択または入力',
  'clusters.topology.batch.labelKey': 'ラベル：{key}',
  'clusters.topology.batch.summary':
    '{count} 台のノードの {field} を {value} に設定します',
  'clusters.topology.batch.noWritableLayers':
    '設定できる階層がありません。先に「階層を管理」でラベルキーを設定してください。',
  'clusters.topology.batch.clearHint':
    '書き込んだラベルを削除すると、階層の値が別の候補ラベルやデバイスの報告値に戻る場合があります。',
  'clusters.topology.batch.clearSummary':
    '{count} 台のノードから、この階層に書き込んだラベルを削除します。',
  'clusters.topology.batch.clearExisting':
    '{count} 台のノードのラベルを削除します：{names}',
  'clusters.topology.batch.overwrite':
    '{count} 台のノードの既存値を上書きします：{names}',
  'clusters.topology.batch.overwriteAuto':
    '{count} 台のノードでデバイスの報告値を上書きします',
  'clusters.topology.batch.more': '{names} など計 {count} 台',
  'clusters.topology.batch.apply': '{count} 台に適用',
  'clusters.topology.toast.setOne': '{host} の{field}を {value} に設定しました',
  'clusters.topology.toast.clearedOne': '{host} の{field}をクリアしました',
  'clusters.topology.toast.set':
    '{count} 台のノードの {field} を {value} に設定しました',
  'clusters.topology.toast.cleared':
    '{count} 台のノードの {field} をクリアしました',
  'clusters.topology.toast.firstWrite': '（以後のスケジューリングにのみ影響）',
  'clusters.topology.undo': '元に戻す',
  'clusters.topology.undo.done': '元に戻しました',
  'clusters.topology.undo.failed': '元に戻せませんでした：{reason}',
  'clusters.topology.cell.fill': '{field}を入力',
  'clusters.topology.cell.unfilled': '階層の値が未設定',
  'clusters.topology.cell.noKeys.tips':
    'まず「階層を管理」でこの階層のラベルキーを設定してください。',
  'clusters.topology.cell.aria': '{field}、{state}、{host}',
  'clusters.topology.state.unfilled': '未入力',
  'clusters.topology.state.discovered.aria': '{value}（デバイスの報告値）',
  'clusters.topology.state.override.aria': '{value}、手入力で上書き',
  'clusters.topology.state.discovered.tips':
    'デバイスが報告した値です（{key}）。手入力すると上書きされます。',
  'clusters.topology.state.override.tips':
    '手入力した値です。クリアするとデバイスの報告値 {value} に戻ります。',
  'clusters.topology.state.user.tips': '取得元ラベル：{key}',
  'clusters.topology.override.confirm':
    'デバイスが報告した値です。手入力すると上書きされます。',
  'clusters.topology.override.ok': '上書き',
  'clusters.topology.value.count': '{count} 台',
  'clusters.topology.value.create': '「{value}」を作成',
  'clusters.topology.value.clear': 'クリア',
  'clusters.topology.value.empty':
    '選択できる値がありません。ラベル値を入力してください。',
  'clusters.topology.column.menu': '{field} 列メニュー',
  'clusters.topology.column.fillUnfilled': '未入力の {count} 台に一括で入力…',
  'clusters.topology.column.fillBySwitch':
    'アクセススイッチ別に入力（{count} グループ）…',
  'clusters.topology.source.user': '手入力',
  'clusters.topology.source.discovered': '自動',
  'clusters.topology.source.node': 'K8s ノード',
  'clusters.topology.host.online': 'オンライン',
  'clusters.topology.host.offline': 'オフライン',
  'clusters.topology.tree.byLayer': '階層別',
  'clusters.topology.tree.byField': '{field}別',
  'clusters.topology.tree.expandAll': 'すべて展開',
  'clusters.topology.tree.collapseAll': 'すべて折りたたむ',
  'clusters.topology.tree.unfilled': '未設定',
  'clusters.topology.tree.unmatched.tips':
    'これらのノードには、この階層に対応するラベル値がありません。',
  'clusters.topology.tree.candidateKeys':
    '候補ラベルキー（いずれかのラベルを設定）',
  'clusters.topology.tree.more': 'あと {count} 台',
  'clusters.topology.tree.hostCapacity': '{gpus} GPU · 未割り当て {free}',
  'clusters.topology.mapping.title': '階層を管理',
  'clusters.topology.mapping.intro':
    '候補のラベルキーを上から順にノードのラベルと照合し、最初に見つかった空でない値を階層の値として使用します。',
  'clusters.topology.mapping.keysPriority': '候補のラベルキー（優先度順）',
  'clusters.topology.mapping.classified': '認識 {classified} / {total}',
  'clusters.topology.mapping.noKeys': 'ラベルキー未設定',
  'clusters.topology.mapping.noKeys.add':
    'ラベルキー未設定（クリックして追加）',
  'clusters.topology.layer.builtin': '[組み込み]',
  'clusters.topology.layer.labelKeys': 'ラベルキー',
  'clusters.topology.layer.addKey': '候補キーを追加',
  'clusters.topology.layer.insert': '階層を挿入',
  'clusters.topology.layer.rename': '名前を変更',
  'clusters.topology.layer.rename.tips':
    '表示名のみ変更します。階層 ID、ラベルキー、モデルに保存されたトポロジーアフィニティの設定は変わりません。空欄にすると既定の名前に戻ります。階層 ID：',
  'clusters.topology.layer.rename.taken':
    '同じチェーン上の別の階層がその名前を使用しています。',
  'clusters.topology.layer.disable': '無効化',
  'clusters.topology.layer.disabled': '（無効）',
  'clusters.topology.layer.enable': '有効化',
  'clusters.topology.layer.inUse': 'この階層はモデルで使用中です',
  'clusters.topology.layer.inUse.tips':
    '次のモデルのトポロジーアフィニティでこの階層を指定しています。削除すると制約が失われるため、先にモデルの設定を変更してください。対象モデル：{models}',
  'clusters.topology.layer.name': '名前',
  'clusters.topology.advanced.hostKeys': '組み込み（ノード名に基づく）',
  'clusters.topology.advanced.locked':
    'TokenFlash 専用のキーです。表で手入力した値はこのキーに保存されます。削除や移動はできません。',
  'clusters.topology.advanced.suggestions': '検出されたラベルキー',
  'clusters.topology.advanced.suggestion':
    'ノード {workers} 台 · 値 {values} 件 · 推定フィールド：{field}',
  'clusters.topology.advanced.discard': '未保存の階層変更を破棄しますか？',
  'clusters.topology.advanced.discard.tips':
    '今回の階層と候補ラベルキーへの変更は保存されません。',
  'clusters.topology.advanced.discard.cancel': '編集を続ける',
  'clusters.topology.advanced.saved':
    '保存しました。以後のスケジューリングにのみ影響し、実行中のグループは移動されません。',
  'clusters.topology.keys.workerLabels': 'ノードのラベル',
  'clusters.topology.keys.placeholder': 'ラベルキーを入力または選択',
  'clusters.topology.keys.invalid':
    'Kubernetes のラベルキーが無効です（接頭辞は 253 文字以内、名前は 63 文字以内、英数字と - _ . が使用可能）。',
  'clusters.topology.keys.usage':
    '{count} 台のノードにこのラベルキーがあります（値は {values} 種類）',
  'clusters.topology.keys.exists': 'このキーはすでに追加されています',
  'clusters.topology.custom.title': '階層を追加',
  'clusters.topology.custom.insertHere': 'ここに階層を挿入',
  'clusters.topology.custom.name.placeholder': '階層名',
  'clusters.topology.custom.name.required': '名前を入力してください',
  'clusters.topology.custom.name.taken': 'この名前は使用済みか予約語です',
  'clusters.topology.custom.name.tips':
    'デプロイフォームの選択肢に表示されます',
  'clusters.topology.custom.position': '階層構造内の位置',
  'clusters.topology.custom.slot.insert': 'ここに挿入',
  'clusters.topology.custom.slot.placeholder': '新しい階層',
  'clusters.topology.custom.slot.explain':
    '1 つの{parent}に複数の{name}があり、1 つの{name}に複数の{child}があります',
  'clusters.topology.custom.slot.explain.top':
    '1 つの{name}に複数の{child}があります',
  'clusters.topology.custom.keys.tips':
    'カスタム階層には専用のキーがありません。表から手入力するには、書き込み先のキーを先頭に設定してください。',
  'clusters.topology.custom.referenced':
    '「{name}」は削除できません。以下のモデルの KV 転送の局所性設定で参照されています。',
  'clusters.table.gpuLoad': 'GPU 使用率',
  'clusters.table.vramLoad': 'GPU メモリ使用率',
  'clusters.table.cpuLoad': 'CPU 使用率',
  'clusters.table.ramLoad': 'メモリ使用率',
  'clusters.load.avg': '平均',
  'clusters.load.peak': 'ピーク',
  'clusters.load.onlineGpus': 'オンライン GPU',
  'clusters.load.liveSnapshot': 'リアルタイム負荷スナップショット',
  'clusters.load.liveSnapshotHelp':
    'クラスター内の準備完了（Ready）状態のノードを対象に、リソース使用率と容量の逼迫状況をリアルタイムで集計します。',
  'clusters.load.noGpus': 'このクラスターに GPU がありません',
  'clusters.load.noReadyWorkers': '準備完了状態のノードがありません',
  'clusters.monitoring.historyHelp':
    'データソース：クラスター内のアクセスが許可されたノードから Prometheus が収集したハードウェア監視データ',
  'clusters.monitoring.helpValues':
    '凡例右側は最新の有効サンプル値です。— はデータなし、0 は実測値です。',
  'clusters.monitoring.helpAvgPeak':
    '特定の機器への負荷の集中が平均値に隠れないよう、GPU ごと、ノードごとに平均値とピーク値を集計します。',
  'clusters.monitoring.vramCapacity': 'GPU メモリ容量',
  'clusters.monitoring.ramCapacity': 'ホストメモリ容量',
  'clusters.monitoring.gpuUtilHelp':
    '選択期間中のクラスター全体の平均 GPU 使用率と個々の GPU のピーク使用率です。',
  'clusters.monitoring.vramUtilHelp':
    '選択期間中のクラスター全体の平均 GPU メモリ使用率と個々の GPU のメモリ使用率のピーク値です。',
  'clusters.monitoring.vramCapacityHelp':
    '選択期間中のクラスター全体の GPU メモリ実使用量と物理容量の合計を比較します。',
  'clusters.monitoring.cpuUtilHelp':
    'クラスター全体の平均 CPU 使用率と個々のノードの CPU 使用率のピーク値です。',
  'clusters.monitoring.ramUtilHelp':
    'クラスター全体の平均メモリ使用率と個々のノードのメモリ使用率のピーク値です。',
  'clusters.monitoring.ramCapacityHelp':
    'クラスター内の全ノードのメモリ実使用量と物理メモリの総容量を比較します。',
  'clusters.monitoring.gpuSectionHelp':
    'クラスター全体の GPU と GPU メモリの使用率の推移です。特定の GPU への負荷の集中を把握できるよう、平均値とピーク値を併記します。',
  'clusters.monitoring.hostSectionHelp':
    'クラスター全体のホスト CPU とメモリの使用率の推移です。特定のノードへの負荷の集中を把握できるよう、平均値とピーク値を併記します。',
  'clusters.state.ready': '準備完了',
  'clusters.state.pending': '待機中',
  'clusters.state.provisioning': 'プロビジョニング中',
  'clusters.state.provisioned': 'プロビジョニング済み',
  'clusters.load.workerSnapshot':
    'リアルタイム負荷 · 準備完了状態のノードからの報告値を集計',
  'clusters.monitoring.historyMissing':
    'このサービスではクラスターの過去のメトリクスを提供していません（HTTP 404）。',
  'clusters.monitoring.loadError': '監視データの読み込みに失敗しました。'
};
