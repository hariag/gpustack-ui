export default {
  'routes.title': 'ルート',
  'routes.button.add': 'ルートを追加',
  'routes.table.readyTargets': 'ルーティング先（準備完了 / 合計）',
  'routes.target.state.active': '有効',
  'routes.target.state.unavailable': '利用不可',
  'routes.table.routeTargets': 'ルーティング先',
  'routes.table.traffic': 'トラフィックの割合',
  'routes.table.setAsFallback': 'フォールバックに設定',
  'routes.form.target.categoryIncompatible':
    '意思決定サービスをルーティング先に指定できるのは Decision 専用ルートのみです。ルーティング先を変更するか削除してください。',
  'routes.form.target.providerUnavailable':
    '現在の一覧で選択したプロバイダーを確認できません。一覧を更新するか、ルーティング先を変更してください。',
  'routes.form.target.title': 'ルーティング先',
  'routes.form.target.add': 'ルーティング先を追加',
  'routes.form.target.fallback': 'フォールバック',
  'routes.form.target.weight': '重み',
  'routes.form.target.remove': '取り除く',
  'routes.form.target.model': 'モデル',
  'routes.form.metadata.title': 'メタデータ',
  'routes.form.metadata.add': 'メタデータを追加',
  'routes.table.label.fallback': 'フォールバック',
  'routes.form.metadata.size': 'パラメーター数',
  'routes.form.metadata.activeSize': 'アクティブパラメーター数',
  'routes.form.metadata.tags': 'タグ',
  'routes.form.metadata.maxTokens': '最大コンテキスト長',
  'routes.form.metadata.dimension': '次元数',
  'routes.form.metadata.license': 'ライセンス',
  'routes.form.metadata.releaseDate': 'リリース日',
  'routes.form.metadata.languages': '言語',
  'routes.form.metadata.icons': 'アイコン',
  'routes.form.metadata.uploadIcon': 'アイコンをアップロード',
  'routes.form.fallback.warning':
    'フォールバック先の変更は 1 分後に反映されます。',
  'routes.form.weight.tips':
    'ルーティング先に振り分けるトラフィックの重みです。',
  'routes.lb.routeBy': 'ルーティング方式',
  'routes.lb.enablePolicy': 'ポリシーを有効化',
  'routes.lb.enablePolicy.tips':
    'オフの場合は各ルーティング先の重みに応じてトラフィックを分配します。オンの場合は以下のポリシープラグインがルーティング先を選択します。有効なプラグインがなければラウンドロビン方式で分配します。',
  'routes.lb.showWeight': 'ポリシーの重みを表示',
  'routes.lb.showWeight.tips':
    'オンにすると各ポリシーカードに重みが表示されます。重みが大きいほど、ルーティング先の選択にそのポリシーが強く反映されます。未設定の場合はサーバーのデフォルト値を使用します。',
  'routes.lb.routeBy.weight': 'ルーティング先の重み',
  'routes.lb.routeBy.rr': 'ラウンドロビン',
  'routes.lb.routeBy.rr.tips':
    '有効なポリシーがないため、リクエストをラウンドロビン方式で分配します',
  'routes.table.lbMode': 'ルーティング方式',
  'routes.lb.mode.weighted': 'ルーティング先の重み',
  'routes.lb.mode.policy': 'ポリシーベースのルーティング',
  'routes.lb.form.mode.weighted': 'ルーティング先の重み',
  'routes.lb.form.mode.policy': 'ポリシー',
  'routes.lb.form.mode.weighted.tips':
    '重みに応じてトラフィックを分配します。すべてのルーティング先に 0 より大きい重みを指定してください。',
  'routes.lb.form.mode.policy.tips':
    '有効なポリシープラグインがルーティング先を選択します。有効なプラグインがなければラウンドロビン方式で分配します。',
  'routes.lb.mode.invalid': '無効',
  'routes.lb.mode.invalid.tooltip':
    '重みの設定が混在しているため、ゲートウェイはこのルートへのリクエストを拒否します。すべてのルーティング先の重みを 0 より大きくするか、すべて 0 にしてください。',
  'routes.lb.sessionAffinity': 'セッションアフィニティ',
  'routes.lb.sessionAffinity.tips':
    '同じセッションのリクエストを同じルーティング先に送ります。ヘッダーまたは本文のフィールドを指定した順に調べ、セッションを識別します。',
  'routes.lb.sessionKeys':
    'セッションキー（上から順に確認し、最初に一致したキーを使用）',
  'routes.lb.sessionKeys.source.header': 'ヘッダー',
  'routes.lb.sessionKeys.source.bodyKey': '本文のフィールド',
  'routes.lb.sessionKeys.keyPlaceholder': 'キー名（例：session-id）',
  'routes.lb.sessionKeys.add': 'セッションキーを追加',
  'routes.lb.sessionKeys.required':
    'セッションアフィニティを有効にする場合は少なくとも 1 つのセッションキーが必要です',
  'routes.lb.sessionKeys.keyRequired': 'キー名を入力してください',
  'routes.lb.leastLoad': '処理中のリクエスト数が最少の宛先を優先',
  'routes.lb.leastLoad.tips':
    '各ルーティング先で処理中のリクエスト数に基づいてスコアを算出し、最も少ない宛先を優先します。',
  'routes.lb.influence': '重み',
  'routes.lb.weight.mixed':
    '重み付き分配では、すべてのルーティング先に 0 より大きい重みが必要です。ポリシーベースのルーティングを使用するには、負荷分散モードを切り替えてください。',
  'routes.form.target.maxRunningRequests': '最大同時リクエスト数',
  'routes.form.target.maxRunningRequests.tips':
    'このルーティング先のインスタンス 1 つが同時に処理できるリクエスト数の上限です。空欄の場合は無制限です。',
  'routes.form.target.setFallback': '設定',
  'routes.form.target.setFallback.tips':
    'このルーティング先をフォールバック先に設定します。他の宛先が失敗した場合にのみ試行し、一覧での位置は変わりません。',
  'routes.form.target.advanced': '詳細設定',
  'routes.form.target.setFallback.pending':
    '先にこのルーティング先のモデルまたはプロバイダーを選択してください',
  'routes.lb.systemone': '意思決定サービスによるルーティング',
  'routes.lb.systemone.tips':
    'タスクの難易度に応じてモデルを選択します。長さを制限した各リクエストをモデル選択の質問とともに Jev 互換の意思決定サービスに送り、結果を重み付き投票に反映します。判定に失敗した場合、タイムアウトした場合、または 2xx 以外の応答を受けた場合は、自動的に残りのプラグインに切り替えます。',
  'routes.lb.systemone.provider': '意思決定サービス',
  'routes.lb.systemone.provider.tips':
    '外部の TypeSafe プロバイダー、またはローカルにデプロイした意思決定モデル（decision カテゴリで稼働中のデプロイ）を選択します。',
  'routes.lb.systemone.provider.group.local': 'ローカルデプロイ',
  'routes.lb.systemone.provider.required': '意思決定サービスを選択してください',
  'routes.lb.systemone.provider.unset': '未設定',
  'routes.lb.systemone.instructions': '判定の指示',
  'routes.lb.systemone.instructions.tips':
    '意思決定サービスに送るモデル選択の質問に追加する指示です。',
  'routes.lb.systemone.instructions.required': '判定の指示を入力してください',
  'routes.lb.systemone.criteria': 'モデル評価基準',
  'routes.lb.systemone.criteria.add': '評価基準を追加',
  'routes.lb.systemone.criteria.tips':
    'モデル名 → 能力の説明。意思決定サービスはこの情報を基に、リクエストごとに適切なモデルを選択します。',
  'routes.lb.systemone.criteria.generate': 'ルーティング先から生成',
  'routes.lb.systemone.criteria.modelPlaceholder': 'モデル名',
  'routes.lb.systemone.criteria.descPlaceholder':
    '能力の説明（例：推論性能が最も高い / 低コストで高速）',
  'routes.lb.systemone.criteria.required':
    'スマートルーティングを有効にする場合は評価基準を少なくとも 1 つ設定してください',
  'routes.lb.systemone.criteria.empty': '評価基準はまだありません',
  'routes.lb.systemone.criteria.nameRequired':
    'すべての評価基準にモデル名を入力してください',
  'routes.lb.systemone.criteria.valueRequired':
    '各評価基準にモデルの能力の説明を入力してください',
  'routes.lb.systemone.criteria.duplicate':
    '評価基準のモデル名は重複できません',
  'routes.lb.groups.title': 'ルーティング先のグループ',
  'routes.lb.groups.tips':
    'ポリシープラグインの適用前に、リクエストごとに候補を絞り込みます。すべての条件を満たす最初のグループを選び、そのグループに属する宛先だけを残します。新しいルートには default グループが自動で作成されます。このグループは常に末尾にあり、他のグループに一致しないリクエストを受け付けます。',
  'routes.lb.groups.add': 'グループを追加',
  'routes.lb.groups.remove': 'グループを削除',
  'routes.lb.groups.moveToEnd': '最後に移動',
  'routes.lb.groups.unnamed': '（名前未設定）',
  'routes.lb.groups.default.tips':
    'default グループには条件がなく、他のグループに一致しないすべてのリクエストを受け付けます。編集はできず、削除のみ可能です。各ルーティング先の「グループ」列で、このグループに含める宛先を選択してください。',
  'routes.lb.groups.default.reserved':
    '「default」は自動で作成される既定のグループ用に予約されています。別の名前を指定してください。',
  'routes.lb.groups.catchAllNotLast':
    '条件のないグループはすべてのリクエストに一致するため、後続のグループは使用されません。条件を省略できるのは末尾のグループのみです。このグループに条件を追加するか、末尾に移動してください。',
  'routes.lb.groups.noMembersRequired':
    'グループ「{name}」にルーティング先がありません。各宛先の「グループ」列で、このグループに含める宛先を選択するか、グループを削除してください。宛先のないグループは保存されません。',
  'routes.lb.groups.byModel': 'モデル名でグループ化',
  'routes.lb.groups.length': '長さ',
  'routes.lb.groups.context': 'コンテキスト長',
  'routes.lb.groups.context.tips':
    'リクエストのサイズがこの範囲内にあることが条件です。本文のバイト数か、推定プロンプトトークン数を指定できます。トークン数には、ゲートウェイがトークナイザーで直接計測した値を使います。バイト数からの換算は行いません。未計測のリクエストは一致しません。空欄にした側には制限を設けません。',
  'routes.lb.groups.context.add': 'コンテキスト条件を追加',
  'routes.lb.groups.context.remove': 'コンテキスト条件を削除',
  'routes.lb.groups.context.required':
    'コンテキスト条件の最小値または最大値の少なくとも一方を入力するか、条件を削除してください',
  'routes.lb.groups.context.type.bytes': 'バイト',
  'routes.lb.groups.context.type.tokens': 'トークン（推定）',
  'routes.lb.groups.nameRequired': '各グループの名前を入力してください',
  'routes.lb.groups.nameInvalid':
    'グループ名は英小文字で始め、英小文字、数字、ハイフンのみを使用してください（最大 63 文字）',
  'routes.lb.groups.duplicate': 'グループ名は重複できません',
  'routes.lb.groups.header': 'リクエストヘッダー',
  'routes.lb.groups.header.tips':
    'リクエストヘッダーの条件です。すべて満たす必要があります。条件のないグループはすべてのリクエストに一致します。',
  'routes.lb.groups.header.add': 'ヘッダー条件を追加',
  'routes.lb.groups.header.remove': 'ヘッダー条件を削除',
  'routes.lb.groups.header.namePlaceholder':
    'リクエストヘッダー名（例：x-tenant）',
  'routes.lb.groups.header.valuePlaceholder': '値',
  'routes.lb.groups.header.nameRequired':
    '各条件のヘッダー名を入力してください',
  'routes.lb.groups.header.valueRequired':
    '各ヘッダー条件の値を入力してください',
  'routes.lb.groups.match.exact': '完全一致',
  'routes.lb.groups.match.prefix': '前方一致',
  'routes.lb.groups.contextMin': '最小値',
  'routes.lb.groups.contextMax': '最大値',
  'routes.lb.groups.context.range':
    '最小コンテキスト長は最大コンテキスト長以下にしてください',
  'routes.lb.groups.tokens.range':
    '最小トークン数は最大トークン数以下にしてください',
  'routes.lb.groups.image': '画像コンテンツ',
  'routes.lb.groups.image.tips':
    'リクエストに画像が含まれるかどうかを確認します。「画像なし」も条件の 1 つです（テキスト専用プール）。確認しない場合は条件を削除してください。',
  'routes.lb.groups.image.add': '画像条件を追加',
  'routes.lb.groups.image.remove': '画像条件を削除',
  'routes.lb.groups.image.yes': '画像を含む',
  'routes.lb.groups.image.no': '画像なし',
  'routes.lb.groups.imageShort': '画像あり',
  // 一覧のステータスピル：短い あり / なし。エディタのセレクトが示す上の条件ラベルとは別。
  'routes.lb.groups.image.statusYes': 'あり',
  'routes.lb.groups.image.statusNo': 'なし',
  'routes.lb.groups.lengthUnit.tokens': 'トークン',
  'routes.lb.groups.lengthUnit.bytes': 'バイト',
  'routes.lb.groups.members': 'ターゲット',
  'routes.lb.groups.none': 'グループなし',
  'routes.lb.groups.noMembers': 'ルーティング先なし',
  'routes.lb.groups.name': '名前',
  'routes.lb.groups.namePlaceholder': '英小文字、数字、ハイフン（例：premium）',
  'routes.lb.groups.editTitle': 'グループを編集',
  'routes.lb.groups.addTitle': 'グループを追加',
  'routes.lb.failoverRetries':
    'グループ内でのフェイルオーバー時の宛先再選択回数',
  'routes.lb.failoverRetries.tips':
    'リクエストが失敗したときに、同じグループ内の別の宛先に切り替えられる回数です。デフォルトの 0 では、最初の試行が失敗すると直ちにフォールバック先に切り替わります。同じ宛先を 2 回試行しないため、上限はグループ内の宛先数にも制約されます。',
  'routes.lb.fallbackFailoverRetries':
    'フェイルオーバー時のフォールバック先再選択回数',
  'routes.lb.fallbackFailoverRetries.tips':
    'フォールバック先に適用する再選択回数の上限です。グループ内での再選択回数とは別に、フォールバック開始時から数えます。デフォルトの 0 では、フォールバック先を 1 回だけ試行します。',
  'routes.form.target.inGroups': 'グループ',
  'routes.form.target.inGroups.add': 'グループに追加',
  'routes.form.target.inGroups.allJoined': 'すべてのグループに追加済み',
  'routes.form.target.inGroups.fallback':
    'フォールバック先はグループ別ルーティングの対象外です。他の宛先が失敗した場合にのみ試行します。',
  'routes.form.target.fallbackShort': 'フォールバック'
};
