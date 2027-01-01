import { InputNumberProps } from 'antd';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
declare const SealInputNumber: React.FC<InputNumberProps & SealFormItemProps & {
    alwaysFocus?: boolean;
}>;
export default SealInputNumber;
