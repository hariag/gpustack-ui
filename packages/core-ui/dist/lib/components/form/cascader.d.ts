import { CascaderAutoProps } from 'antd';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
declare const SealCascader: React.FC<CascaderAutoProps & SealFormItemProps & {
    alwaysFocus?: boolean;
    optionNode?: React.FC<{
        data: any;
    }>;
}>;
export default SealCascader;
