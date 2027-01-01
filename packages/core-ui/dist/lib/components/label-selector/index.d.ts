import { default as React } from 'react';
interface LabelSelectorProps {
    value?: Record<string, any>;
    label?: string;
    btnText?: string;
    description?: React.ReactNode;
    disabled?: boolean;
    isAutoComplete?: boolean;
    enablePaste?: boolean;
    onChange?: (labels: Record<string, any>) => void;
    onBlur?: (e: any, type: string, index: number) => void;
    onDelete?: (index: number) => void;
}
declare const LabelSelector: React.FC<LabelSelectorProps>;
export default LabelSelector;
