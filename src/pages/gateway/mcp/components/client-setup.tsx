import { CommandViewer, CopyButton, SectionTitle } from '@tokenflash/core-ui';
import { Alert, Flex, Tabs } from 'antd';
import { useState } from 'react';
import { clientConfig } from '../config/access';
import {
  clientDocs,
  clientExamples,
  clientNames,
  type ClientName
} from '../config/client-guides';
import type { McpClient } from '../config/types';
import { useMcpText } from '../hooks/use-mcp';
import styles from '../index.module.less';

export function ClientSetup({
  client,
  origin
}: {
  client: McpClient;
  origin?: string;
}) {
  const { t, time } = useMcpText();
  const [name, setName] = useState<ClientName>('Codex');
  const config = origin && clientConfig(origin, client.path);
  if (!config) return <Alert type="warning" showIcon title={t('https')} />;
  const route = window.location.hash.startsWith('#/access-control/')
    ? '/access-control/mcp'
    : '/gateway/mcp';
  const docUrl =
    origin + window.location.pathname + '#' + route + '?tab=clients';
  const examples = clientExamples(
    name,
    config.url,
    docUrl,
    t('tokenName'),
    t('tokenField')
  );
  const hint = {
    Codex: 'codexGuide',
    'Claude Code': 'claudeGuide',
    'Hermes Agent': 'hermesGuide',
    WorkBuddy: 'workbuddyGuide'
  }[name];
  return (
    <Flex vertical gap={16}>
      <Flex vertical gap={8}>
        <SectionTitle>{t('endpoint')} · Streamable HTTP</SectionTitle>
        <Flex gap={8} align="center" className={styles.panel}>
          <code className={styles.wrap}>{config.url}</code>
          <CopyButton
            text={config.url}
            type="text"
            size="middle"
            tips={t('copyUrl')}
          />
        </Flex>
        <span className={styles.note}>
          {t('expires')} · {time(client.expires_at)}
        </span>
      </Flex>
      <Alert
        type="info"
        showIcon
        title={t('toolOnly')}
        description={t('trust')}
      />
      <Tabs
        activeKey={name}
        onChange={(key) => setName(key as ClientName)}
        items={clientNames.map((key) => ({ key, label: key }))}
      />
      <div className={styles.note}>
        {t(hint)}{' '}
        <a href={clientDocs[name]} target="_blank" rel="noopener noreferrer">
          {t('official')}
        </a>
      </div>
      {examples.map(({ file, code, language }) => (
        <Flex key={name + file} vertical gap={8}>
          <Flex align="center" justify="space-between" gap={8}>
            <code>{file}</code>
            <CopyButton
              text={code}
              type="default"
              size="middle"
              btnText={t('copyConfig')}
              tips={t('copyConfig')}
            />
          </Flex>
          <CommandViewer
            code={code}
            lang={language}
            showHeader={false}
            height={Math.min(420, code.split('\n').length * 24 + 40)}
          />
        </Flex>
      ))}
    </Flex>
  );
}
