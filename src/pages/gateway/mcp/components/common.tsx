import claude from '@/assets/providers-logo/claude.svg';
import cloudflare from '@/assets/providers-logo/cloudflare.svg';
import {
  AmazonOutlined,
  CodeOutlined,
  DesktopOutlined,
  DockerOutlined,
  DropboxOutlined,
  GithubOutlined,
  GitlabOutlined,
  GlobalOutlined,
  GoogleOutlined,
  LinkOutlined,
  OpenAIOutlined,
  SlackOutlined,
  WindowsFilled
} from '@ant-design/icons';
import { StatusTag } from '@tokenflash/core-ui';
import { Flex } from 'antd';
import { browserLink } from '../config/access';
import type { McpCatalogItem } from '../config/types';
import { useMcpText } from '../hooks/use-mcp';
import styles from '../index.module.less';

const icons = [
  ['microsoft', WindowsFilled],
  ['openai', OpenAIOutlined],
  ['aws', AmazonOutlined],
  ['github', GithubOutlined],
  ['gitlab', GitlabOutlined],
  ['google', GoogleOutlined],
  ['docker', DockerOutlined],
  ['slack', SlackOutlined],
  ['dropbox', DropboxOutlined],
  ['deepwiki', CodeOutlined]
] as const;

export function ServiceMark({ name }: { name: string }) {
  const prefix = name.toLowerCase();
  const Icon = icons.find(([match]) => prefix.startsWith(match))?.[1];
  const image = prefix.startsWith('cloudflare')
    ? cloudflare
    : prefix.startsWith('claude')
      ? claude
      : null;
  const tone = prefix.startsWith('aws')
    ? 'orange'
    : prefix.startsWith('openai')
      ? 'green'
      : prefix.startsWith('microsoft')
        ? 'blue'
        : ['blue', 'purple', 'green', 'orange'][name.charCodeAt(0) % 4];
  return (
    <Flex
      aria-hidden
      align="center"
      justify="center"
      className={styles.mark}
      data-tone={tone}
    >
      {image ? (
        <img alt="" src={image} width={24} height={24} />
      ) : Icon ? (
        <Icon />
      ) : (
        <span>{name[0]?.toUpperCase()}</span>
      )}
    </Flex>
  );
}

const statusColors = {
  listed: 'inactive',
  off: 'transitioning',
  restricted: 'warning',
  blocked: 'error',
  available: 'success',
  active: 'success',
  revoked: 'inactive',
  expired: 'inactive',
  paused: 'warning',
  partial: 'warning',
  pending: 'transitioning',
  succeeded: 'success',
  denied: 'warning',
  failed: 'error',
  unknown: 'warning'
} as const;

export function State({ value }: { value: keyof typeof statusColors }) {
  const { t } = useMcpText();
  return (
    <StatusTag
      statusValue={{ status: statusColors[value], text: t('state.' + value) }}
    />
  );
}

export function Source({ item }: { item: McpCatalogItem }) {
  const { t } = useMcpText();
  const url = browserLink(item.source);
  return url ? (
    <a
      className={styles.source}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('sourceFor', { name: item.name })}
    >
      <LinkOutlined /> {t('source')}
    </a>
  ) : null;
}

export function Network({ item }: { item?: McpCatalogItem }) {
  const { t } = useMcpText();
  const local = item?.network === 'offline';
  return (
    <span
      className={styles.network}
      data-offline={local}
      title={t(local ? 'localNote' : 'internetNote')}
    >
      {local ? <DesktopOutlined /> : <GlobalOutlined />}{' '}
      {t(local ? 'offline' : 'online')}
    </span>
  );
}
