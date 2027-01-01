import { ModalFuncProps } from 'antd';
export interface ConfirmModalOptions {
    content?: string;
    selection?: boolean;
    name?: string;
    okText?: string;
    cancelText?: string;
    title?: string;
    operation: string;
    tips?: React.ReactNode;
    checkConfig?: {
        checkText: string;
        defautlChecked: boolean;
        disabled?: boolean;
        tooltip?: string;
    };
    showOk?: boolean;
    showCancel?: boolean;
    showSuccess?: boolean;
}
interface Configuration {
    checked: boolean;
}
export interface ConfirmModalRef {
    show: (data: ModalFuncProps & ConfirmModalOptions) => void;
    hide: () => void;
    configuration: Configuration;
}
interface ConfirmModalDefaults {
    title: string;
    okText: string;
    danger: boolean;
    showSuccess: boolean;
}
export declare const createConfirmModal: (defaultOptions: ConfirmModalDefaults) => import('react').ForwardRefExoticComponent<import('react').RefAttributes<ConfirmModalRef>>;
declare const ConfirmModal: import('react').ForwardRefExoticComponent<import('react').RefAttributes<ConfirmModalRef>>;
export default ConfirmModal;
