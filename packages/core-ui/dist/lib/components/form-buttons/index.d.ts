type FormButtonsProps = {
    onOk?: () => void;
    onCancel?: () => void;
    cancelText?: string;
    okText?: string;
    showOk?: boolean;
    showCancel?: boolean;
    htmlType?: 'submit' | 'button';
};
declare const FormButtons: React.FC<FormButtonsProps>;
export default FormButtons;
