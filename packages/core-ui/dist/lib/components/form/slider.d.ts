import { SliderSingleProps } from 'antd';
import { default as React } from 'react';
interface SealSliderProps extends SliderSingleProps {
    required?: boolean;
    label?: React.ReactNode;
    labelWidth?: number | string;
    description?: string;
    isInFormItems?: boolean;
    inputnumber?: boolean;
    checkStatus?: 'success' | 'error' | 'warning' | '';
}
declare const SealSlider: React.FC<SealSliderProps>;
export default SealSlider;
