import IPRulesEditor from '@/components/ip-rules-editor';
import {
  queryOrganizations,
  type OrganizationItem
} from '@/services/enterprise/apis';
import { CardWrapper } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Alert, Divider, Flex, Select, Tabs } from 'antd';
import React, { useEffect, useState } from 'react';
import { EditorHeader, useEditorStyles } from '../components/editor-layout';

const IPAccessSettings: React.FC = () => {
  const { styles } = useEditorStyles();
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
    <div>
      <EditorHeader
        title={intl.formatMessage({ id: 'enterprise.settings.ipAccess' })}
        description={intl.formatMessage({ id: 'enterprise.ip.hierarchyHint' })}
      />
      <Divider className={styles.priorityDivider} />
      <Tabs
        className="ais-usage-tabs"
        items={[
          {
            key: 'platform',
            label: intl.formatMessage({ id: 'enterprise.ip.scopePlatform' }),
            children: (
              <CardWrapper style={{ padding: 20 }}>
                <IPRulesEditor scopeType="platform" />
              </CardWrapper>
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
                  <CardWrapper style={{ padding: 20 }}>
                    <IPRulesEditor
                      scopeType="organization"
                      scopeId={selectedOrgId}
                    />
                  </CardWrapper>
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
    </div>
  );
};

export default IPAccessSettings;
