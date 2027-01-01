import { documentationPaths } from '@/constants/documentation';
import { getDocumentationUrl } from '@/utils/documentation';
import {
  ArrowRightOutlined,
  EyeInvisibleOutlined,
  EyeOutlined,
  InfoCircleOutlined,
  LockOutlined,
  UserOutlined
} from '@ant-design/icons';
import { HighlightCode } from '@tokenflash/core-ui';
import { useIntl } from '@umijs/max';
import { Button, Divider, Flex, Form, FormInstance, Input } from 'antd';
import { createStyles } from 'antd-style';
import { useEffect, useState } from 'react';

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
  const [visible, setVisible] = useState(false);
  const toggleLabel = intl.formatMessage({
    id: visible ? 'common.login.hidePassword' : 'common.login.showPassword'
  });
  const { styles } = useStyles();

  useEffect(() => {
    // Re-translate only errors already shown. Do not touch pristine inputs.
    const invalid = form
      .getFieldsError()
      .filter(({ errors }) => errors.length > 0)
      .map(({ name }) => name);
    if (invalid.length) void form.validateFields(invalid).catch(() => {});
  }, [form, intl.locale]);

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
            {command.startsWith('docker exec tokenflash-server ') && (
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
          height: 24,
          lineHeight: '24px'
        }
      }}
      onFinish={(values) => {
        setVisible(false);
        handleLogin(values);
      }}
      onFinishFailed={({ errorFields }) => {
        if (errorFields[0])
          form.getFieldInstance(errorFields[0].name)?.focus?.();
      }}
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
          <Input
            type={visible ? 'text' : 'password'}
            suffix={
              <Button
                type="text"
                size="small"
                htmlType="button"
                aria-label={toggleLabel}
                title={toggleLabel}
                onMouseDown={(event) => event.preventDefault()}
                onClick={(event) => {
                  event.stopPropagation();
                  setVisible((show) => !show);
                }}
                icon={visible ? <EyeOutlined /> : <EyeInvisibleOutlined />}
              />
            }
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
          rel="noopener noreferrer"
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
        aria-label={intl.formatMessage({ id: 'common.button.login' })}
        icon={<ArrowRightOutlined aria-hidden />}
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
