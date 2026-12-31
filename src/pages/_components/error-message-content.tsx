import { productNotice } from '@/constants/brand';
import { Typography } from 'antd';
import styled from 'styled-components';

const Content = styled.div`
  position: relative;
  .cp-btn {
    position: absolute;
    top: 0px;
    right: -4px;
    display: none;
  }
  &:hover .cp-btn {
    display: inline-block;
  }
  .msg {
    display: none;
  }
`;

const ErrorMessageContent: React.FC<{ errMsg: string }> = ({ errMsg }) => {
  const notice = productNotice(errMsg);
  return (
    <Content>
      <Typography.Text className="cp-btn">
        <span className="msg">{notice}</span>
      </Typography.Text>
      {notice}
    </Content>
  );
};

export default ErrorMessageContent;
