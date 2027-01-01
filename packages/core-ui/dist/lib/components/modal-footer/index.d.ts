import { default as React } from 'react';
type ModalFooterProps = {
    onOk?: () => void;
    onCancel?: () => void;
    cancelText?: string;
    okText?: string;
    htmlType?: 'button' | 'submit';
    okBtnProps?: any;
    cancelBtnProps?: any;
    loading?: boolean;
    style?: React.CSSProperties;
    showOkBtn?: boolean;
    showCancelBtn?: boolean;
    extra?: React.ReactNode;
    form?: any;
    description?: React.ReactNode;
    styles?: {
        wrapper?: React.CSSProperties;
    };
};
declare const ModalFooter: React.FC<ModalFooterProps>;
export default ModalFooter;
