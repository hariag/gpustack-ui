export default {
  'organizations.preview.quota.title': '1日のトークン上限',
  'organizations.preview.quota.refresh': '上限を再読み込み',
  'organizations.preview.quota.edit': '1日のトークン上限を変更',
  'organizations.preview.quota.note':
    '保護対象の推論にのみ適用されます。課金、残高、GPU割り当てではありません。',
  'organizations.preview.quota.day': '日付（UTC）',
  'organizations.preview.quota.daily': '1日の上限（トークン）',
  'organizations.preview.quota.settled': '確定済みトークン',
  'organizations.preview.quota.hold': '未確定の予約トークン',
  'organizations.preview.quota.remaining': '新規リクエストに使用可能',
  'organizations.preview.quota.unavailableValue': '利用不可',
  'organizations.preview.quota.unmanaged':
    'この管理機能では上限が未設定です。無制限を意味しません。',
  'organizations.preview.quota.holdNote':
    '予約値は実行中または未確定のリクエスト用の最大量で、確定済み使用量ではありません。',
  'organizations.preview.quota.updated': '1日のトークン上限を更新しました',
  'organizations.preview.quota.error':
    '上限を正確に確認できませんでした。編集する前に再読み込みしてください。',
  'organizations.preview.quota.conflict':
    '上限が変更されたか、照合が必要です。再読み込みして現在の値を確認してください。',
  'organizations.preview.quota.uncertain':
    'サーバーで変更を確認できません。再読み込みして現在の上限を確認してください。',
  'organizations.preview.quota.apply': '上限を適用',
  'organizations.preview.quota.review': '変更内容を確認',
  'organizations.preview.quota.invalid':
    '0～9007199254740991の整数を入力してください。',
  'organizations.preview.quota.zero':
    '上限が0の場合、新規の保護対象リクエストを受け付けません。',
  'organizations.preview.quota.confirm': 'この組織の変更を確認',
  'organizations.preview.quota.old': '現在の1日の上限',
  'organizations.preview.quota.new': '新しい1日の上限',
  'organizations.preview.quota.lower':
    '上限を下げても、過去の使用量や未確定の予約は維持されます。新規リクエストが拒否されることがあります。',
  'organizations.preview.initialize.title': '組織を作成',
  'organizations.preview.initialize.note':
    '初代オーナーを選択してください。有効でパスワードですぐログインできるローカルアカウントが対象です。オーナーはログイン後に組織を切り替えられます。',
  'organizations.preview.initialize.name': '組織の識別子',
  'organizations.preview.initialize.slug':
    '小文字、数字、ハイフンを63文字まで使用できます。先頭は英字、末尾は英数字とし、予約名は使用できません。',
  'organizations.preview.initialize.displayName': '表示名',
  'organizations.preview.initialize.description': '説明',
  'organizations.preview.initialize.search': '対象のオーナーを検索',
  'organizations.preview.initialize.searchAction': '検索',
  'organizations.preview.initialize.more': '次の結果',
  'organizations.preview.initialize.owner': '初代オーナー',
  'organizations.preview.initialize.choose': '対象のオーナーを選択',
  'organizations.preview.initialize.none':
    '条件に一致するアカウントがありません。',
  'organizations.preview.initialize.success':
    '組織と初代オーナーを作成しました',
  'organizations.preview.initialize.conflict':
    '識別子が使われているか、アカウントが対象外になりました。識別子を確認し、初代オーナーを再検索してください。',
  'organizations.preview.initialize.invalid': '入力内容を確認してください。',
  'organizations.preview.initialize.uncertain':
    '作成結果を確認できませんでした。組織一覧を更新して確認し、この操作を再送信しないでください。',
  'organizations.preview.initialize.unavailable':
    '現在の画面では組織を作成できません。',
  'organizations.preview.initialize.lookupFailed':
    '対象のアカウントを確認できませんでした。再検索してください。',
  'organizations.upsell.title': '組織管理は GPUStack Enterprise の機能です',
  'organizations.upsell.subtitle':
    'マルチテナント機能により、チームごとにユーザー、リソース、クォータを分離できます。組織管理を利用するには GPUStack Enterprise にアップグレードしてください。',
  'organizations.upsell.featuresTitle': 'Enterprise で利用できる機能',
  'organizations.upsell.feature.orgs':
    '組織を作成してユーザーをグループ化し、ワークロードを分離',
  'organizations.upsell.feature.members': '組織ごとのメンバーとロールの管理',
  'organizations.upsell.feature.quotas':
    '組織ごとのリソースと Token のクォータ設定',
  'organizations.upsell.feature.isolation':
    'API キー、モデルのデプロイ、リソースを組織ごとに分離',
  'organizations.upsell.cta': 'Enterprise の詳細',
  'organizations.preview.loading': '組織を読み込み中…',
  'organizations.preview.pagination': '組織一覧のページ切り替え',
  'organizations.preview.title': '組織ワークベンチ',
  'organizations.preview.badge': '読み取り専用プレビュー',
  'organizations.preview.scope': '表示範囲',
  'organizations.preview.scopeNote':
    '組織に対応するページでは、選択したワークスペースによって対象の組織が決まります。',
  'organizations.preview.platform': 'プラットフォーム表示',
  'organizations.preview.myOrgs': '所属組織',
  'organizations.preview.personal': '個人',
  'organizations.preview.personalNote':
    '個人領域は組織ではなく、組織メンバーの一覧もありません。',
  'organizations.preview.overview': '概要',
  'organizations.preview.members': 'メンバー',
  'organizations.preview.sectionNavigation': '組織内のナビゲーション',
  'organizations.preview.refresh': '更新',
  'organizations.preview.retry': '再試行',
  'organizations.preview.back': '組織一覧に戻る',
  'organizations.preview.signIn': 'ログイン',
  'organizations.preview.signInRequired':
    'ワークベンチを表示するには再ログインしてください',
  'organizations.preview.noAccess': 'この組織にはアクセスできません',
  'organizations.preview.failed': '組織データを読み込めませんでした',
  'organizations.preview.role': 'ロール',
  'organizations.preview.owner': 'オーナー',
  'organizations.preview.member': 'メンバー',
  'organizations.preview.admin': 'プラットフォーム管理者',
  'organizations.preview.unassigned': 'ロール表示なし',
  'organizations.preview.user': 'ユーザー',
  'organizations.preview.group': 'ユーザーグループ',
  'organizations.preview.type': '種類',
  'organizations.preview.platformOrg': '組み込みのプラットフォーム組織',
  'organizations.preview.standardOrg': '組織',
  'organizations.preview.displayName': '名前',
  'organizations.preview.slug': '短縮名',
  'organizations.preview.description': '説明',
  'organizations.preview.noDescription': '説明なし',
  'organizations.preview.searchOrgs': '組織を検索',
  'organizations.preview.searchMembers': 'メンバーを検索',
  'organizations.preview.noOrgs': '表示できる組織はありません',
  'organizations.preview.noMembers': 'メンバーの登録はありません',
  'organizations.preview.noMatch': '該当する項目がありません',
  'organizations.preview.memberNote':
    'グループは所属関係として表示し、個別メンバーは展開しません。'
};
