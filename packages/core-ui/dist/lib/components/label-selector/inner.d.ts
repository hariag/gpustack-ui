import { default as React } from 'react';
interface LabelSelectorProps {
    labels: Record<string, any>;
    label?: string;
    btnText?: string;
    isAutoComplete?: boolean;
    labelList: Array<{
        key: string;
        value: string;
    }>;
    onLabelListChange: (list: {
        key: string;
        value: string;
    }[]) => void;
    onChange?: (labels: Record<string, any>) => void;
    onPaste?: (e: any, index: number) => void;
    onBlur?: (e: any, type: string, index: number) => void;
    onDelete?: (index: number) => void;
    description?: React.ReactNode;
    disabled?: boolean;
}
declare const Inner: React.FC<LabelSelectorProps>;
export default Inner;
