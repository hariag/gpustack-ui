import { MenuProps } from 'antd';
import { default as React } from 'react';
type Trigger = 'click' | 'hover';
interface DropdownButtonsProps {
    items: MenuProps['items'];
    size?: 'small' | 'middle' | 'large';
    trigger?: Trigger[];
    showText?: boolean;
    disabled?: boolean;
    variant?: 'filled' | 'outlined';
    color?: string;
    extra?: React.ReactNode;
    onSelect: (val: any, item?: any) => void;
}
declare const DropdownButtons: React.FC<DropdownButtonsProps & {
    items: MenuProps['items'];
}>;
export default DropdownButtons;
