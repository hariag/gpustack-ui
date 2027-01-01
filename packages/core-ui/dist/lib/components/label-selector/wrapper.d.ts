import { default as React } from 'react';
interface WrapperProps {
    required?: boolean;
    label?: React.ReactNode;
    description?: React.ReactNode;
    labelExtra?: React.ReactNode;
    children: React.ReactNode;
    btnText?: string;
    disabled?: boolean;
    onAdd?: () => void;
    styles?: {
        wrapper?: React.CSSProperties;
    };
    button?: React.ReactNode;
}
declare const Wrapper: React.FC<WrapperProps>;
export default Wrapper;
