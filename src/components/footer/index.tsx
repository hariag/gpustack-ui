import VersionInfo, { modalConfig } from '@/components/version-info';
import { COMPANY_WEBSITE } from '@/constants/brand';
import { documentationPaths } from '@/constants/documentation';
import { getDocumentationUrl } from '@/utils/documentation';
import { useIntl } from '@umijs/max';
import { Button, Divider, Flex, Modal } from 'antd';

const Footer: React.FC = () => {
  const intl = useIntl();
  const [modal, contextHolder] = Modal.useModal();

  const showVersion = () => {
    modal.info({
      ...modalConfig,
      width: 460,
      content: <VersionInfo intl={intl} />
    });
  };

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
          href={COMPANY_WEBSITE}
          target="_blank"
          rel="noopener noreferrer"
        >
          {intl.formatMessage({ id: 'settings.company' })}
        </Button>
        <Divider orientation="vertical" />
        <Button
          type="link"
          size="small"
          href={getDocumentationUrl(documentationPaths.home, intl.locale)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {intl.formatMessage({ id: 'common.button.help' })}
        </Button>
        <Divider orientation="vertical" />
        <Button type="link" size="small" onClick={showVersion}>
          {intl.formatMessage({ id: 'common.footer.version.title' })}
        </Button>
      </Flex>
    </>
  );
};

export default Footer;
