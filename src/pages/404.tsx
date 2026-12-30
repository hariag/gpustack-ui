import { history, useIntl } from '@umijs/max';
import { Button, Result } from 'antd';
import React from 'react';

const NoFoundPage: React.FC = () => {
  const intl = useIntl();
  return (
    <Result
      status="404"
      extra={
        <Button type="primary" onClick={() => history.back()}>
          {intl.formatMessage({ id: 'common.button.back' })}
        </Button>
      }
      title="404"
      subTitle={intl.formatMessage({ id: 'common.exception.404' })}
    />
  );
};

export default NoFoundPage;
