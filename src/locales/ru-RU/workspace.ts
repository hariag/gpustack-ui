export default {
  'workspace.protectedPlayground.title': 'Защищённая CPU-песочница',
  'workspace.protectedPlayground.boundary':
    'Только для закрытой проверки. Один текстовый запрос за раз; без потоковой передачи, GPU и промышленной маршрутизации.',
  'workspace.protectedPlayground.model': 'Допущенная модель',
  'workspace.protectedPlayground.prompt': 'Сообщение',
  'workspace.protectedPlayground.send': 'Выполнить один раз',
  'workspace.protectedPlayground.stopWaiting': 'Прекратить ожидание',
  'workspace.protectedPlayground.reply': 'Ответ модели',
  'workspace.protectedPlayground.emptyReply': 'Модель не вернула текст.',
  'workspace.protectedPlayground.limited':
    'Достигнута суточная квота токенов организации.',
  'workspace.protectedPlayground.unconfirmed':
    'Выполнение не подтверждено. Запрос мог быть выполнен; повтора не будет.',
  'workspace.protectedPlayground.loading': 'Проверка защищённого каталога…',
  'workspace.protectedPlayground.unavailable':
    'Проверка недоступна или права изменились.',
  'workspace.protectedPlayground.noModel':
    'У организации нет допущенной и подключённой модели.',
  'workspace.modelConfigReview.scope':
    'В этом режиме сохраняется только конфигурация модели текущей организации.',
  'workspace.modelConfigReview.create': 'Новая конфигурация модели',
  'workspace.modelConfigReview.refresh': 'Обновить список развёртываний',
  'workspace.modelConfigReview.uncertain':
    'Сервер не подтвердил результат. Обновите список и проверьте, была ли сохранена конфигурация.',
  'workspace.modelConfigReview.saved': 'Конфигурация сохранена с нулём реплик',
  'workspace.modelConfigReview.save': 'Сохранить конфигурацию',
  'workspace.modelConfigReview.review': 'Проверка конфигурации с нулём реплик',
  'workspace.modelConfigReview.noStart':
    'Сохранение не запускает модель, не резервирует GPU и не создаёт маршрут модели.',
  'workspace.modelConfigReview.nameRule':
    'Введите допустимое имя модели (не более 63 символов).',
  'workspace.modelConfigReview.cluster':
    'Кластер, принадлежащий этой организации',
  'workspace.modelConfigReview.reloadClusters':
    'Обновить список собственных кластеров',
  'workspace.modelConfigReview.noEngine':
    'Для этого кластера нет поддерживаемых настроенных механизмов инференса.',
  'workspace.modelConfigReview.version': 'Версия механизма',
  'workspace.modelConfigReview.defaultVersion': 'Версия по умолчанию',
  'workspace.modelConfigReview.conflict':
    'Имя, кластер, механизм или права изменились. Проверьте выбор перед повторной отправкой.',
  'workspace.modelConfigReview.error':
    'Не удалось проверить текущую область или каталог механизмов.',
  'workspace.modelConfigReview.invalid':
    'Проверьте имя модели, репозиторий, кластер и механизм.',
  'workspace.resources.clusters': 'Доступные кластеры',
  'workspace.resources.manageableClusters': 'Управляемые кластеры',
  'workspace.resources.models': 'Модели',
  'workspace.resources.callableModels': 'Модели для вызова',
  'workspace.resources.deployments': 'Развёртывания рабочей области',
  'workspace.resources.clustersNote':
    'Видимость включает свои и общие кластеры и не даёт права управления.',
  'workspace.resources.manageableClustersNote':
    'Сервер подтвердил доступ к управлению этими кластерами. Таблица не меняет ресурсы.',
  'workspace.resources.callableModelsNote':
    'Право вызывать модель не даёт права управлять развёртыванием.',
  'workspace.resources.deploymentsNote':
    'Здесь только развёртывания выбранной области. Принадлежность не подтверждает право изменения.',
  'workspace.resources.name': 'Имя',
  'workspace.resources.relation': 'Отношение',
  'workspace.resources.owned': 'Принадлежит рабочей области',
  'workspace.resources.accessOnly': 'Только общий доступ',
  'workspace.resources.visible': 'Виден, владелец не указан',
  'workspace.resources.managementScope': 'Область управления подтверждена',
  'workspace.resources.callable': 'Доступна для вызова',
  'workspace.resources.refresh': 'Обновить',
  'workspace.resources.unavailable': 'Не удалось проверить список ресурсов.',
  'workspace.resources.retry': 'Повторить',
  'workspace.resources.empty': 'Нет ресурсов для отображения.',
  'workspace.ledger.usage': 'Использование рабочей области',
  'workspace.ledger.overview': 'Обзор',
  'workspace.ledger.mine': 'Мои запросы',
  'workspace.ledger.organization': 'Использование организации',
  'workspace.ledger.mineNote':
    'Ваши запросы в выбранной рабочей области, без запросов других участников.',
  'workspace.ledger.orgNote':
    'Запросы участников, отнесённые к этой организации. Это не счёт и не квоты.',
  'workspace.ledger.time': 'Время',
  'workspace.ledger.model': 'Модель',
  'workspace.ledger.status': 'Статус HTTP',
  'workspace.ledger.tokens': 'Токены',
  'workspace.ledger.images': 'Изображения',
  'workspace.ledger.requests': 'Запросы',
  'workspace.ledger.refresh': 'Обновить',
  'workspace.ledger.unavailable': 'Не удалось проверить данные использования.',
  'workspace.ledger.retry': 'Повторить',
  'workspace.ledger.empty': 'За выбранный период запросов нет.',
  'workspace.ownerWrite.editDescription': 'Изменить описание',
  'workspace.ownerWrite.descriptionOnly':
    'Меняется только описание. Права, срок действия и значение ключа не меняются.',
  'workspace.ownerWrite.descriptionField': 'Описание',
  'workspace.ownerWrite.descriptionLimit': 'Введите не более 512 символов.',
  'workspace.ownerWrite.descriptionChanged':
    'Ключ изменился или переместился. Обновите список перед редактированием.',
  'workspace.ownerWrite.actions': 'Действия',
  'workspace.ownerWrite.promote': 'Назначить владельцем',
  'workspace.ownerWrite.remove': 'Удалить участника',
  'workspace.ownerWrite.revoke': 'Отозвать ключ',
  'workspace.ownerWrite.confirmPromotion':
    'Участник получит права управления организацией. Продолжить?',
  'workspace.ownerWrite.conflict':
    'Действие конфликтует с текущим состоянием. Перед удалением участника проверьте его ключи организации или обновите список и повторите попытку.',
  'workspace.ownerWrite.denied':
    'Не удалось проверить организацию, объект или ваши права. Обновите страницу и повторите попытку.',
  'workspace.ownerWrite.failed':
    'Результат не подтверждён. Обновите страницу, прежде чем повторить попытку.',
  'workspace.ownerWrite.reviewKeys': 'Проверить ключи API организации',
  'workspace.switch': 'Рабочее пространство',
  'workspace.choose': 'Выберите рабочее пространство',
  'workspace.personal': 'Личное',
  'workspace.platform': 'Платформа (все организации)',
  'workspace.keys': 'Ключи API',
  'workspace.keysScope':
    'Сведения о ключах выбранного рабочего пространства. Секретные значения не отображаются.',
  'workspace.unavailable': 'Не удалось проверить данные рабочего пространства.',
  'workspace.retry': 'Повторить',
  'workspace.emptyKeys': 'В этом рабочем пространстве нет ключей API.',
  'workspace.removed':
    'Сохранённое пространство недоступно. Выберите доступное пространство.',
  'workspace.unsupported':
    'Страница не поддерживает выбранное рабочее пространство.',
  'workspace.noFallback': 'Данные из других пространств не загружались.',
  'workspace.workbench': 'Обзор организаций',
  'workspace.logout': 'Выйти',
  'workspace.myModels': 'Мои модели',
  'workspace.myModelsNote':
    'Только чтение: первые 50 доступных моделей, включая общие модели.',
  'workspace.loadingModels': 'Загружаются модели рабочего пространства…',
  'workspace.emptyModels': 'В этом рабочем пространстве нет доступных моделей.',
  'workspace.visibleClusters': 'Доступные кластеры',
  'workspace.visibleClustersNote':
    'Только чтение: первые 50 доступных кластеров. Доступ не означает право управления.',
  'workspace.loadingClusters': 'Загружаются кластеры рабочего пространства…',
  'workspace.emptyClusters':
    'В этом рабочем пространстве нет доступных кластеров.',
  'workspace.clusterOwned': 'Принадлежит этому пространству',
  'workspace.clusterShared': 'Только доступ',
  'workspace.clusterVisibleOnly': 'Доступен, владелец не указан',
  'workspace.usageNav': 'Использование токенов',
  'workspace.selfUsage': 'Мои токены',
  'workspace.selfUsageNote':
    'Только чтение: токены вашей учётной записи в этом пространстве. Это не счёт или квота.',
  'workspace.selfUsageDates':
    'Даты: {start} – {end}. Учитывается часовой пояс отчётности сервера.',
  'workspace.loadingUsage': 'Загружается ваше использование токенов…',
  'workspace.emptyUsage':
    'За эти даты использование токенов не зарегистрировано.',
  'workspace.usageToken_input': 'Входные токены',
  'workspace.usageToken_output': 'Выходные токены',
  'workspace.usageToken_total': 'Всего токенов',
  'workspace.refreshWorkspaces': 'Обновить рабочие пространства',
  'workspace.qualifying': 'Проверяются рабочие пространства…',
  'workspace.sessionChanged':
    'В этой вкладке не удалось проверить вход. Перезагрузите вкладку.',
  'workspace.deploymentsNav': 'Развёртывания',
  'workspace.deploymentSummary': 'Обзор развёртываний',
  'workspace.deploymentSummaryNote':
    'Только чтение: первые 50 развёртываний этой организации. Число реплик не отражает работоспособность.',
  'workspace.deploymentLoading': 'Загружаются развёртывания организации…',
  'workspace.deploymentEmpty': 'У этой организации нет развёртываний.',
  'workspace.deploymentNotReported': 'Не указано',
  'workspace.deploymentBackend': 'Бэкенд: {value}',
  'workspace.deploymentDesired': 'Желаемые реплики: {value}',
  'workspace.deploymentReady': 'Готовые реплики: {value}',
  'workspace.playgroundLabNav': 'Тестирование в организации',
  'workspace.playgroundLabTitle':
    'Тестирование в организации (изолированное превью)',
  'workspace.playgroundLabAbout':
    'Используются только модели, разрешённые для этой организации. Записи о начислениях не создаются.',
  'workspace.playgroundLabModels': 'Загрузить разрешённые модели',
  'workspace.playgroundLabCancel': 'Отменить ожидание',
  'workspace.playgroundLabDenied':
    'Сеанс или доступ к организации больше не действуют. Обновите список пространств и повторите попытку.',
  'workspace.playgroundLabUnavailable':
    'Сервис превью недоступен. Другая организация или точка подключения не использовалась.',
  'workspace.playgroundLabEmpty':
    'У этой организации нет моделей, разрешённых для превью.',
  'workspace.playgroundLabModel': 'Модель',
  'workspace.playgroundLabModelRequired': 'Выберите модель.',
  'workspace.playgroundLabPrompt': 'Промпт',
  'workspace.playgroundLabPromptRequired': 'Введите промпт.',
  'workspace.playgroundLabSend': 'Отправить',
  'workspace.playgroundLabAnswer': 'Ответ',
  'workspace.playgroundLabUsage':
    'Входные токены: {input}. Выходные токены: {output}.',
  'workspace.playgroundLabSending': 'Ожидание полного ответа.',
  'workspace.playgroundLabCheckSubmission': 'Проверить последний запрос',
  'workspace.playgroundLabRecoveryAbout':
    'Проверка только запрашивает статус и не отправляет запрос повторно. Отправка запускает новый запрос. Прекращение ожидания не отменяет выполнение.',
  'workspace.playgroundLabCheckingSubmission': 'Проверяем последний запрос…',
  'workspace.playgroundLabEngineConfirmed':
    'Модель завершила обработку. Предыдущий ответ восстановить нельзя.',
  'workspace.playgroundLabUnconfirmed':
    'Выполнение не подтверждено. Запрос не был отправлен повторно.',
  'workspace.playgroundLabNoSubmission':
    'В этой вкладке нет недавнего запроса для текущего рабочего пространства.',
  'workspace.playgroundLabStatusUnavailable':
    'Статус недоступен. Срок действия запроса мог истечь; запрос не отправлялся повторно.',
  'workspace.playgroundLabStorageUnavailable':
    'Браузер не смог сохранить идентификатор для восстановления. Запрос не отправлен модели.',
  'workspace.playgroundLabNewSubmission': 'Отправить новый запрос',
  'workspace.playgroundLabStopWaiting': 'Прекратить ожидание'
};
