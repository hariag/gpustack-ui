import { readStoredTenantScope } from '@/tenant/scope-store';
import {
  AlertOutlined,
  ApartmentOutlined,
  ApiOutlined,
  ArrowRightOutlined,
  BarChartOutlined,
  CheckOutlined,
  CloudOutlined,
  CloudServerOutlined,
  ClusterOutlined,
  DashboardOutlined,
  DatabaseOutlined,
  DeploymentUnitOutlined,
  FileOutlined,
  HddOutlined,
  HeartOutlined,
  LockOutlined,
  PieChartOutlined,
  RightOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  StarFilled,
  TeamOutlined,
  ThunderboltOutlined,
  VideoCameraOutlined,
  WalletOutlined
} from '@ant-design/icons';
import { useIntl, useModel } from '@umijs/max';
import { Alert, Button, Input, Modal, Tooltip } from 'antd';
import { useState } from 'react';
import type { InspectionKind } from './api';
import FlashMascot from './flash-mascot';
import type { HubTab, useWorkspace } from './use-workspace';
import type { Preferences } from './workspace';
import s from './workspace-hub.module.less';

const tabs: HubTab[] = ['skills', 'sessions', 'memory', 'permissions'];
const groups: Record<InspectionKind, [string, typeof ApiOutlined]> = {
  overview: ['compute', DashboardOutlined],
  alerts: ['compute', AlertOutlined],
  gpu: ['compute', ThunderboltOutlined],
  instances: ['models', DeploymentUnitOutlined],
  deployments: ['models', CloudServerOutlined],
  routes: ['models', ApartmentOutlined],
  usage: ['personal', PieChartOutlined],
  available_models: ['personal', ApiOutlined],
  access: ['personal', SafetyCertificateOutlined],
  media: ['personal', VideoCameraOutlined],
  storage: ['compute', HddOutlined],
  network: ['compute', ClusterOutlined],
  cpu: ['compute', BarChartOutlined],
  clusters: ['compute', CloudOutlined],
  cache: ['models', DatabaseOutlined],
  files: ['models', FileOutlined],
  benchmarks: ['models', DashboardOutlined],
  billing: ['ops', WalletOutlined],
  team_usage: ['ops', TeamOutlined],
  health: ['ops', HeartOutlined]
};

type Props = {
  steward: ReturnType<typeof useWorkspace>;
  provider: boolean;
  busy: boolean;
  restricted: boolean;
  contextMessages: number;
  messageCount: number;
  attachmentCount: number;
  hasDraft: boolean;
  clear: () => void;
  onCheck: (kind: InspectionKind) => void;
};
type T = (key: string, values?: Record<string, number | string>) => string;
function Choices<TValue extends string>({
  labels,
  select,
  value,
  format,
  disabled = false
}: {
  labels: readonly TValue[];
  select: (value: TValue) => void;
  value: TValue;
  format: (id: TValue) => string;
  disabled?: boolean;
}) {
  return (
    <div className={s.choices}>
      {labels.map((item) => (
        <button
          key={item}
          type="button"
          disabled={disabled}
          aria-pressed={value === item}
          onClick={() => select(item)}
        >
          {format(item)}
        </button>
      ))}
    </div>
  );
}
function Skills({ steward, busy, restricted, onCheck, t }: Props & { t: T }) {
  const [search, setSearch] = useState('');
  const [group, setGroup] = useState('all');
  const visible = steward.workspace!.skills.filter((k) =>
    Object.hasOwn(groups, k)
  );
  const favorites = steward.preferences?.preferences?.favorites || [];
  const results = [
    ...favorites.filter((k) => visible.includes(k)),
    ...(Object.keys(groups) as InspectionKind[]).filter(
      (k) => visible.includes(k) && !favorites.includes(k)
    )
  ].filter(
    (k) =>
      (group === 'all' || groups[k][0] === group) &&
      [k, t('skill.' + k), t('desc.' + k)]
        .join(' ')
        .toLowerCase()
        .includes(search.trim().toLowerCase())
  );
  const labels = ['all', 'personal', 'compute', 'models', 'ops'].filter(
    (g) => g === 'all' || visible.some((k) => groups[k][0] === g)
  );
  return (
    <div className={s.skillSection}>
      <div className={s.tools}>
        <Choices
          labels={labels}
          value={group}
          select={setGroup}
          format={(id) => t('group.' + id)}
        />
        <Input
          autoComplete="off"
          allowClear
          maxLength={48}
          prefix={<SearchOutlined />}
          value={search}
          placeholder={t('search')}
          aria-label={t('search')}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 180 }}
        />
      </div>
      <p className={s.note}>
        {restricted ? t('restricted') : busy ? t('busy') : t('direct')}
      </p>
      <div className={s.list} key={group + search}>
        {results.map((k) => {
          const Icon = groups[k][1];
          return (
            <button
              type="button"
              className={s.tile}
              key={k}
              aria-label={t('skill.' + k)}
              disabled={restricted || busy}
              onClick={() => onCheck(k)}
            >
              <span className={s.glyph}>
                <Icon aria-hidden />
              </span>
              <span className={s.text}>
                <strong>
                  {t('skill.' + k)}{' '}
                  {favorites.includes(k) && (
                    <StarFilled className={s.star} aria-label={t('pinned')} />
                  )}
                </strong>
                <small>{t('desc.' + k)}</small>
              </span>
              <RightOutlined className={s.chevron} aria-hidden />
            </button>
          );
        })}
        {!results.length && <div className={s.noResults}>{t('empty')}</div>}
      </div>
    </div>
  );
}
function Sessions({
  steward,
  provider,
  busy,
  messageCount,
  attachmentCount,
  contextMessages,
  hasDraft,
  clear,
  t
}: Props & { t: T }) {
  const [confirm, setConfirm] = useState<'clear' | 'clearAll' | 'privacy'>();
  const actions = {
    clear,
    clearAll: steward.clearAll,
    privacy: steward.switchPrivacy
  };
  const dirty = !!(messageCount || attachmentCount || hasDraft || busy);
  return (
    <div className={s.section}>
      <div className={s.stats}>
        {[
          [t('messages'), messageCount],
          [t('attachments'), attachmentCount],
          [t('limit'), contextMessages]
        ].map(([name, n]) => (
          <div key={name}>
            <span>{name}</span>
            <b>{n}</b>
          </div>
        ))}
      </div>
      <p className={s.note}>{t('sessionNote')}</p>
      <div className={s.row}>
        <span className={s.text}>
          <strong>{t('contextTitle')}</strong>
          <small>
            {t(
              steward.temporary || !steward.workspace?.can_propose
                ? 'contextMinimal'
                : 'contextFull'
            )}
          </small>
          {provider && (
            <small role="note" className={s.provider}>
              {t('providerNotice')}
            </small>
          )}
        </span>
      </div>
      <div className={s.row}>
        <span className={s.text}>
          <strong>
            {steward.temporary ? t('privateTitle') : t('normalTitle')}
          </strong>
          <small>{t('privacyNote')}</small>
        </span>
        <Button
          onClick={() => (dirty ? setConfirm('privacy') : actions.privacy())}
          disabled={busy}
        >
          {t(steward.temporary ? 'endPrivate' : 'startPrivate')}
        </Button>
      </div>
      <div className={s.row}>
        <span className={s.text}>
          <strong>{t('clear')}</strong>
          <small>{t('clearNote')}</small>
        </span>
        <Button disabled={!dirty} onClick={() => setConfirm('clear')}>
          {t('clear')}
        </Button>
      </div>
      <div className={s.row}>
        <span className={s.text}>
          <strong>{t('clearAll')}</strong>
          <small>{t('clearAllNote')}</small>
        </span>
        <Button danger onClick={() => setConfirm('clearAll')}>
          {t('clearAll')}
        </Button>
      </div>
      {confirm && (
        <div className={s.confirm} role="alert">
          <span>{t('confirm.' + confirm)}</span>
          <Button size="small" onClick={() => setConfirm(undefined)}>
            {t('cancel')}
          </Button>
          <Button size="small" danger type="primary" onClick={actions[confirm]}>
            {t('confirmClear')}
          </Button>
        </div>
      )}
    </div>
  );
}
function Memory({ steward, t }: { steward: Props['steward']; t: T }) {
  const intl = useIntl();
  const record = steward.memory;
  const saved = record?.preferences;
  const [pref, setPref] = useState<Preferences>(
    saved || {
      language: 'auto',
      style: 'default',
      favorites: [],
      paused: false
    }
  );
  const [days, setDays] = useState(saved ? 'keep' : '7');
  const [confirm, setConfirm] = useState(false);
  if (steward.temporary)
    return (
      <div className={s.noResults}>
        <LockOutlined />
        <strong>{t('privateTitle')}</strong>
        <p>{t('memoryPrivate')}</p>
        <Button onClick={() => steward.setHub('sessions')}>
          {t('sessions')}
        </Button>
      </div>
    );
  const select = (kind: InspectionKind) => {
    const favorites = pref.favorites.includes(kind)
      ? pref.favorites.filter((k) => k !== kind)
      : [...pref.favorites, kind];
    if (favorites.length <= 3) setPref({ ...pref, favorites });
  };
  const expired = record?.expires_at
    ? new Date(record.expires_at).toLocaleString(intl.locale, {
        dateStyle: 'short',
        timeStyle: 'short'
      })
    : '';
  const disabled = steward.saving || steward.memoryError;
  const update = async () => {
    if (
      await steward.updateMemory(
        pref,
        days === 'keep' ? undefined : Number(days)
      )
    )
      steward.setHub(undefined);
  };
  return (
    <div className={s.section}>
      <div className={s.row}>
        <span className={s.text}>
          <strong>{t(!saved ? 'off' : saved.paused ? 'paused' : 'on')}</strong>
          <small>
            {t('memoryNote')}
            {expired ? ' ' + t('expires', { date: expired }) : ''}
          </small>
        </span>
        {saved && (
          <Button
            disabled={disabled}
            onClick={() =>
              void steward.updateMemory({ ...saved, paused: !saved.paused })
            }
          >
            {t(saved.paused ? 'resume' : 'pause')}
          </Button>
        )}
      </div>
      {steward.memoryError && (
        <Alert
          showIcon
          type="error"
          title={t('memoryError')}
          action={
            <Button size="small" onClick={steward.refresh}>
              {t('reload')}
            </Button>
          }
        />
      )}
      {steward.conflict && (
        <Alert showIcon type="warning" title={t('conflict')} />
      )}
      <div className={s.row}>
        <strong>{t('format')}</strong>
        <Choices
          labels={['default', 'brief', 'steps'] as const}
          value={pref.style}
          select={(style) => setPref({ ...pref, style })}
          format={t}
          disabled={disabled}
        />
      </div>
      <div className={s.row}>
        <strong>{t('language')}</strong>
        <Choices
          labels={['auto', 'zh', 'en'] as const}
          value={pref.language}
          select={(language) => setPref({ ...pref, language })}
          format={t}
          disabled={disabled}
        />
      </div>
      <div className={s.favorites}>
        <strong>
          {t('frequent')} · {pref.favorites.length}/3
        </strong>
        <div className={s.pills}>
          {steward
            .workspace!.skills.filter((k) => Object.hasOwn(groups, k))
            .map((kind) => (
              <button
                type="button"
                key={kind}
                disabled={
                  disabled ||
                  (!pref.favorites.includes(kind) && pref.favorites.length >= 3)
                }
                aria-pressed={pref.favorites.includes(kind)}
                onClick={() => select(kind)}
              >
                {pref.favorites.includes(kind) && <CheckOutlined aria-hidden />}
                {t('skill.' + kind)}
              </button>
            ))}
        </div>
      </div>
      <div className={s.row}>
        <strong>{t('keepFor')}</strong>
        <Choices
          labels={saved ? ['keep', '1', '7', '30'] : ['1', '7', '30']}
          value={days}
          select={setDays}
          format={(id) => (id === 'keep' ? t('keep') : t('days', { n: id }))}
          disabled={disabled}
        />
      </div>
      <div className={s.actions}>
        {saved && !confirm && (
          <Button
            type="text"
            danger
            disabled={disabled}
            onClick={() => setConfirm(true)}
          >
            {t('forget')}
          </Button>
        )}
        {confirm ? (
          <div role="alert" className={s.confirm}>
            {t('forgetNote')}
            <Button size="small" onClick={() => setConfirm(false)}>
              {t('cancel')}
            </Button>
            <Button
              size="small"
              danger
              type="primary"
              disabled={disabled}
              onClick={() => void steward.updateMemory()}
            >
              {t('confirmForget')}
            </Button>
          </div>
        ) : (
          <Button
            type="primary"
            loading={steward.saving}
            disabled={disabled}
            onClick={() => void update()}
          >
            {t('save')}
          </Button>
        )}
      </div>
    </div>
  );
}
function Permissions({ steward, t }: { steward: Props['steward']; t: T }) {
  const { initialState } = useModel('@@initialState');
  const user = initialState?.currentUser;
  const tenant = readStoredTenantScope();
  const w = steward.workspace!;
  const scope =
    tenant?.kind === 'organization' && tenant.id === w.principal_id
      ? tenant.displayName || tenant.name
      : t('space.' + w.space);
  const role = t('role.' + w.role);
  const name = user?.username || '#' + w.user_id;
  return (
    <div className={s.section}>
      <div className={s.scope}>
        <SafetyCertificateOutlined aria-hidden />
        <span className={s.text}>
          <strong>
            {name} · {role}
          </strong>
          <small>{scope}</small>
        </span>
      </div>
      {[
        [
          'visible',
          w.space === 'platform'
            ? 'platformScope'
            : w.can_propose
              ? 'orgScope'
              : 'selfScope'
        ],
        ['personalData', 'separate'],
        ['confirmAction', w.can_propose ? 'reviewOnly' : 'readOnly'],
        ['protection', 'protectNote'],
        ['boundary', 'boundaryNote']
      ].map(([name, desc]) => (
        <div className={s.permission} key={name}>
          <strong>{t(name)}</strong>
          <span>{t(desc)}</span>
        </div>
      ))}
      <Button type="link" onClick={() => steward.setHub('skills')}>
        {t('allSkills')} · {w.skills.length} <ArrowRightOutlined aria-hidden />
      </Button>
    </div>
  );
}
export default function WorkspaceHub(props: Props) {
  const intl = useIntl();
  const t: T = (id, values) =>
    intl.formatMessage({ id: 'assistant.hub.' + id }, values);
  const { steward } = props;
  const workspace = steward.workspace!;
  return (
    <Modal
      open
      centered
      width={740}
      footer={null}
      onCancel={() => steward.setHub(undefined)}
      mask={{ closable: !steward.saving }}
      title={
        <div className={s.title}>
          <FlashMascot face="happy" size={46} />
          <div>
            <b>{t('title')}</b>
            <small>
              {t('role.' + workspace.role)} · {t('space.' + workspace.space)}
            </small>
          </div>
        </div>
      }
    >
      <div className={s.shell}>
        <div className={s.nav}>
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab}
              aria-pressed={steward.hub === tab}
              onClick={() => steward.setHub(tab)}
            >
              {t(tab)}
              {tab === 'skills' && <span>{workspace.skills.length}</span>}
              {tab === 'memory' && steward.preferences && (
                <Tooltip title={t('on')}>
                  <i />
                </Tooltip>
              )}
            </button>
          ))}
        </div>
        <div className={s.body} key={steward.hub}>
          {steward.hub === 'skills' && <Skills {...props} t={t} />}
          {steward.hub === 'sessions' && <Sessions {...props} t={t} />}
          {steward.hub === 'memory' && (
            <Memory
              key={steward.memory?.revision ?? 'empty'}
              steward={steward}
              t={t}
            />
          )}
          {steward.hub === 'permissions' && (
            <Permissions steward={steward} t={t} />
          )}
        </div>
      </div>
    </Modal>
  );
}
