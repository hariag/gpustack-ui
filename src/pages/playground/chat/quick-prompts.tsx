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
      '如何为企业知识库选择向量模型？',
      '用 Python 统计一段文本的词频。',
      '把“模型部署已完成”翻译成英文。'
    ]
  },
  'en-US': {
    title: 'Start a conversation',
    description: 'Type a message or choose a prompt to edit.',
    prompts: [
      'How do I choose an embedding model for a knowledge base?',
      'Count word frequencies in Python.',
      'Translate “Deployment complete” into Spanish.'
    ]
  },
  'ja-JP': {
    title: '会話を始める',
    description: 'メッセージを入力するか、例を選んで編集してください。',
    prompts: [
      'ナレッジベース用の埋め込みモデルの選び方は？',
      'Python で単語の出現頻度を調べてください。',
      '「モデルのデプロイが完了しました」を英訳してください。'
    ]
  },
  'ru-RU': {
    title: 'Начните диалог',
    description: 'Введите сообщение или выберите пример для редактирования.',
    prompts: [
      'Как выбрать модель эмбеддингов для базы знаний?',
      'Подсчитай частоту слов на Python.',
      'Переведи «Модель развёрнута» на английский.'
    ]
  },
  'tr-TR': {
    title: 'Sohbet başlatın',
    description: 'Bir mesaj yazın veya düzenlemek için bir örnek seçin.',
    prompts: [
      'Bilgi tabanı için gömme modeli nasıl seçilir?',
      'Python ile kelime sıklığını hesapla.',
      '“Model dağıtıldı” ifadesini İngilizceye çevir.'
    ]
  }
};

const icons = [FileTextOutlined, CodeOutlined, TranslationOutlined];

export default function QuickPrompts({
  model,
  hasModels,
  onChoose
}: {
  model?: string;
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
      <h2>{(hasModels && model) || title}</h2>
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
