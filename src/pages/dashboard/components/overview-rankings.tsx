import { withDeletedMark } from '@/pages/usage/utils/deleted-label';
import { getTokenFlashPlugin } from '@/plugins';
import { useIntl } from '@umijs/max';
import { Row, Segmented } from 'antd';
import { useState } from 'react';
import type { DashboardApiKey, DashboardOverview } from '../config/types';
import OverviewRanking from './overview-ranking';

export default function OverviewRankings({
  data
}: {
  data: DashboardOverview;
}) {
  const intl = useIntl();
  const [category, setCategory] = useState('users');
  const Layout = getTokenFlashPlugin()?.components?.DashboardRankingLayout;
  const deletedLabel = intl.formatMessage({ id: 'usage.table.deleted' });
  const formatApiKeys = (rows?: DashboardApiKey[]) =>
    (rows ?? []).map((row) => ({
      ...row,
      name: withDeletedMark(row.name, row.deleted, deletedLabel, row.id)
    }));

  const userRanking = (
    <OverviewRanking
      key="user-ranking"
      title={intl.formatMessage({ id: 'dashboard.overview.userTop10' })}
      current={data.current}
      tokens={data.users_by_tokens}
      requests={data.users_by_requests}
    />
  );
  const apiKeyRanking = (
    <OverviewRanking
      key="api-key-ranking"
      title={intl.formatMessage({ id: 'dashboard.overview.apiKeyTop10' })}
      current={data.current}
      tokens={formatApiKeys(data.api_keys_by_tokens)}
      requests={formatApiKeys(data.api_keys_by_requests)}
    />
  );

  if (data.legacy) return userRanking;
  if (Layout) {
    return (
      <Row gutter={[16, 16]}>
        <Layout context={{ data }} RankingCard={OverviewRanking}>
          {userRanking}
          {apiKeyRanking}
        </Layout>
      </Row>
    );
  }
  const users = category === 'users';
  return (
    <OverviewRanking
      title={intl.formatMessage({ id: 'dashboard.cards.topUsage' })}
      current={data.current}
      tokens={
        users ? data.users_by_tokens : formatApiKeys(data.api_keys_by_tokens)
      }
      requests={
        users
          ? data.users_by_requests
          : formatApiKeys(data.api_keys_by_requests)
      }
      scope={
        <Segmented
          size="small"
          value={category}
          onChange={(v) => setCategory(String(v))}
          options={[
            {
              label: intl.formatMessage({ id: 'dashboard.overview.user' }),
              value: 'users'
            },
            {
              label: intl.formatMessage({ id: 'dashboard.cards.apiKeys' }),
              value: 'keys'
            }
          ]}
        />
      }
    />
  );
}
