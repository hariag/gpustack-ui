import { ThemeTag } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Card, Descriptions, Flex, Typography } from 'antd';
import { orgLabel } from '../components/organization-switcher';
import { organizationMessage } from '../config/messages';
import type { Organization, OrgRole } from '../config/types';

export function OrganizationOverview({
  organization,
  role,
  isAdmin
}: {
  organization: Organization;
  role?: OrgRole;
  isAdmin: boolean;
}) {
  const intl = useIntl();
  const msg = (key: string) => organizationMessage(intl, key);
  return (
    <Card>
      <Flex vertical gap="middle">
        <Typography.Title level={4} style={{ margin: 0 }}>
          {msg('overview')}
        </Typography.Title>
        <Descriptions column={{ xs: 1, sm: 2 }}>
          <Descriptions.Item label={msg('displayName')}>
            {orgLabel(organization)}
          </Descriptions.Item>
          <Descriptions.Item label={msg('slug')}>
            {organization.name || '—'}
          </Descriptions.Item>
          <Descriptions.Item label={msg('role')}>
            <ThemeTag>
              {msg(isAdmin ? 'admin' : (role ?? 'unassigned'))}
            </ThemeTag>
          </Descriptions.Item>
          <Descriptions.Item label={msg('type')}>
            {msg(organization.is_platform ? 'platformOrg' : 'standardOrg')}
          </Descriptions.Item>
          <Descriptions.Item label={msg('description')} span="filled">
            <Typography.Paragraph type="secondary" style={{ marginBottom: 0 }}>
              {organization.description || msg('noDescription')}
            </Typography.Paragraph>
          </Descriptions.Item>
        </Descriptions>
      </Flex>
    </Card>
  );
}
