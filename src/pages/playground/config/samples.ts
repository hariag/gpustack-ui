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
  'ko-KR': [
    '모델이 실행 중에 GPU 메모리를 얼마나 사용하나요?',
    '추론 서비스의 GPU 메모리 사용량은 어디서 확인할 수 있나요?',
    '회의 녹음을 텍스트로 변환하려면 어떻게 해야 하나요?',
    '이 오디오에서 타임스탬프가 있는 전사문을 만들 수 있나요?',
    '콘솔의 색상 테마는 어떻게 바꾸나요?'
  ],
  'ja-JP': [
    '実行中のモデルは GPU メモリをどれくらい使用していますか？',
    '推論時の VRAM 使用量はどこで確認できますか？',
    '会議の録音を文字に起こす方法は？',
    'この音声からタイムスタンプ付きの書き起こしを作れますか？',
    'コンソールの配色はどう変更しますか？'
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
  'ko-KR': {
    query: '텍스트 인식 모델에 보낸 요청 기록만 보려면 어떻게 해야 하나요?',
    documents: [
      '모델 배포에서 모델 이름으로 검색해 실행 중인 복제본을 확인합니다.',
      '요청 감사에서 추론 요청 로그를 열고 모델 필터에서 텍스트 인식 모델을 선택합니다.',
      '모델 카탈로그에서 이름과 매개변수 수로 배포 구성을 필터링합니다.'
    ]
  },
  'ja-JP': {
    query: '文字認識モデルの呼び出し履歴だけを確認するには？',
    documents: [
      'モデルのデプロイ画面で名前を検索し、稼働中のレプリカを確認します。',
      'リクエスト監査で推論ログを開き、モデルの絞り込みで文字認識モデルを選びます。',
      'カタログをモデル名とパラメーター数で絞り込みます。'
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
  'ko-KR': {
    state: {
      messages: [
        {
          role: 'user',
          content:
            '고객이 올린 장비 점검표 사진에서 행과 열을 유지한 채 표를 추출해야 합니다.'
        }
      ]
    },
    instructions: '이 요청에 가장 적합한 서비스를 선택하세요.',
    criteria: [
      {
        name: 'document_ocr',
        description:
          '문서 이미지에서 레이아웃을 유지하면서 텍스트와 표를 추출합니다.'
      },
      {
        name: 'speech_asr',
        description: '회의 녹음을 타임스탬프가 있는 텍스트로 변환합니다.'
      },
      {
        name: 'text_chat',
        description: '텍스트 질문에 답하고 주어진 글을 요약합니다.'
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
  }
};
