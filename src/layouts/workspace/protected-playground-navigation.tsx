import { Button, Flex, Typography } from 'antd';
import type { ProtectedAuthority } from './protected-playground-contract';

export function ProtectedPlaygroundNavigation({
  authority,
  catalog,
  t,
  retryLabel,
  onRefresh,
  onOpen
}: {
  authority?: ProtectedAuthority;
  catalog?: { model?: string; failed: boolean };
  t: (key: string) => string;
  retryLabel: string;
  onRefresh: () => void;
  onOpen: () => void;
}) {
  if (!authority) return null;
  if (catalog?.model && !catalog.failed) {
    return (
      <Button type="link" onClick={onOpen}>
        {t('title')}
      </Button>
    );
  }
  const status = !catalog
    ? 'loading'
    : catalog.failed
      ? 'unavailable'
      : 'noModel';
  return (
    <Flex align="center" gap="small" wrap="wrap">
      <Typography.Text type="secondary" role="status">
        {t(status)}
      </Typography.Text>
      <Button
        type="text"
        size="small"
        disabled={!catalog}
        aria-label={`${t('title')}: ${retryLabel}`}
        onClick={onRefresh}
      >
        {retryLabel}
      </Button>
    </Flex>
  );
}
