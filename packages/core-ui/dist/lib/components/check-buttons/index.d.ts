import { default as React } from 'react';
interface CheckButtonsProps {
    options: Global.BaseOption<string | number>[];
    onChange: (value: string | number) => void;
    cancelable?: boolean;
    size?: 'small' | 'middle' | 'large';
    type?: 'text' | 'primary' | 'default' | 'dashed' | 'link' | undefined;
}
declare const CheckButtons: React.FC<CheckButtonsProps>;
export default CheckButtons;
