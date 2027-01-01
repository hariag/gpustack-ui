import { CheckboxProps } from 'antd';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
interface SealCheckboxProps extends CheckboxProps, SealFormItemProps {
}
declare const SealCheckbox: React.FC<SealCheckboxProps>;
export default SealCheckbox;
