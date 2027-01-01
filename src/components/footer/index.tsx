import { brandingAtom, DEFAULT_BRANDING } from '@/atoms/branding';
import VersionInfo, { modalConfig } from '@/components/version-info';
import { COMPANY_WEBSITE } from '@/constants/brand';
import { documentationPaths } from '@/constants/documentation';
import { getDocumentationUrl } from '@/utils/documentation';
import { useIntl } from '@umijs/max';
import { Button, Divider, Flex, Modal } from 'antd';
import { useAtomValue } from 'jotai';

const Footer: React.FC = () => {
  const intl = useIntl();
  const [modal, contextHolder] = Modal.useModal();
  const branding = useAtomValue(brandingAtom);

  const showVersion = () => {
    modal.info({
      ...modalConfig,
      width: 460,
      content: <VersionInfo intl={intl} />
    });
  };

  const websiteUrl = branding.website_url || COMPANY_WEBSITE;
  const docsUrl =
    branding.docs_url ||
    getDocumentationUrl(documentationPaths.home, intl.locale);

  return (
    <>
      {contextHolder}
      <Flex
        align="center"
        justify="center"
        gap={6}
        wrap
        style={{ minHeight: 48 }}
      >
        <Button
          size="small"
          type="link"
          href={websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {branding.copyright_text ||
            (branding.company_name !== DEFAULT_BRANDING.company_name &&
              branding.company_name) ||
            intl.formatMessage({ id: 'settings.company' })}
        </Button>
        {!branding.hide_community_links && (
          <>
            <Divider orientation="vertical" />
            <Button
              type="link"
              size="small"
              href={docsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {intl.formatMessage({ id: 'common.button.help' })}
            </Button>
          </>
        )}
        {!branding.hide_version_info && (
          <>
            <Divider orientation="vertical" />
            <Button type="link" size="small" onClick={showVersion}>
              {intl.formatMessage({ id: 'common.footer.version.title' })}
            </Button>
          </>
        )}
      </Flex>
    </>
  );
};

export default Footer;
