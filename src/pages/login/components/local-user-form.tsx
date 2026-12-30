import { documentationPaths } from '@/constants/documentation';
import { getDocumentationUrl } from '@/utils/documentation';
import {
  ArrowRightOutlined,
  InfoCircleOutlined,
  LockOutlined,
  UserOutlined
} from '@ant-design/icons';
import { HighlightCode } from '@gpustack/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Divider, Flex, Form, FormInstance, Input } from 'antd';
import { createStyles } from 'antd-style';

const useStyles = createStyles(({ token, css }) => {
  return {
    commandInfo: css`
      .content {
        margin-bottom: 12px;
        .icon {
          padding-top: 2px;
          color: ${token.colorInfo};
          font-size: 16px;
        }
        .info {
          line-height: 1.5;
          color: ${token.colorTextSecondary};
          font-size: 14px;
        }
      }
    `,
    passwordWrapper: css`
      position: relative;
      .forgot-password {
        position: absolute;
        right: 0;
        top: 0;
        height: 24px;
      }
    `
  };
});

interface LocalUserFormProps {
  handleLogin: (values: any) => void;
  form: FormInstance;
  loading?: boolean;
  loginOption: {
    first_time_setup: boolean;
    get_initial_password_command?: string | null;
  };
}

const LocalUserForm: React.FC<LocalUserFormProps> = (props) => {
  const { handleLogin, form, loginOption } = props;
  const intl = useIntl();
  const { styles } = useStyles();

  const renderCommandInfo = () => {
    const command = loginOption?.get_initial_password_command;
    if (!loginOption?.first_time_setup || !command) {
      return null;
    }
    return (
      <div className={styles.commandInfo}>
        <Divider style={{ marginTop: 16, marginBottom: 12 }} />
        <Flex align="start" gap={8} className="content">
          <InfoCircleOutlined className="icon" />
          <span className="info">
            {intl.formatMessage({ id: 'users.login.getInitialPassword' })}
            {command.startsWith('docker exec gpustack-server ') && (
              <>
                <br />
                {intl.formatMessage({ id: 'users.login.dockerContainerHint' })}
              </>
            )}
          </span>
        </Flex>
        <HighlightCode
          theme="dark"
          code={command}
          copyValue={command}
          lang="bash"
        ></HighlightCode>
      </div>
    );
  };

  return (
    <Form
      form={form}
      layout="vertical"
      requiredMark={false}
      styles={{
        label: {
          width: '100%',
          lineHeight: '24px'
        }
      }}
      onFinish={handleLogin}
    >
      <Form.Item
        name="username"
        label={intl.formatMessage({ id: 'common.form.username' })}
        style={{
          marginBottom: 24
        }}
        rules={[
          {
            required: true,
            message: intl.formatMessage(
              { id: 'common.form.rule.input' },
              {
                name: intl.formatMessage({ id: 'common.form.username' })
              }
            )
          }
        ]}
      >
        <Input
          autoComplete="username"
          prefix={<UserOutlined />}
          placeholder={intl.formatMessage({
            id: 'common.login.username.holder'
          })}
        />
      </Form.Item>
      <div className={`${styles.passwordWrapper} password-wrapper`}>
        <Form.Item
          style={{
            marginBottom: 24
          }}
          name="password"
          label={intl.formatMessage({ id: 'common.form.password' })}
          rules={[
            {
              required: true,
              message: intl.formatMessage(
                { id: 'common.form.rule.input' },
                {
                  name: intl.formatMessage({ id: 'common.form.password' })
                }
              )
            }
          ]}
        >
          <Input.Password
            autoComplete="current-password"
            prefix={<LockOutlined />}
            placeholder={intl.formatMessage({
              id: 'common.login.password.holder'
            })}
          />
        </Form.Item>
        <Button
          type="link"
          size="small"
          className="forgot-password"
          style={{ fontSize: 14, padding: 0 }}
          href={getDocumentationUrl(
            documentationPaths.resetPassword,
            intl.locale
          )}
          target="_blank"
        >
          {intl.formatMessage({ id: 'common.button.forgotpassword' })}
        </Button>
      </div>
      <Button
        htmlType="submit"
        type="primary"
        block
        loading={props.loading}
        icon={<ArrowRightOutlined />}
        iconPlacement="end"
        style={{ marginTop: 8 }}
      >
        {intl.formatMessage({ id: 'common.button.login' })}
      </Button>
      {renderCommandInfo()}
    </Form>
  );
};

export default LocalUserForm;
