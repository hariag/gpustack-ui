import IPRulesEditor from '@/components/ip-rules-editor';
import { queryOrganizations, type OrganizationItem } from '@/services/enterprise/apis';
import { useIntl } from '@umijs/max';
import { Alert, Card, Flex, Select, Tabs, Typography } from 'antd';
import React, { useEffect, useState } from 'react';

const IPAccessSettings: React.FC = () => {
  const intl = useIntl();
  const [orgs, setOrgs] = useState<OrganizationItem[]>([]);
  const [selectedOrgId, setSelectedOrgId] = useState<number | undefined>();

  useEffect(() => {
    void queryOrganizations({ page: 1, perPage: 100 })
      .then((res) => {
        const list = res?.items || [];
        setOrgs(list);
        if (list.length > 0) {
          setSelectedOrgId(list[0].id);
        }
      })
      .catch(() => {
        setOrgs([]);
      });
  }, []);

  return (
    <Flex vertical gap={16}>
      <div>
        <Typography.Title level={4} style={{ marginTop: 0 }}>
          {intl.formatMessage({ id: 'enterprise.settings.ipAccess' })}
        </Typography.Title>
        <Typography.Text type="secondary">
          {intl.formatMessage({ id: 'enterprise.ip.hierarchyHint' })}
        </Typography.Text>
      </div>
      <Tabs
        items={[
          {
            key: 'platform',
            label: intl.formatMessage({ id: 'enterprise.ip.scopePlatform' }),
            children: (
              <Card size="small">
                <IPRulesEditor scopeType="platform" />
              </Card>
            )
          },
          {
            key: 'organization',
            label: intl.formatMessage({
              id: 'enterprise.ip.scopeOrganization'
            }),
            children: (
              <Flex vertical gap={12}>
                <Select
                  style={{ width: 280 }}
                  placeholder={intl.formatMessage({
                    id: 'enterprise.org.selectOrgFirst'
                  })}
                  value={selectedOrgId}
                  onChange={setSelectedOrgId}
                  options={orgs.map((o) => ({
                    value: o.id,
                    label: o.display_name || o.name
                  }))}
                />
                {selectedOrgId ? (
                  <Card size="small">
                    <IPRulesEditor
                      scopeType="organization"
                      scopeId={selectedOrgId}
                    />
                  </Card>
                ) : (
                  <Alert
                    type="info"
                    showIcon
                    title={intl.formatMessage({
                      id: 'enterprise.org.selectOrgFirst'
                    })}
                  />
                )}
              </Flex>
            )
          }
        ]}
      />
    </Flex>
  );
};

export default IPAccessSettings;
