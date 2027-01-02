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
      'Translate into Japanese: The new replica is ready. We are shifting traffic gradually.'
    ]
  },
  'ko-KR': {
    title: '대화 시작',
    description: '메시지를 입력하거나 예시를 선택해 편집하세요.',
    prompts: [
      '택배 분류 작업을 예로 들어 추론 서비스에서 배치 처리가 필요한 이유를 설명해 주세요.',
      'Python으로 세 요청의 응답 시간 120, 95, 145밀리초의 평균을 구해 주세요.',
      '다음 운영 공지를 영어로 번역해 주세요. 새 복제본이 준비되어 트래픽을 단계적으로 전환하고 있습니다.'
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
