import {
  CodeOutlined,
  FileTextOutlined,
  MessageOutlined,
  TranslationOutlined
} from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, Flex, Typography } from 'antd';
import ModelMark from '../../llmodels/components/model-mark';

type StarterCopy = {
  title: string;
  description: string;
  prompts: [string, string, string];
};

const copy: Record<string, StarterCopy> = {
  'zh-CN': {
    title: '开始一段对话',
    description: '选择一个示例，编辑后发送，或直接输入你的问题。',
    prompts: [
      '用快递分拣打个比方，解释推理服务为什么要批处理。',
      '用 Python 算出 120、95、145 毫秒这三次请求的平均耗时。',
      '把这条运维通知译成英文：新副本已就绪，流量正在逐步切换。'
    ]
  },
  'en-US': {
    title: 'Start a conversation',
    description: 'Type a message or choose a prompt to edit.',
    prompts: [
      'Explain inference batching using a parcel sorting center as an analogy.',
      'Use Python to average three request times of 120, 95 and 145 milliseconds.',
      'Translate into French: The new replica is ready. We are shifting traffic gradually.'
    ]
  },
  'ja-JP': {
    title: '会話を始める',
    description: 'メッセージを入力するか、例を選んで編集してください。',
    prompts: [
      '宅配便の仕分けを例に、推論のバッチ処理を説明してください。',
      '120、95、145 ミリ秒の平均応答時間を Python で求めてください。',
      '次の運用通知を英訳してください。新しいレプリカの準備が整い、段階的にトラフィックを切り替えています。'
    ]
  },
  'ru-RU': {
    title: 'Начните диалог',
    description: 'Введите сообщение или выберите пример для редактирования.',
    prompts: [
      'Объясни пакетную обработку запросов на примере сортировки посылок.',
      'На Python вычисли среднюю задержку для запросов длительностью 120, 95 и 145 мс.',
      'Переведи на английский сообщение о том, что новая реплика готова и трафик переключается поэтапно.'
    ]
  },
  'tr-TR': {
    title: 'Sohbet başlatın',
    description: 'Bir mesaj yazın veya düzenlemek için bir örnek seçin.',
    prompts: [
      'Kargo ayrıştırma örneğiyle çıkarım isteklerinin neden toplu işlendiğini açıkla.',
      '120, 95 ve 145 ms süren üç isteğin ortalama süresini Python ile hesapla.',
      'Yeni replikanın hazır olduğunu ve trafiğin kademeli olarak aktarıldığını İngilizce duyur.'
    ]
  }
};

const icons = [FileTextOutlined, CodeOutlined, TranslationOutlined];

export default function QuickPrompts({
  model,
  modelLabel,
  hasModels,
  onChoose
}: {
  model?: string;
  modelLabel?: string;
  hasModels: boolean;
  onChoose: (text: string) => void;
}) {
  const intl = useIntl();
  const { title, description, prompts } = copy[intl.locale] || copy['en-US'];
  return (
    <Flex
      vertical
      align="center"
      justify="center"
      gap={12}
      className="playground-starters"
    >
      {model && hasModels ? (
        <ModelMark name={model} size={66} categories={['llm']} />
      ) : (
        <MessageOutlined aria-hidden className="starter-icon" />
      )}
      <h2 title={hasModels && modelLabel !== model ? model : undefined}>
        {(hasModels && (modelLabel || model)) || title}
      </h2>
      <Typography.Text type="secondary">
        {hasModels
          ? description
          : intl.formatMessage({ id: 'playground.model.noavailable' })}
      </Typography.Text>
      {hasModels && (
        <Flex justify="center" wrap gap={12} className="starter-options">
          {prompts.map((prompt, index) => {
            const Icon = icons[index];
            return (
              <Button
                key={prompt}
                size="middle"
                className="starter-option"
                onClick={() => onChoose(prompt)}
              >
                <Flex vertical align="start" gap={8}>
                  <Flex align="center" gap={8} className="starter-label">
                    <Icon />
                    {intl.formatMessage({
                      id: [
                        'playground.starter.knowledge',
                        'playground.starter.code',
                        'playground.starter.translation'
                      ][index]
                    })}
                  </Flex>
                  <span className="starter-prompt">{prompt}</span>
                </Flex>
              </Button>
            );
          })}
        </Flex>
      )}
    </Flex>
  );
}
