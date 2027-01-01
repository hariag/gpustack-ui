import {
  CloudServerOutlined,
  ClusterOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { useIntl } from '@umijs/max';
import { Button, Flex, Tooltip } from 'antd';
import { sceneOptions, type SceneType } from '../config/scenes';

const icons = [CloudServerOutlined, ThunderboltOutlined, ClusterOutlined];

export default function SceneStarters({
  type,
  onChoose
}: {
  type: SceneType;
  onChoose: (prompt: string) => void;
}) {
  const intl = useIntl();
  return (
    <Flex
      gap={10}
      wrap
      justify="center"
      style={{ pointerEvents: 'auto', paddingInline: 16 }}
    >
      {sceneOptions(intl.locale, type).map(({ label, prompt }, index) => {
        const Icon = icons[index];
        return (
          <Tooltip key={label} title={prompt} mouseEnterDelay={0.55}>
            <Button
              icon={<Icon style={{ color: 'var(--ant-color-primary)' }} />}
              onClick={() => onChoose(prompt)}
            >
              {label}
            </Button>
          </Tooltip>
        );
      })}
    </Flex>
  );
}
