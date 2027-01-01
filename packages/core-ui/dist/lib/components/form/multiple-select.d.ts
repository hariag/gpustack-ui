import { SelectProps } from 'antd';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
declare const SealSelect: React.FC<SelectProps & SealFormItemProps & {
    showTags?: boolean;
    alwaysFocus?: boolean;
    styles?: {
        wrapper?: React.CSSProperties;
        select?: React.CSSProperties;
    };
}>;
export default SealSelect;
