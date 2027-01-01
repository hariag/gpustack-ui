export default {
  'catalog.hub.hfMirror': 'Зеркало Hugging Face',
  'catalog.hub.hfMirrorHint':
    'Загружаются только открытые репозитории целиком. При развёртывании фиксируется коммит. Токены доступа не передаются зеркалу. GGUF и отдельные файлы не поддерживаются.',
  'catalog.hub.hfMirrorFiles': 'Недоступно на зеркале',
  'catalog.hub.hfMirrorFilesHint':
    'Через зеркало можно развернуть только репозиторий целиком. Для GGUF или другого отдельного файла отключите HF_ENDPOINT в каталоге моделей и заново выберите модель и файл.',
  'catalog.hub.hfMirrorRevisionError':
    'Не удалось зафиксировать версию репозитория',
  'catalog.hub.hfMirrorRevisionHint':
    'Зеркало не вернуло действительный коммит. Повторите попытку или отключите HF_ENDPOINT в каталоге моделей, чтобы использовать источник по умолчанию.',
  'catalog.hub.hfMirrorScope':
    'Только для вашей учётной записи и текущей организации в этом браузере. Отключите, чтобы использовать настройки платформы.',
  'catalog.hub.hfMirrorWriteError':
    'Не удалось сохранить настройки зеркала. Проверьте вход в систему и разрешения на хранение данных в браузере.',
  'catalog.hub.builtinSources': 'Настроить источники встроенных моделей',
  'catalog.hub.chooseVersion': 'Указать версию',
  'catalog.hub.notSupported': 'Не поддерживается',
  'catalog.hub.versionHint':
    'Нужна фиксированная версия. Укажите опубликованный тег или хеш SHA256. Тег latest не подходит.',
  'catalog.hub.versionInput': 'Тег образа или sha256:…',
  'catalog.hub.badVersion':
    'Укажите фиксированный тег или sha256: и 64 шестнадцатеричные цифры в нижнем регистре.',
  'catalog.hub.unsupportedFamily':
    'Поддерживаются только стандартные образы Model-Free NIM для vLLM и SGLang. Это семейство недоступно для развёртывания.',
  'catalog.hub.invalidReference':
    'Путь к репозиторию или формат версии не поддерживается. Проверьте исходный адрес.',
  'catalog.hub.domestic': 'Зеркало в Китае',
  'catalog.hub.unclassified': 'Без категории',
  'catalog.hub.lockRevision': 'Закрепить версию репозитория',
  'catalog.hub.lockImpact':
    'Репозиторий загружается целиком на указанном коммите. Каждая реплика работает на одном узле. Межузловой инференс отключается. Несколько ролей, разделение prefill и decode, LoRA и спекулятивное декодирование не поддерживаются.',
  'catalog.hub.lockConflict':
    'Выберите весь репозиторий и отключите несколько ролей, разделение prefill и decode, LoRA и спекулятивное декодирование или снимите закрепление версии.',
  'catalog.hub.reservedRevision':
    'Удалите TOKENFLASH_SOURCE_REVISION из переменных окружения. Для закрепления коммита используйте переключатель версии.',
  'catalog.hub.loaded': 'Загружено {count}',
  'catalog.hub.builtin': 'Встроенные',
  'catalog.hub.visit': 'Перейти в {name}',
  'catalog.hub.searchImage': 'Имя или адрес образа',
  'catalog.hub.searchRepo': 'Имя модели или ID репозитория',
  'catalog.hub.images': 'Образы NVIDIA NIM · nvcr.io',
  'catalog.hub.emptyImages':
    'В этом каталоге нет доступных образов NVIDIA NIM.',
  'catalog.hub.emptyRepo': 'В этом источнике нет доступных моделей.',
  'catalog.hub.copyImage': 'Скопировать адрес',
  'catalog.hub.copyRepo': 'Копировать ID',
  'catalog.hub.image': 'Образ среды',
  'catalog.hub.details': 'Сведения о модели',
  'catalog.hub.imageDetails': 'Сведения об образе',
  'catalog.hub.author': 'Издатель',
  'catalog.hub.tags': 'Теги',
  'catalog.hub.categories': 'Типы задач',
  'catalog.hub.license': 'Лицензия',
  'catalog.hub.updated': 'Обновлено',
  'catalog.hub.downloads': 'Загрузки',
  'catalog.hub.notes': 'Указания по развёртыванию',
  'catalog.hub.unavailable':
    'Нет ID репозитория или полного адреса образа. Обновите каталог.',
  'catalog.hub.mismatch':
    'Источник или файл изменился. Выберите его в каталоге повторно.',
  'catalog.hub.detailError':
    'Не удалось загрузить сведения. Повторите попытку или обновите каталог.',
  'catalog.hub.platformRecipes': 'Рецепты платформы',
  'catalog.hub.nimRecipes': 'Рецепты NIM'
};
