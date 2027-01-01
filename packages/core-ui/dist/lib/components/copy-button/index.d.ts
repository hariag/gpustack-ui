import { default as React } from 'react';
type CopyButtonProps = {
    children?: React.ReactNode;
    text: string;
    /** Optional text inside the button; omitted keeps the icon-only layout. */
    btnText?: string;
    fontSize?: string;
    type?: 'text' | 'primary' | 'dashed' | 'link' | 'default';
    size?: 'small' | 'middle' | 'large';
    shape?: 'circle' | 'round' | 'default';
    tips?: string;
    placement?: 'top' | 'left' | 'right' | 'bottom' | 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';
    btnStyle?: React.CSSProperties;
    style?: React.CSSProperties;
};
declare const CopyButton: React.FC<CopyButtonProps>;
export default CopyButton;
