import { GSDrawer } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';

export default function StaleDraft({ onCancel }: { onCancel: () => void }) {
  const intl = useIntl();
  return (
    <GSDrawer open onClose={onCancel} styles={{ wrapper: { width: 480 } }}>
      <div role="alert">{intl.formatMessage({ id: 'nim.stale' })}</div>
    </GSDrawer>
  );
}
