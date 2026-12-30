import { CloseCircleFilled } from '@ant-design/icons';
import { Button, Tooltip } from 'antd';

interface ClearInputButtonProps {
  label: string;
  onClear: () => void;
}

export default function ClearInputButton({
  label,
  onClear
}: ClearInputButtonProps) {
  return (
    <Tooltip title={label} trigger={['hover', 'focus']}>
      <Button
        type="text"
        shape="circle"
        size="small"
        icon={<CloseCircleFilled style={{ fontSize: 13 }} />}
        aria-label={label}
        onClick={(event) => {
          event.stopPropagation();
          onClear();
        }}
      />
    </Tooltip>
  );
}
