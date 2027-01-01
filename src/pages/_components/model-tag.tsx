import {
  AudioOutlined,
  PictureOutlined,
  VideoCameraOutlined,
  WechatWorkOutlined
} from '@ant-design/icons';
import { IconFont, ThemeTag } from '@tokenflash/core-ui';
import { Flex } from 'antd';
import {
  categoryOptions,
  normalizeModelCategories
} from '../llmodels/config/categories';

const categoryIcons = {
  files: <IconFont type="icon-files" />,
  rank: <IconFont type="icon-rank1" />,
  cube: <IconFont type="icon-cube" />,
  'sound-wave': <IconFont type="icon-sound-wave" />,
  audio: <AudioOutlined />,
  picture: <PictureOutlined />,
  video: <VideoCameraOutlined />,
  chat: <WechatWorkOutlined />,
  'alt-route': <IconFont type="icon-alt-route" />
};

export const categoryConfig = Object.fromEntries(
  categoryOptions.map((option) => [
    option.value,
    {
      ...option,
      icon: categoryIcons[option.icon as keyof typeof categoryIcons]
    }
  ])
);

interface ModelTagProps {
  categories?: string[] | null;
  size?: number;
}

const categoryAccent: Record<string, string> = {
  embedding: 'var(--ant-purple-6)',
  reranker: 'var(--ant-cyan-6)',
  image: 'var(--ant-color-success)',
  video: 'var(--ant-color-success)',
  text_to_speech: 'var(--ant-orange-6)',
  speech_to_text: 'var(--ant-orange-6)',
  decision: 'var(--ant-geekblue-6)',
  ocr: 'var(--ant-magenta-6)'
};

const SingleModelTag: React.FC<{
  categoryKey: string;
  size?: number;
}> = ({ categoryKey, size }) => {
  const config = categoryConfig[categoryKey];

  if (!config) return null;
  const accent = categoryAccent[categoryKey] || 'var(--ant-color-primary-text)';

  return (
    <ThemeTag
      opacity={1}
      icon={config.icon}
      variant={'outlined'}
      style={{
        height: size,
        margin: 0,
        paddingInline: 8,
        borderRadius: 12,
        fontSize: 12,
        lineHeight: '20px',
        fontWeight: 500,
        color: `color-mix(in srgb, ${accent} 64%, var(--ant-color-text))`,
        borderColor: 'transparent',
        backgroundColor: `color-mix(in srgb, ${accent} 9%, var(--ant-color-bg-container))`
      }}
      color={config.color}
    >
      {config.label}
    </ThemeTag>
  );
};

const ModelTag: React.FC<ModelTagProps> = ({ categories, size }) => {
  const keys = normalizeModelCategories(categories || []).filter((key) =>
    Boolean(categoryConfig[key])
  );

  if (keys.length === 0) return null;

  if (keys.length === 1) {
    return <SingleModelTag categoryKey={keys[0]} size={size} />;
  }

  return (
    <Flex align="center" gap={4} style={{ flexShrink: 0 }}>
      {keys.map((key) => (
        <SingleModelTag key={key} categoryKey={key} size={size} />
      ))}
    </Flex>
  );
};

export default ModelTag;
