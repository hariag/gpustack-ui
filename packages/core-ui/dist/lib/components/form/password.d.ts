import { InputProps } from 'antd';
import { PasswordProps } from 'antd/lib/input/Password';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
declare const SealPassword: React.FC<InputProps & SealFormItemProps & PasswordProps & {
    alwaysFocus?: boolean;
}>;
export default SealPassword;
