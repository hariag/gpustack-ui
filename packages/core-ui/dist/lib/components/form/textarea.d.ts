import { TextAreaProps } from 'antd/es/input/TextArea';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
interface InputTextareaProps extends TextAreaProps {
    scaleSize?: boolean;
    alwaysFocus?: boolean;
}
declare const SealTextArea: React.FC<InputTextareaProps & SealFormItemProps & {
    styles?: {
        label?: React.CSSProperties;
    };
}>;
export default SealTextArea;
