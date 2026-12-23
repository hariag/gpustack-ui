export default {
  'workspace.protectedPlayground.title': '保護された CPU プレイグラウンド',
  'workspace.protectedPlayground.boundary':
    '非公開レビュー専用です。テキストを1件ずつ処理します。ストリーミング、GPU、本番ルーティングは対象外です。',
  'workspace.protectedPlayground.model': '登録済みモデル',
  'workspace.protectedPlayground.prompt': 'メッセージ',
  'workspace.protectedPlayground.send': '1回実行',
  'workspace.protectedPlayground.stopWaiting': '待機を停止',
  'workspace.protectedPlayground.reply': 'モデルの応答',
  'workspace.protectedPlayground.emptyReply': 'テキストは返されませんでした。',
  'workspace.protectedPlayground.limited':
    '組織の本日のトークン上限に達しました。',
  'workspace.protectedPlayground.unconfirmed':
    '実行結果を確認できませんでした。実行済みの可能性があります。自動再試行はしません。',
  'workspace.protectedPlayground.loading': '保護カタログを確認中…',
  'workspace.protectedPlayground.unavailable':
    '保護レビューを利用できないか、権限が変更されました。',
  'workspace.protectedPlayground.noModel':
    'この組織で登録済みかつ接続済みのモデルがありません。',
  'workspace.modelConfigReview.scope':
    'このレビューでは現在の組織にモデル設定を保存するだけです。',
  'workspace.modelConfigReview.create': 'モデル設定を作成',
  'workspace.modelConfigReview.refresh': 'デプロイ一覧を更新',
  'workspace.modelConfigReview.uncertain':
    'サーバーが結果を確認できませんでした。一覧を更新して保存名を確認してください。',
  'workspace.modelConfigReview.saved': 'レプリカ数0で設定を保存しました',
  'workspace.modelConfigReview.save': '設定を保存',
  'workspace.modelConfigReview.review': 'レプリカ数0の設定レビュー',
  'workspace.modelConfigReview.noStart':
    '保存してもモデルやGPU予約、モデルルートは開始されません。',
  'workspace.modelConfigReview.nameRule':
    '有効なモデル名を入力してください（最大63文字）。',
  'workspace.modelConfigReview.cluster': 'この組織が所有するクラスター',
  'workspace.modelConfigReview.reloadClusters': '所有クラスターを再読み込み',
  'workspace.modelConfigReview.noEngine':
    'このクラスターに対応する設定済み推論バックエンドがありません。',
  'workspace.modelConfigReview.version': 'エンジンのバージョン',
  'workspace.modelConfigReview.defaultVersion': 'バックエンドの既定値',
  'workspace.modelConfigReview.conflict':
    '名前、クラスター、バックエンド、または権限が変わりました。選択を確認してから再送信してください。',
  'workspace.modelConfigReview.error':
    '現在のスコープかバックエンド一覧を確認できませんでした。',
  'workspace.modelConfigReview.invalid':
    'モデル名、リポジトリ、クラスター、エンジンを確認してください。',
  'workspace.resources.clusters': '表示可能なクラスタ',
  'workspace.resources.manageableClusters': '管理可能なクラスタ',
  'workspace.resources.models': 'モデル',
  'workspace.resources.callableModels': '呼び出し可能なモデル',
  'workspace.resources.deployments': 'ワークスペースのデプロイ',
  'workspace.resources.clustersNote':
    '所有と共有のクラスタを表示します。表示できても管理権限は得られません。',
  'workspace.resources.manageableClustersNote':
    'サーバーが管理可能と確認したクラスタです。この表はリソースを変更しません。',
  'workspace.resources.callableModelsNote':
    '呼び出し権限はリクエストを許可しますが、デプロイの管理権限ではありません。',
  'workspace.resources.deploymentsNote':
    '選択したワークスペースが所有するデプロイです。所有関係は変更権限を示しません。',
  'workspace.resources.name': '名前',
  'workspace.resources.relation': '関係',
  'workspace.resources.owned': 'このワークスペースの所有',
  'workspace.resources.accessOnly': '共有アクセスのみ',
  'workspace.resources.visible': '表示可能、所有者不明',
  'workspace.resources.managementScope': '管理範囲を確認済み',
  'workspace.resources.callable': '呼び出し可能',
  'workspace.resources.refresh': '更新',
  'workspace.resources.unavailable': 'リソース一覧を確認できませんでした。',
  'workspace.resources.retry': '再試行',
  'workspace.resources.empty': '表示するリソースがありません。',
  'workspace.ledger.usage': 'ワークスペース使用量',
  'workspace.ledger.overview': '概要',
  'workspace.ledger.mine': '自分のリクエスト',
  'workspace.ledger.organization': '組織の使用量明細',
  'workspace.ledger.mineNote':
    '選択したワークスペースの自分のリクエスト。他のメンバーは含みません。',
  'workspace.ledger.orgNote':
    'この組織に帰属するメンバーの使用量です。請求やクォータではありません。',
  'workspace.ledger.time': '時刻',
  'workspace.ledger.model': 'モデル',
  'workspace.ledger.status': 'HTTP ステータス',
  'workspace.ledger.tokens': 'トークン',
  'workspace.ledger.images': '画像',
  'workspace.ledger.requests': 'リクエスト',
  'workspace.ledger.refresh': '更新',
  'workspace.ledger.unavailable': '使用量の記録を確認できませんでした。',
  'workspace.ledger.retry': '再試行',
  'workspace.ledger.empty': '指定の期間にリクエストはありません。',
  'workspace.ownerWrite.editDescription': '説明を編集',
  'workspace.ownerWrite.descriptionOnly':
    '説明だけが変わります。キーの権限、有効期限、キーの値は変わりません。',
  'workspace.ownerWrite.descriptionField': '説明',
  'workspace.ownerWrite.descriptionLimit': '512 文字以内で入力してください。',
  'workspace.ownerWrite.descriptionChanged':
    'キーが変更されたかページから移動しました。一覧を更新して再編集してください。',
  'workspace.ownerWrite.actions': '操作',
  'workspace.ownerWrite.promote': '所有者にする',
  'workspace.ownerWrite.remove': 'メンバーを削除',
  'workspace.ownerWrite.revoke': 'キーを取り消す',
  'workspace.ownerWrite.confirmPromotion':
    'このメンバーは組織の管理権限を取得します。続行しますか？',
  'workspace.ownerWrite.conflict':
    '現在の組織状態と競合しています。メンバー削除では既存の組織 API キーを確認するか、一覧を更新して再試行してください。',
  'workspace.ownerWrite.denied':
    '組織または対象を確認できないか、権限がありません。更新して再試行してください。',
  'workspace.ownerWrite.failed':
    '結果を確認できませんでした。ページを更新してから再試行してください。',
  'workspace.ownerWrite.reviewKeys': '組織の API キーを確認',
  'workspace.switch': 'ワークスペース',
  'workspace.choose': 'ワークスペースを選択',
  'workspace.personal': '個人',
  'workspace.platform': 'プラットフォーム（すべての組織）',
  'workspace.keys': 'API キー',
  'workspace.keysScope':
    '選択したワークスペースのキー情報を表示します。シークレット値は表示されません。',
  'workspace.unavailable': 'ワークスペースのデータを検証できませんでした。',
  'workspace.retry': '再試行',
  'workspace.emptyKeys': 'このワークスペースに API キーはありません。',
  'workspace.removed':
    '保存したワークスペースは利用できません。別のワークスペースを選択してください。',
  'workspace.unsupported': 'このページは選択したワークスペースに未対応です。',
  'workspace.noFallback': '他のワークスペースのデータは読み込んでいません。',
  'workspace.workbench': '組織ワークベンチ',
  'workspace.logout': 'ログアウト',
  'workspace.myModels': 'マイモデル',
  'workspace.myModelsNote':
    '読み取り専用：共有モデルを含む、ここでアクセス可能な最初の50件の名前です。',
  'workspace.loadingModels': 'このワークスペースのモデルを読み込み中…',
  'workspace.emptyModels': 'このワークスペースで利用可能なモデルはありません。',
  'workspace.visibleClusters': '表示可能なクラスター',
  'workspace.visibleClustersNote':
    '読み取り専用：このワークスペースでアクセスできる最初の50件。表示可能でも管理権限があるとは限りません。',
  'workspace.loadingClusters': 'このワークスペースのクラスターを読み込み中…',
  'workspace.emptyClusters':
    'このワークスペースで利用可能なクラスターはありません。',
  'workspace.clusterOwned': 'このワークスペースが所有',
  'workspace.clusterShared': 'アクセスのみ',
  'workspace.clusterVisibleOnly': '表示可能、所有者情報なし',
  'workspace.usageNav': 'トークン使用量',
  'workspace.selfUsage': 'マイ トークン使用量',
  'workspace.selfUsageNote':
    '読み取り専用：このワークスペースで自分のアカウントに記録されたトークン。請求や上限ではありません。',
  'workspace.selfUsageDates':
    '対象日：{start} ～ {end}。記録にはサーバーの集計タイムゾーンが使われます。',
  'workspace.loadingUsage': 'トークン使用量を読み込み中…',
  'workspace.emptyUsage': 'この期間に記録されたトークン使用量はありません。',
  'workspace.usageToken_input': '入力トークン',
  'workspace.usageToken_output': '出力トークン',
  'workspace.usageToken_total': '合計トークン',
  'workspace.refreshWorkspaces': 'ワークスペースを更新',
  'workspace.qualifying': '現在のワークスペースを確認中…',
  'workspace.sessionChanged':
    'このタブでサインインを確認できませんでした。再読み込みしてください。',
  'workspace.deploymentsNav': 'デプロイ',
  'workspace.deploymentSummary': 'デプロイ概要',
  'workspace.deploymentSummaryNote':
    '読み取り専用：この組織が所有する最初の50件。レプリカ数は健全性チェックではありません。',
  'workspace.deploymentLoading': 'この組織のデプロイを読み込み中…',
  'workspace.deploymentEmpty': 'この組織にデプロイはありません。',
  'workspace.deploymentNotReported': '報告なし',
  'workspace.deploymentBackend': 'バックエンド：{value}',
  'workspace.deploymentDesired': '希望レプリカ数：{value}',
  'workspace.deploymentReady': '準備済みレプリカ数：{value}',
  'workspace.playgroundLabNav': '組織プレイグラウンド',
  'workspace.playgroundLabTitle': '組織プレイグラウンド（限定プレビュー）',
  'workspace.playgroundLabAbout':
    'この組織で許可されたモデルのみ使用できます。このプレビューは請求記録に追加されません。',
  'workspace.playgroundLabModels': '許可されたモデルを読み込む',
  'workspace.playgroundLabCancel': '待機をキャンセル',
  'workspace.playgroundLabDenied':
    'セッションまたは組織へのアクセス権が失効しました。ワークスペースを更新して再試行してください。',
  'workspace.playgroundLabUnavailable':
    'プレビューサービスを利用できません。別の組織や接続先には切り替えていません。',
  'workspace.playgroundLabEmpty':
    'この組織にはプレビューで使えるモデルがありません。',
  'workspace.playgroundLabModel': 'モデル',
  'workspace.playgroundLabModelRequired': 'モデルを選択してください。',
  'workspace.playgroundLabPrompt': 'プロンプト',
  'workspace.playgroundLabPromptRequired': 'プロンプトを入力してください。',
  'workspace.playgroundLabSend': '送信',
  'workspace.playgroundLabAnswer': '回答',
  'workspace.playgroundLabUsage':
    '入力：{input} トークン、出力：{output} トークン。',
  'workspace.playgroundLabSending':
    '回答がすべて生成されるまで待機しています。',
  'workspace.playgroundLabCheckSubmission': '前回のリクエストを確認',
  'workspace.playgroundLabRecoveryAbout':
    '確認は状態の照会のみで、再送しません。送信すると新しい推論を開始します。待機を終了しても推論は取り消されません。',
  'workspace.playgroundLabCheckingSubmission': '前回のリクエストを確認中…',
  'workspace.playgroundLabEngineConfirmed':
    'モデルは処理を完了しました。前回の回答は復元できません。',
  'workspace.playgroundLabUnconfirmed':
    '処理の実行を確認できません。リクエストは再送していません。',
  'workspace.playgroundLabNoSubmission':
    'このタブに現在のワークスペースで確認できる最近のリクエストはありません。',
  'workspace.playgroundLabStatusUnavailable':
    '状態を照会できません。リクエストの有効期限が切れた可能性があります。再送はしていません。',
  'workspace.playgroundLabStorageUnavailable':
    'ブラウザーが復元用の識別子を保存できなかったため、モデルにはリクエストを送信していません。',
  'workspace.playgroundLabNewSubmission': '新しいリクエストを送信',
  'workspace.playgroundLabStopWaiting': '待機を終了'
};
