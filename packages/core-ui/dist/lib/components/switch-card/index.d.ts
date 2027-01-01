import { default as React } from 'react';
interface SwitchCardProps {
    label: React.ReactNode;
    value?: boolean;
    defaultValue?: boolean;
    description?: React.ReactNode;
    showSwitch?: boolean;
    children?: React.ReactNode;
    styles?: {
        wrapper?: React.CSSProperties;
        checkboxWrapper?: React.CSSProperties;
        label?: React.CSSProperties;
    };
    action?: React.ReactNode;
    onChange?: (checked: boolean) => void;
}
declare const SwitchCard: React.FC<SwitchCardProps>;
export default SwitchCard;
