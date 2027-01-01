import { ArrowRightOutlined, ReloadOutlined } from '@ant-design/icons';
import { useAccess, useIntl } from '@umijs/max';
import { Button } from 'antd';
import type { Inspection, InspectionKind } from './api';
import AssistantLink from './assistant-link';
import styles from './index.module.less';

// The API supplies destination identifiers, never URLs or executable actions.
const destinations = {
  clusters: ['/resources/clusters/list', 'menu.resources.clusters'],
  routes: ['/gateway/routes', 'menu.gateway.routes'],
  files: ['/models/modelfiles', 'menu.models.modelfiles'],
  cache: ['/models/kv-cache', 'menu.models.kvCache'],
  benchmarks: ['/models/benchmark', 'menu.models.benchmark'],
  usage: ['/usage/overview', 'menu.billingAndUsage.usage'],
  billing: ['/usage/billing', 'menu.billingAndUsage.billing'],
  storage: ['/resources/storage', 'menu.resources.storage'],
  networks: ['/resources/networks', 'menu.resources.networks'],
  cpus: ['/resources/cpus', 'menu.resources.cpus'],
  gpus: ['/resources/gpus', 'menu.resources.gpus'],
  deployments: ['/models/deployments', 'menu.models.deployment'],
  workers: ['/resources/workers', 'menu.resources.workers']
} as const;

export default function InspectionActions({
  inspection,
  disabled,
  onCheck
}: {
  inspection: Inspection;
  disabled: boolean;
  onCheck: (kind: InspectionKind) => void;
}) {
  const intl = useIntl();
  const { canSeeOrgAdmin } = useAccess();
  const when = new Date(inspection.checked_at);
  const links = inspection.destinations.filter(
    (key) =>
      Object.hasOwn(destinations, key) &&
      (canSeeOrgAdmin || key === 'usage' || key === 'billing')
  );
  return (
    <div className={styles.inspectionActions}>
      <div className={styles.checkStamp}>
        <span>
          {intl.formatMessage({ id: 'assistant.buddy.checked' })}{' '}
          {Number.isFinite(when.getTime()) && (
            <time
              className="font-mono"
              title={when.toLocaleString(intl.locale)}
              dateTime={inspection.checked_at}
            >
              {when.toLocaleTimeString(intl.locale, { hour12: false })}
            </time>
          )}
        </span>
        <Button
          type="text"
          size="small"
          icon={<ReloadOutlined aria-hidden />}
          onClick={() => onCheck(inspection.kind)}
          disabled={disabled}
        >
          {intl.formatMessage({ id: 'assistant.buddy.recheck' })}
        </Button>
      </div>
      {links.length > 0 && (
        <div className={styles.checkLinks}>
          {links.map((key) => {
            const [path, label] = destinations[key];
            return (
              <AssistantLink key={key} to={path}>
                {intl.formatMessage({ id: label })}
                <ArrowRightOutlined aria-hidden />
              </AssistantLink>
            );
          })}
        </div>
      )}
    </div>
  );
}
