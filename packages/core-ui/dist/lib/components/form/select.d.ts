import { SelectProps } from 'antd';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
declare const SealSelect: React.FC<SelectProps & SealFormItemProps & {
    footer?: React.ReactNode;
    alwaysFocus?: boolean;
}>;
export default SealSelect;
