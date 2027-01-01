import InventoryEmpty from '@/pages/_components/inventory-empty';
import type {
  QuotaPolicyItem,
  QuotaStatusItem,
  RateLimitPolicyItem
} from '@/services/enterprise/apis';
import { getCurrentTenantScope } from '@/tenant/scope-store';
import {
  ControlOutlined,
  PlusOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';
import { AutoTooltip, ThemeTag } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { useSize } from 'ahooks';
import { Progress, Tooltip } from 'antd';
import { useRef } from 'react';
import {
  compactPolicyColumns,
  policyUsage,
  quotaSummary
} from './governance-utils';
import styles from './governance.module.less';

export const POLICY_EMPTY_HEIGHT = 'max(320px, calc(100vh - 254px))';
export const usePolicyLabel = () => {
  const intl = useIntl();
  return (key: string) =>
    intl.formatMessage({
      id: 'enterprise.policyLabel.' + key,
      defaultMessage: key
    });
};

export function PolicyEmpty({
  isRate,
  failed,
  onCreate,
  onRetry
}: {
  isRate: boolean;
  failed: boolean;
  onCreate: () => void;
  onRetry: () => void;
}) {
  const t = usePolicyLabel();
  return (
    <InventoryEmpty
      minHeight={POLICY_EMPTY_HEIGHT}
      loading={false}
      loadend
      dataSource={[]}
      image={isRate ? <ThunderboltOutlined /> : <ControlOutlined />}
      title={t(isRate ? 'emptyRate' : 'emptyQuota')}
      subTitle={t(isRate ? 'hintRate' : 'hintQuota')}
      loadError={failed ? 'failed' : undefined}
      onRetry={onRetry}
      buttonIcon={<PlusOutlined />}
      buttonText={t(isRate ? 'newRate' : 'newQuota')}
      onClick={onCreate}
    />
  );
}

export function usePolicyLayout() {
  const panelRef = useRef<HTMLElement>(null);
  const size = useSize(panelRef);
  return { panelRef, compact: compactPolicyColumns(size?.width) };
}

export function ScopeCell({
  row,
  compact
}: {
  compact: boolean;
  row: QuotaPolicyItem | RateLimitPolicyItem;
}) {
  const t = usePolicyLabel();
  const scope = getCurrentTenantScope();
  const org =
    row.scope_type === 'organization' &&
    scope.kind === 'organization' &&
    row.scope_id === scope.id
      ? scope.displayName || scope.name
      : undefined;
  const route = row.model_route_id
    ? t('route') + ' #' + row.model_route_id
    : t('allRoutes');
  const caption = [compact && route, row.description]
    .filter(Boolean)
    .join(' · ');
  return (
    <div className={styles.subject}>
      <div className={styles.identity}>
        <ThemeTag color="blue">{t(row.scope_type)}</ThemeTag>
        <AutoTooltip ghost>
          {org ? org + ' · #' + row.scope_id : '#' + row.scope_id}
        </AutoTooltip>
      </div>
      {caption && (
        <div className={styles.caption}>
          <AutoTooltip ghost>{caption}</AutoTooltip>
        </div>
      )}
    </div>
  );
}

export function UsageCell({ row }: { row: QuotaPolicyItem }) {
  const { occupied, percent, health } = policyUsage(row);
  const t = usePolicyLabel();
  if (row.enforcement_mode === 'unavailable') {
    return <span className={styles.caption}>{t('summary.unmetered')}</span>;
  }
  const live = row.resource_type !== 'tokens';
  const title = [
    t(live ? 'currentUsage' : 'consumed') +
      ' ' +
      row.used_value.toLocaleString(),
    !live && t('reserved') + ' ' + row.reserved_value.toLocaleString(),
    t('remaining') + ' ' + row.remaining_value.toLocaleString(),
    row.enforcement_mode === 'monitor_only' && t('monitorNote')
  ]
    .filter(Boolean)
    .join(' · ');
  return (
    <Tooltip title={title}>
      <div className={styles.usage} data-health={health}>
        <div className={styles.measure}>
          <span>
            {occupied.toLocaleString()}{' '}
            <span className={styles.caption}>
              / {row.limit_value.toLocaleString()}
            </span>
          </span>
          <span>
            {row.utilization_pct.toLocaleString(undefined, {
              maximumFractionDigits: 2
            })}
            %
          </span>
        </div>
        <Progress
          size="small"
          showInfo={false}
          percent={percent}
          strokeColor="var(--meter)"
          status="normal"
        />
      </div>
    </Tooltip>
  );
}

export function QuotaSummary({ items }: { items: QuotaStatusItem[] }) {
  const t = usePolicyLabel();
  const measured = items.filter(
    (item) => item.enforcement_mode !== 'unavailable'
  );
  const counts = quotaSummary(measured);
  const unmetered = items.length - measured.length;
  return (
    <div className={styles.summary}>
      {(['enabled', 'normal', 'warning', 'critical'] as const).map((k) => (
        <div key={k} data-health={k}>
          <span>{t('summary.' + k)}</span>
          <strong>
            {(k === 'enabled' ? items.length : counts[k]).toLocaleString()}
          </strong>
          {k === 'enabled' && unmetered > 0 && (
            <span>
              {t('summary.unmetered')} {unmetered}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
