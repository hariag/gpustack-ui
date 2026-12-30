import { IconFont } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import FeatureNotice from '../_components/feature-notice';
import PageBox from '../_components/page-box';

// OSS-only upsell page for the multi-tenancy module. The real
// Organizations CRUD UI ships in the enterprise plugin and shadows
// this route via `routes.extensions.ts` — when the enterprise plugin
// is loaded, the merger removes this entry by name. So this file is
// what `canSeeAdmin` users see on the OSS build only.
const Organizations: React.FC = () => {
  const intl = useIntl();
  const features = [
    'organizations.upsell.feature.orgs',
    'organizations.upsell.feature.members',
    'organizations.upsell.feature.quotas',
    'organizations.upsell.feature.isolation'
  ];
  return (
    <PageBox>
      <FeatureNotice
        icon={<IconFont type="icon-org-outlined" />}
        title={intl.formatMessage({ id: 'organizations.upsell.title' })}
        description={intl.formatMessage({
          id: 'organizations.upsell.subtitle'
        })}
        features={{
          heading: intl.formatMessage({
            id: 'organizations.upsell.featuresTitle'
          }),
          items: features,
          more: intl.formatMessage({ id: 'organizations.upsell.cta' })
        }}
        links={[
          { to: '/access-control/users', labelId: 'menu.accessControl.users' }
        ]}
      />
    </PageBox>
  );
};

export default Organizations;
