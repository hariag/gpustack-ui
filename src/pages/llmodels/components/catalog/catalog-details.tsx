import { CopyButton, GSDrawer } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Alert, Button, Descriptions, Flex, Skeleton, Typography } from 'antd';
import { useEffect, useRef, useState } from 'react';
import { queryExternalItem } from '../../apis/external-catalog';
import ModelMark from '../model-mark';
import { NvidiaIcon, providers } from './catalog-sources';
import styles from './catalog-sources.module.less';
import {
  catalogBlockReason,
  catalogCategoryLabels,
  deploymentTarget,
  type CatalogRow,
  type ExternalItem
} from './external-catalog';

interface Props {
  row: CatalogRow;
  onClose: () => void;
  onDeploy: (row: CatalogRow) => void;
}

export default function CatalogDetails({ row, onClose, onDeploy }: Props) {
  const intl = useIntl();
  const t = (id: string) => intl.formatMessage({ id });
  const [state, setState] = useState<{ item?: ExternalItem; failed?: boolean }>(
    {}
  );
  const request = useRef<AbortController | null>(null);
  const load = (item: ExternalItem) => {
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setState({});
    queryExternalItem(item, controller.signal)
      .then((detail) => {
        if (!controller.signal.aborted) setState({ item: detail });
      })
      .catch(() => {
        if (!controller.signal.aborted) setState({ failed: true });
      });
  };
  useEffect(() => {
    if (row.origin !== 'builtin') load(row.item);
    return () => request.current?.abort();
  }, [row]);
  const builtin = row.origin === 'builtin' ? row.item : undefined;
  const item = state.item;
  const data = item ?? row.item;
  const loading = !builtin && !state.failed && !item;
  const source = builtin?.source_name || builtin?.source_type;
  const provider = item
    ? providers[item.source]
    : source && source !== 'builtin'
      ? source
      : t('catalog.hub.builtin');
  const ref = item?.image_name || item?.repo_id;
  const categories = catalogCategoryLabels(data.categories)
    .map((key) =>
      intl.formatMessage({ id: 'models.category.' + key, defaultMessage: key })
    )
    .join(' · ');
  const target = item && deploymentTarget(item);
  const eligible = !!builtin || !!target;
  const hint =
    item && !target
      ? catalogBlockReason(item)
      : target?.kind === 'version'
        ? 'catalog.hub.versionHint'
        : undefined;
  const fields = [
    { key: 'source', label: t('models.form.source'), children: provider },
    {
      key: 'ref',
      label: t(
        item?.source === 'nvcr' ? 'catalog.hub.image' : 'models.form.repoid'
      ),
      children: ref && (
        <span>
          {ref}
          <CopyButton text={ref} />
        </span>
      )
    },
    { key: 'author', label: t('catalog.hub.author'), children: item?.author },
    {
      key: 'version',
      label: t('common.footer.version'),
      children: item?.tag || item?.revision
    },
    {
      key: 'backend',
      label: t('models.form.backend'),
      children: [item?.backend, item?.backend_version]
        .filter(Boolean)
        .join(' · ')
    },
    {
      key: 'categories',
      label: t('catalog.hub.categories'),
      children:
        categories ||
        (item || data.categories?.length
          ? t('catalog.hub.unclassified')
          : undefined)
    },
    {
      key: 'capabilities',
      label: t('catalog.hub.tags'),
      children: (builtin?.capabilities || item?.tags)?.join(' · ')
    },
    {
      key: 'license',
      label: t('catalog.hub.license'),
      children: builtin?.licenses?.join(' · ') || item?.license
    },
    {
      key: 'date',
      label: t('models.catalog.release.date'),
      children: builtin?.release_date
    },
    {
      key: 'updated',
      label: t('catalog.hub.updated'),
      children: item?.updated_at
    },
    {
      key: 'downloads',
      label: t('catalog.hub.downloads'),
      children: item?.downloads?.toLocaleString(intl.locale)
    },
    {
      key: 'notes',
      label: t('catalog.hub.notes'),
      children: builtin?.deployment_notes
    }
  ].filter((field) => !!field.children);
  return (
    <GSDrawer
      open
      destroyOnHidden
      onClose={onClose}
      title={t(
        row.origin === 'nvcr'
          ? 'catalog.hub.imageDetails'
          : 'catalog.hub.details'
      )}
      styles={{ wrapper: { width: 560 }, body: { paddingInline: 24 } }}
      footer={
        <Flex justify="end" gap={12}>
          <Button onClick={onClose}>{t('common.button.close')}</Button>
          <Button
            type="primary"
            disabled={!eligible}
            onClick={() => onDeploy(item ? { origin: item.source, item } : row)}
          >
            {t(
              target?.kind === 'version'
                ? 'catalog.hub.chooseVersion'
                : item && !target
                  ? 'catalog.hub.notSupported'
                  : 'common.button.deploy'
            )}
          </Button>
        </Flex>
      }
    >
      <Flex vertical gap={20} className={styles.detail}>
        <Flex align="center" gap={12}>
          {row.origin === 'nvcr' ? (
            <span className={styles.provider}>
              <NvidiaIcon size={28} />
            </span>
          ) : (
            <ModelMark
              name={data.name}
              icon={builtin?.icon}
              categories={data.categories}
            />
          )}
          <Typography.Title level={4} style={{ margin: 0 }}>
            {data.name}
          </Typography.Title>
        </Flex>
        {loading ? (
          <Skeleton active />
        ) : state.failed && row.origin !== 'builtin' ? (
          <Alert
            type="error"
            showIcon
            title={t('catalog.hub.detailError')}
            action={
              <Button onClick={() => load(row.item)}>
                {t('common.button.retry')}
              </Button>
            }
          />
        ) : (
          <>
            {hint && (
              <Alert
                showIcon
                type={target ? 'info' : 'warning'}
                title={t(hint)}
              />
            )}
            {data.description && (
              <div className={styles.description}>{data.description}</div>
            )}
            <Descriptions column={1} items={fields} />
            {!eligible && (
              <Alert
                type="warning"
                showIcon
                title={t('catalog.hub.unavailable')}
              />
            )}
          </>
        )}
      </Flex>
    </GSDrawer>
  );
}
