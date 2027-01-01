/** TokenFlash demonstration inputs use fictitious tasks, never live tenant data. */
export const embeddingSamples: Record<string, string[]> = {
  'zh-CN': [
    '模型运行时占用了多少显存？',
    '在哪里看推理服务的显存用量？',
    '怎样把会议录音整理成文字？',
    '能给这段音频生成带时间戳的转写稿吗？',
    '如何更换控制台的主题颜色？'
  ],
  'en-US': [
    'How much GPU memory does this model use?',
    'Where can I check inference VRAM usage?',
    'How do I transcribe a meeting recording?',
    'Can I get a timestamped transcript of this audio?',
    'How can I change the color theme of the console?'
  ],
  'ja-JP': [
    'モデルの実行に必要な GPU メモリはどれくらいですか？',
    '推論時の VRAM 使用量はどこで確認できますか？',
    '会議の録音を文字に起こす方法は？',
    'この音声からタイムスタンプ付きの書き起こしを作れますか？',
    'コンソールの配色はどう変更しますか？'
  ],
  'ru-RU': [
    'Сколько памяти видеокарты занимает модель?',
    'Где проверить расход видеопамяти при инференсе?',
    'Как расшифровать запись собрания?',
    'Можно ли получить текст этой аудиозаписи с отметками времени?',
    'Как изменить цветовую тему консоли?'
  ],
  'tr-TR': [
    'Çalışan model ne kadar GPU belleği kullanıyor?',
    'Çıkarım sırasında VRAM kullanımını nereden görebilirim?',
    'Toplantı kaydını nasıl yazıya dökerim?',
    'Bu ses dosyasını zaman damgalı metne dönüştürebilir misin?',
    'Konsolun renk temasını nasıl değiştiririm?'
  ]
};

export const rerankerSamples: Record<
  string,
  { query: string; documents: string[] }
> = {
  'zh-CN': {
    query: '怎样只查看文本识别模型的调用记录？',
    documents: [
      '在模型部署中，按名称查找模型并查看运行副本。',
      '打开请求审计，在推理请求日志中按模型筛选，选择用于文本识别的模型。',
      '在模型目录中，用模型名称和参数规模筛选部署方案。'
    ]
  },
  'en-US': {
    query: 'How can I see only the requests sent to the OCR model?',
    documents: [
      'Look up the deployment by name to see its running replicas.',
      'In the request audit, filter the inference logs by model and select the OCR model.',
      'Filter the catalog by name and parameter count to find deployment options.'
    ]
  },
  'ja-JP': {
    query: '文字認識モデルの呼び出し履歴だけを確認するには？',
    documents: [
      'モデルのデプロイ画面で名前を検索し、稼働中のレプリカを確認します。',
      'リクエスト監査で推論ログを開き、モデルの絞り込みで文字認識モデルを選びます。',
      'カタログをモデル名とパラメーター数で絞り込みます。'
    ]
  },
  'ru-RU': {
    query: 'Как посмотреть только обращения к модели распознавания текста?',
    documents: [
      'Найдите развёртывание по имени и проверьте активные реплики.',
      'В разделе аудита откройте журнал запросов на инференс и выберите модель распознавания текста в фильтре по модели.',
      'В каталоге отфильтруйте варианты по названию и числу параметров.'
    ]
  },
  'tr-TR': {
    query:
      'Yalnızca metin tanıma modeline gönderilen istekleri nasıl görebilirim?',
    documents: [
      'Dağıtım sayfasında modeli adına göre arayıp çalışan replikaları kontrol edin.',
      'İstek denetiminde çıkarım kayıtlarını açın ve model filtresinden metin tanıma modelini seçin.',
      'Katalogda modelleri isme ve parametre sayısına göre filtreleyin.'
    ]
  }
};

export const decisionSamples: Record<
  string,
  {
    state: { messages: { role: string; content: string }[] };
    instructions: string;
    criteria: { name: string; description: string }[];
  }
> = {
  'zh-CN': {
    state: {
      messages: [
        {
          role: 'user',
          content: '客户上传了一张设备巡检单照片，要提取里面的表格并保留行列。'
        }
      ]
    },
    instructions: '选择最适合处理这项请求的服务。',
    criteria: [
      {
        name: 'document_ocr',
        description: '从文档图片中提取文字与表格，保留版面结构。'
      },
      {
        name: 'speech_asr',
        description: '将会议录音转成带时间戳的文字。'
      },
      {
        name: 'text_chat',
        description: '回答纯文本问题，归纳已提供的文字。'
      }
    ]
  },
  'en-US': {
    state: {
      messages: [
        {
          role: 'user',
          content:
            'Extract a table from a photo of an equipment inspection sheet. Keep the rows and columns.'
        }
      ]
    },
    instructions: 'Choose the best service for this request.',
    criteria: [
      {
        name: 'document_ocr',
        description:
          'Read text and tables from document images while retaining the layout.'
      },
      {
        name: 'speech_asr',
        description: 'Transcribe meeting audio with timestamps.'
      },
      {
        name: 'text_chat',
        description: 'Answer text questions and summarize supplied text.'
      }
    ]
  },
  'ja-JP': {
    state: {
      messages: [
        {
          role: 'user',
          content:
            '設備点検票の写真から、行と列を保ったまま表を取り出したいです。'
        }
      ]
    },
    instructions: '依頼に最も適したサービスを選んでください。',
    criteria: [
      {
        name: 'document_ocr',
        description: '文書画像から文字と表を読み取り、レイアウトを保持します。'
      },
      {
        name: 'speech_asr',
        description: '録音をタイムスタンプ付きで文字に起こします。'
      },
      {
        name: 'text_chat',
        description: '文章の要約や質問への回答を作成します。'
      }
    ]
  },
  'ru-RU': {
    state: {
      messages: [
        {
          role: 'user',
          content:
            'Извлеките таблицу с фотографии акта осмотра оборудования. Сохраните строки и столбцы.'
        }
      ]
    },
    instructions: 'Выберите подходящий сервис для этого запроса.',
    criteria: [
      {
        name: 'document_ocr',
        description:
          'Распознаёт текст и таблицы на изображении с сохранением структуры.'
      },
      {
        name: 'speech_asr',
        description: 'Расшифровывает запись совещания с временными метками.'
      },
      {
        name: 'text_chat',
        description:
          'Отвечает на вопросы и составляет краткое содержание текста.'
      }
    ]
  },
  'tr-TR': {
    state: {
      messages: [
        {
          role: 'user',
          content:
            'Ekipman denetim formunun fotoğrafındaki tabloyu satır ve sütunları koruyarak çıkar.'
        }
      ]
    },
    instructions: 'Bu istek için en uygun hizmeti seçin.',
    criteria: [
      {
        name: 'document_ocr',
        description:
          'Belge görüntülerinden metin ve tabloları düzeni koruyarak çıkarır.'
      },
      {
        name: 'speech_asr',
        description: 'Toplantı sesini zaman damgalı metne dönüştürür.'
      },
      {
        name: 'text_chat',
        description: 'Metin sorularını yanıtlar ve belgeleri özetler.'
      }
    ]
  }
};
