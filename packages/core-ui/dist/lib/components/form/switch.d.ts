import { SwitchProps } from 'antd';
import { default as React } from 'react';
interface SealSwitchProps extends SwitchProps {
    required?: boolean;
    label?: React.ReactNode;
    labelWidth?: number | string;
    description?: string;
    isInFormItems?: boolean;
    checkStatus?: 'success' | 'error' | 'warning' | '';
}
declare const SealSlider: React.FC<SealSwitchProps>;
export default SealSlider;
