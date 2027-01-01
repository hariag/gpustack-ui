import { default as React } from 'react';
interface SwitchInputProps {
    label?: React.ReactNode;
    description?: string;
    checked?: boolean;
    defaultChecked?: boolean;
    onChange?: (checked: boolean) => void;
    children?: React.ReactNode;
    style?: React.CSSProperties;
    alwaysShowChildren?: boolean;
    btnTips?: React.ReactNode;
    size?: 'small' | 'default';
}
declare const SwitchInput: React.FC<SwitchInputProps>;
export default SwitchInput;
