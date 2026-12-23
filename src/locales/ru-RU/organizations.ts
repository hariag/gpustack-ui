export default {
  'organizations.preview.quota.title': 'Суточный лимит токенов',
  'organizations.preview.quota.refresh': 'Обновить лимит',
  'organizations.preview.quota.edit': 'Изменить суточный лимит токенов',
  'organizations.preview.quota.note':
    'Применяется только к защищённому инференсу. Это не оплата, баланс или квота GPU.',
  'organizations.preview.quota.day': 'Дата (UTC)',
  'organizations.preview.quota.daily': 'Суточный лимит (токены)',
  'organizations.preview.quota.settled': 'Учтённые токены',
  'organizations.preview.quota.hold': 'Не закрытые резервы токенов',
  'organizations.preview.quota.remaining': 'Остаток для новых запросов',
  'organizations.preview.quota.unavailableValue': 'Недоступно',
  'organizations.preview.quota.unmanaged':
    'Лимит здесь не задан. Это не означает неограниченное использование.',
  'organizations.preview.quota.holdNote':
    'Резервы выделяют максимум для активных или незавершённых запросов и не считаются учтённым расходом.',
  'organizations.preview.quota.updated': 'Суточный лимит обновлён',
  'organizations.preview.quota.error':
    'Не удалось точно проверить лимит. Обновите данные перед редактированием.',
  'organizations.preview.quota.conflict':
    'Лимит изменился или требует сверки. Обновите данные и проверьте текущие значения.',
  'organizations.preview.quota.uncertain':
    'Сервер не подтвердил изменение. Обновите данные и проверьте лимит перед новой попыткой.',
  'organizations.preview.quota.apply': 'Применить лимит',
  'organizations.preview.quota.review': 'Проверить изменение',
  'organizations.preview.quota.invalid':
    'Введите целое число от 0 до 9007199254740991.',
  'organizations.preview.quota.zero':
    'Нулевой лимит блокирует все новые защищённые запросы.',
  'organizations.preview.quota.confirm':
    'Подтвердите изменение для этой организации',
  'organizations.preview.quota.old': 'Текущий суточный лимит',
  'organizations.preview.quota.new': 'Новый суточный лимит',
  'organizations.preview.quota.lower':
    'Снижение лимита сохраняет прошлый расход и открытые резервы. Новые запросы могут отклоняться.',
  'organizations.preview.initialize.title': 'Создать организацию',
  'organizations.preview.initialize.note':
    'Выберите первого владельца. Доступны активные локальные аккаунты, готовые к входу по паролю. После входа владелец сможет выбрать новую организацию.',
  'organizations.preview.initialize.name': 'Идентификатор организации',
  'organizations.preview.initialize.slug':
    'Используйте до 63 строчных латинских букв, цифр или дефисов. Начните с буквы, завершите буквой или цифрой. Не используйте зарезервированные имена.',
  'organizations.preview.initialize.displayName': 'Отображаемое имя',
  'organizations.preview.initialize.description': 'Описание',
  'organizations.preview.initialize.search': 'Поиск доступных владельцев',
  'organizations.preview.initialize.searchAction': 'Поиск',
  'organizations.preview.initialize.more': 'Следующие результаты',
  'organizations.preview.initialize.owner': 'Первый владелец',
  'organizations.preview.initialize.choose': 'Выберите подходящего владельца',
  'organizations.preview.initialize.none': 'Подходящих аккаунтов нет.',
  'organizations.preview.initialize.success':
    'Организация и первый владелец созданы',
  'organizations.preview.initialize.conflict':
    'Идентификатор занят или аккаунт больше не подходит. Проверьте идентификатор и повторите поиск владельца.',
  'organizations.preview.initialize.invalid': 'Проверьте введённые данные.',
  'organizations.preview.initialize.uncertain':
    'Результат неизвестен. Обновите список организаций, проверьте наличие записи и не отправляйте этот запрос повторно.',
  'organizations.preview.initialize.unavailable':
    'Создание организаций недоступно в этом режиме.',
  'organizations.preview.initialize.lookupFailed':
    'Не удалось проверить доступные аккаунты. Повторите поиск.',
  'organizations.upsell.title':
    'Управление организациями доступно в GPUStack Enterprise',
  'organizations.upsell.subtitle':
    'Мультитенантность позволяет изолировать пользователей, ресурсы и квоты команд. Перейдите на GPUStack Enterprise, чтобы управлять организациями.',
  'organizations.upsell.featuresTitle': 'Возможности Enterprise',
  'organizations.upsell.feature.orgs':
    'Создание организаций для группировки пользователей и изоляции рабочих нагрузок',
  'organizations.upsell.feature.members':
    'Управление участниками и ролями в каждой организации',
  'organizations.upsell.feature.quotas':
    'Настройка квот ресурсов и Token для каждой организации',
  'organizations.upsell.feature.isolation':
    'Разграничение API-ключей, развёртываний моделей и ресурсов по организациям',
  'organizations.upsell.cta': 'Подробнее об Enterprise',
  'organizations.preview.loading': 'Загрузка организаций…',
  'organizations.preview.pagination': 'Страницы списка организаций',
  'organizations.preview.title': 'Рабочая область организаций',
  'organizations.preview.badge': 'Предпросмотр: только чтение',
  'organizations.preview.scope': 'Область просмотра',
  'organizations.preview.scopeNote':
    'На страницах с поддержкой организаций область данных задаётся выбранным рабочим пространством.',
  'organizations.preview.platform': 'Платформа',
  'organizations.preview.myOrgs': 'Мои организации',
  'organizations.preview.personal': 'Личное',
  'organizations.preview.personalNote':
    'Личная область не является организацией и не имеет списка её участников.',
  'organizations.preview.overview': 'Обзор',
  'organizations.preview.members': 'Участники',
  'organizations.preview.sectionNavigation': 'Разделы организации',
  'organizations.preview.refresh': 'Обновить',
  'organizations.preview.retry': 'Повторить',
  'organizations.preview.back': 'К списку организаций',
  'organizations.preview.signIn': 'Войти',
  'organizations.preview.signInRequired':
    'Войдите снова, чтобы открыть рабочую область',
  'organizations.preview.noAccess': 'Эта организация вам недоступна',
  'organizations.preview.failed': 'Не удалось загрузить данные организации',
  'organizations.preview.role': 'Роль',
  'organizations.preview.owner': 'Владелец',
  'organizations.preview.member': 'Участник',
  'organizations.preview.admin': 'Администратор платформы',
  'organizations.preview.unassigned': 'Роль не указана',
  'organizations.preview.user': 'Пользователь',
  'organizations.preview.group': 'Группа пользователей',
  'organizations.preview.type': 'Тип',
  'organizations.preview.platformOrg': 'Встроенная организация платформы',
  'organizations.preview.standardOrg': 'Организация',
  'organizations.preview.displayName': 'Имя',
  'organizations.preview.slug': 'Краткое имя',
  'organizations.preview.description': 'Описание',
  'organizations.preview.noDescription': 'Нет описания',
  'organizations.preview.searchOrgs': 'Поиск организаций',
  'organizations.preview.searchMembers': 'Поиск участников',
  'organizations.preview.noOrgs': 'Нет доступных организаций',
  'organizations.preview.noMembers': 'Нет записей об участниках',
  'organizations.preview.noMatch': 'Совпадений нет',
  'organizations.preview.memberNote':
    'Группы отображаются как записи о членстве. Состав групп здесь не раскрывается.'
};
