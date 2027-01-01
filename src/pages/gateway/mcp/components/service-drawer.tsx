import { toolQuery } from '@/components/authorized-tools/protocol';
import { SendOutlined } from '@ant-design/icons';
import {
  ColumnWrapper,
  CopyButton,
  GSDrawer,
  SectionTitle,
  useSubmitLock
} from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Alert, Button, Flex, Input } from 'antd';
import { useState } from 'react';
import { callTool } from '../apis';
import { accessState, callId, failureKey, hostname } from '../config/access';
import type { McpCatalogItem, McpTool, McpWorkspace } from '../config/types';
import { useMcpText } from '../hooks/use-mcp';
import styles from '../index.module.less';
import { Network, ServiceMark, Source, State } from './common';

interface Props {
  item: McpCatalogItem;
  data: McpWorkspace;
  onManage?: (tool: McpTool) => void;
  onClose: () => void;
  onRefresh: () => void;
  onHistory: (receipt?: string) => void;
}

type Result = { id?: string; text?: string; error?: string };

export default function ServiceDrawer({
  item,
  data,
  onManage,
  onClose,
  onRefresh,
  onHistory
}: Props) {
  const { t, category } = useMcpText();
  const tool = data.tools.find((entry) => entry.slug === item.slug);
  const status = accessState(tool);
  const [draft, setDraft] = useState('');
  const [result, setResult] = useState<Result>();
  const { loading, guard, run } = useSubmitLock();
  const intl = useIntl();
  const local = item.network === 'offline';
  const numeric = local && item.slug !== 'nvidia-guides';
  const query = toolQuery(item, draft);
  const invalid = Boolean(draft.trim() && !query) || draft.length > 256;
  const host = hostname(item.endpoint);
  const blocked = item.availability === 'restricted';
  const send = () => {
    if (
      blocked ||
      !tool ||
      status !== 'available' ||
      !query ||
      query.length > 256 ||
      (!local && !host)
    )
      return;
    guard(
      () =>
        void run(async () => {
          setResult(undefined);
          const id = callId();
          try {
            const reply = await callTool({
              slug: tool.slug,
              query,
              call_id: id,
              scope_id: data.scope_id,
              revision: tool.revision
            });
            if (
              reply.call_id !== id ||
              reply.slug !== tool.slug ||
              !reply.receipt_id ||
              typeof reply.text !== 'string'
            )
              throw new Error('mismatched receipt');
            setResult({ id: reply.receipt_id, text: reply.text });
          } catch (e) {
            setResult({ error: failureKey(e, 'unknownHint') });
          }
          onRefresh();
        })
    );
  };
  return (
    <GSDrawer
      open
      title={t('details')}
      onClose={() => {
        if (!loading) onClose();
      }}
      styles={{ wrapper: { width: 'min(680px, 100vw)' } }}
      keyboard={!loading}
      mask={{ closable: !loading }}
      destroyOnHidden
    >
      <ColumnWrapper>
        <Flex vertical gap={16}>
          <Flex align="center" gap={12}>
            <ServiceMark name={item.name} />
            <Flex vertical flex={1}>
              <strong>{item.name}</strong>
              <span className={styles.note}>
                {item.provider} · {category(item.category)}
              </span>
            </Flex>
            <State value={status} />
          </Flex>
          <div>{item.description}</div>
          <Flex align="center" gap={16} wrap className={styles.meta}>
            <Network item={item} />
            <span>{t(local ? 'builtIn' : 'auth.' + item.auth)}</span>
            {item.network !== 'offline' && item.count != null && (
              <span>{t('discovered', { count: item.count })}</span>
            )}
            <Source item={item} />
          </Flex>
          <Flex vertical gap={8} className={styles.panel}>
            <SectionTitle>{t(local ? 'localTool' : 'target')}</SectionTitle>
            {local && <div>{t('localNote')}</div>}
            {item.endpoint && <code>{item.endpoint}</code>}
            {item.scenario && <div>{item.scenario}</div>}
            {item.example && (
              <Flex align="center" gap={8} wrap>
                <span>{t('example')}</span>
                <code>{item.example}</code>
                {status === 'available' && !blocked && (
                  <Button
                    size="small"
                    type="link"
                    disabled={loading}
                    onClick={() => {
                      setDraft(item.example || '');
                      setResult(undefined);
                    }}
                  >
                    {t('fillExample')}
                  </Button>
                )}
              </Flex>
            )}
            {tool && (
              <strong>
                {tool.tool} · {t(local ? 'localTool' : 'readOnly')} · v
                {tool.revision}
              </strong>
            )}
            {item.restrict && (
              <div className={styles.note}>{item.restrict}</div>
            )}
            {!tool && item.setupHint && (
              <div className={styles.note}>{item.setupHint}</div>
            )}
          </Flex>
          {tool && onManage && (
            <Button
              block
              disabled={loading || blocked}
              onClick={() => onManage(tool)}
            >
              {t(tool.enabled ? 'manage' : 'enable')}
            </Button>
          )}
          {blocked ? (
            <Alert type="warning" showIcon title={t('upstreamRestricted')} />
          ) : status === 'blocked' ? (
            <Alert type="warning" showIcon title={t('state.blocked')} />
          ) : status === 'available' ? (
            <>
              <SectionTitle>{t('test')}</SectionTitle>
              <Input.TextArea
                aria-label={t(local ? 'arguments' : 'query')}
                placeholder={
                  item.example || t(local ? 'arguments' : 'queryHint')
                }
                disabled={loading}
                autoSize={{ minRows: 2, maxRows: 4 }}
                value={draft}
                onChange={(e) => {
                  setDraft(e.target.value);
                  setResult(undefined);
                }}
                status={invalid ? 'error' : undefined}
                showCount
                count={{ max: 256 }}
              />
              {invalid && (
                <span role="alert" className={styles.warning}>
                  {numeric
                    ? t('numberHint')
                    : intl.formatMessage({ id: 'authorizedTools.invalid' })}
                </span>
              )}
              <div className={styles.note}>
                {local ? t('localNote') : t('preview', { host })}
              </div>
              <Button
                type="primary"
                block
                icon={<SendOutlined />}
                disabled={(!local && !host) || !query || draft.length > 256}
                loading={loading}
                onClick={send}
              >
                {t(local ? 'runLocal' : 'send')}
              </Button>
            </>
          ) : (
            <Alert
              showIcon
              type="info"
              title={t(tool ? 'notGranted' : 'catalogOnly')}
            />
          )}
          {result && (
            <Flex vertical gap={8} role="status">
              {result.error ? (
                <Alert type="error" showIcon title={t(result.error)} />
              ) : (
                <SectionTitle>
                  {t(local ? 'localResult' : 'result')}
                </SectionTitle>
              )}
              <Flex align="center" gap={8} wrap>
                {result.id && (
                  <>
                    <span className={styles.note}>{t('id')}</span>
                    <code className={styles.wrap}>{result.id}</code>
                    <CopyButton
                      text={result.id}
                      tips={t('copyId')}
                      type="text"
                      size="middle"
                    />
                  </>
                )}
                <Button
                  size="middle"
                  type="link"
                  onClick={() => onHistory(result.id)}
                >
                  {t('history')}
                </Button>
              </Flex>
              {result.text && (
                <pre className={styles.output}>{result.text}</pre>
              )}
            </Flex>
          )}
        </Flex>
      </ColumnWrapper>
    </GSDrawer>
  );
}
