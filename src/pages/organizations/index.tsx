import { DEFAULT_ENTER_PAGE } from '@/config/settings';
import { WorkspacePlatformContext } from '@/layouts/workspace';
import PageBox from '@/pages/_components/page-box';
import { ThemeTag } from '@gpustack/core-ui';
import {
  history,
  Link,
  useAccess,
  useIntl,
  useLocation,
  useModel
} from '@umijs/max';
import { Alert, Button, Card, Flex, Result, Skeleton, Typography } from 'antd';
import { useContext, useState } from 'react';
import CreateOrganization from './components/create-organization';
import { OrganizationList } from './components/organization-list';
import { orgLabel } from './components/organization-switcher';
import OrganizationUpsell from './components/organization-upsell';
import { isPrincipalId, ORGANIZATIONS_PATH } from './config';
import { organizationMessage } from './config/messages';
import type { PreviewActor } from './config/types';
import { useOrganizationPreview } from './hooks/use-organization-preview';
import { useOrganizationRouteFocus } from './hooks/use-organization-route-focus';
import styles from './index.module.less';
import { OrganizationMembers } from './members-tab';
import { OrganizationOverview } from './overview-tab';
import { parsePreviewScope } from './services/preview-state';

function Workbench({ actor }: { actor: PreviewActor }) {
  const intl = useIntl();
  const msg = (key: string) => organizationMessage(intl, key);
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const requestedPage = Number(params.get('page'));
  const page = isPrincipalId(requestedPage) ? requestedPage : 1;
  const query = (params.get('search') ?? '').trim().slice(0, 150);
  const scope = parsePreviewScope(location.pathname);
  const { state, lastPagination, refresh } = useOrganizationPreview(
    actor,
    location.pathname,
    page,
    query
  );
  const busy = state.kind === 'loading';
  const [creating, setCreating] = useState(false);
  const platformListReady =
    actor.isAdmin && scope.kind === 'landing' && state.kind === 'ready';
  const { workbench, heading: destinationHeading } = useOrganizationRouteFocus(
    actor,
    location.pathname,
    busy
  );

  const setListQuery = (nextPage: number, nextQuery: string) => {
    const next = new URLSearchParams();
    if (nextPage > 1) next.set('page', String(nextPage));
    if (nextQuery.trim()) next.set('search', nextQuery.trim().slice(0, 150));
    const search = next.toString();
    history.push(`${ORGANIZATIONS_PATH}${search ? `?${search}` : ''}`);
  };
  return (
    <PageBox>
      <Flex ref={workbench} vertical gap="large">
        <Flex justify="space-between" align="start" wrap="wrap" gap="middle">
          <Flex vertical gap="small" style={{ minWidth: 0 }}>
            <Flex align="center" wrap="wrap" gap="small">
              <Typography.Title level={2} style={{ margin: 0 }}>
                {intl.formatMessage({ id: 'workspace.organizationsTitle' })}
              </Typography.Title>
              <ThemeTag>
                {msg(
                  actor.isAdmin && scope.kind === 'landing'
                    ? 'platform'
                    : 'badge'
                )}
              </ThemeTag>
            </Flex>
            <Typography.Text type="secondary">
              {intl.formatMessage({ id: 'workspace.organizationsAbout' })}
            </Typography.Text>
          </Flex>
          {state.kind !== 'error' && (
            <Flex align="end" gap="small" wrap="wrap">
              {platformListReady && (
                <Button type="primary" onClick={() => setCreating(true)}>
                  {intl.formatMessage({ id: 'organizations.create.title' })}
                </Button>
              )}
              <Button
                aria-disabled={busy}
                onClick={() => {
                  if (!busy) refresh();
                }}
              >
                {msg('refresh')}
              </Button>
            </Flex>
          )}
        </Flex>

        {creating && platformListReady && (
          <CreateOrganization
            actorId={actor.id}
            onCancel={() => setCreating(false)}
            onCreated={(id) => {
              setCreating(false);
              history.push(`${ORGANIZATIONS_PATH}/${id}/members`);
            }}
          />
        )}
        <div className={styles.status} role="status" aria-atomic="true">
          {busy ? msg('loading') : ''}
        </div>
        {busy && scope.kind !== 'landing' && (
          <Card aria-hidden="true">
            <Skeleton active title paragraph={{ rows: 4 }} />
          </Card>
        )}
        {state.kind === 'error' && (
          <Result
            status={
              state.status === 403 || state.status === 404 ? '403' : 'warning'
            }
            title={
              <Typography.Title
                ref={destinationHeading}
                className={styles.routeHeading}
                tabIndex={-1}
                level={3}
              >
                {msg(
                  state.status === 401
                    ? 'signInRequired'
                    : state.status === 403 || state.status === 404
                      ? 'noAccess'
                      : 'failed'
                )}
              </Typography.Title>
            }
            extra={
              state.status === 401 ? (
                <Link to={DEFAULT_ENTER_PAGE.login}>{msg('signIn')}</Link>
              ) : (
                <Flex justify="center" gap="middle" wrap="wrap">
                  <Link to={ORGANIZATIONS_PATH}>{msg('back')}</Link>
                  {state.status !== 403 && state.status !== 404 && (
                    <Button onClick={refresh}>{msg('retry')}</Button>
                  )}
                </Flex>
              )
            }
          />
        )}
        {state.kind !== 'error' && scope.kind === 'landing' && (
          <OrganizationList
            data={state.kind === 'ready' ? state.data : undefined}
            isAdmin={actor.isAdmin}
            page={page}
            query={query}
            busy={busy}
            lastPagination={lastPagination}
            headingRef={destinationHeading}
            onQuery={(value) => setListQuery(1, value)}
            onPage={(value) => setListQuery(value, query)}
          />
        )}
        {state.kind === 'ready' && scope.kind === 'personal' && (
          <Alert
            type="info"
            showIcon
            title={
              <Typography.Title
                ref={destinationHeading}
                className={styles.routeHeading}
                tabIndex={-1}
                level={3}
                style={{ margin: 0 }}
              >
                {msg('personal')}
              </Typography.Title>
            }
            description={msg('personalNote')}
          />
        )}
        {state.kind === 'ready' &&
          scope.kind === 'organization' &&
          state.data.organization && (
            <Flex vertical gap="middle">
              <Typography.Title
                ref={destinationHeading}
                className={styles.routeHeading}
                tabIndex={-1}
                level={3}
                style={{ margin: 0, overflowWrap: 'anywhere' }}
              >
                {scope.panel === 'members'
                  ? `${orgLabel(state.data.organization)} · ${msg('members')}`
                  : orgLabel(state.data.organization)}
              </Typography.Title>
              <nav aria-label={msg('sectionNavigation')}>
                <Flex gap="large" wrap="wrap">
                  {(['overview', 'members'] as const).map((panel) => (
                    <Link
                      key={panel}
                      aria-current={scope.panel === panel ? 'page' : undefined}
                      to={`${ORGANIZATIONS_PATH}/${scope.id}/${panel}`}
                    >
                      {scope.panel === panel ? (
                        <Typography.Text strong>{msg(panel)}</Typography.Text>
                      ) : (
                        msg(panel)
                      )}
                    </Link>
                  ))}
                </Flex>
              </nav>
              {scope.panel === 'overview' ? (
                <OrganizationOverview
                  organization={state.data.organization}
                  role={state.data.role}
                  isAdmin={actor.isAdmin}
                />
              ) : (
                <OrganizationMembers
                  key={scope.id}
                  members={state.data.members ?? []}
                />
              )}
            </Flex>
          )}
      </Flex>
    </PageBox>
  );
}

export default function Organizations() {
  const { initialState } = useModel('@@initialState') || {};
  const access = useAccess();
  const inPlatformView = useContext(WorkspacePlatformContext);
  if (
    process.env.ENABLE_OSS_ORGANIZATION_WORKBENCH !== 'true' ||
    process.env.ENABLE_ENTERPRISE === 'true'
  ) {
    return <OrganizationUpsell />;
  }
  const user = initialState?.currentUser;
  if (!access.canSeeOrganizationWorkbench || !isPrincipalId(user?.id))
    return null;
  return (
    <Workbench
      key={`${user.id}:${user.is_admin}`}
      actor={{ id: user.id, isAdmin: user.is_admin === true && inPlatformView }}
    />
  );
}
