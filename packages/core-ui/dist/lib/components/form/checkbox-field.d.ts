import { CheckboxProps } from 'antd';
import { CheckboxChangeEvent } from 'antd/es/checkbox';
import { default as React } from 'react';
declare const CheckboxField: React.FC<{
    description?: React.ReactNode;
    label: React.ReactNode;
    checked?: boolean;
    onChange?: (e: CheckboxChangeEvent) => void;
} & CheckboxProps>;
export default CheckboxField;
