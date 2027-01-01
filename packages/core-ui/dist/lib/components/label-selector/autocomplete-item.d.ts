import { default as React } from 'react';
interface LabelItemProps {
    label: {
        key: string;
        value: string;
    };
    labels?: Record<string, any>;
    labelKey?: string;
    labelValue?: string;
    keyAddon?: React.ReactNode;
    valueAddon?: React.ReactNode;
    seperator?: string;
    labelList: {
        key: string;
        value: string;
    }[];
    disabled?: boolean;
    onDelete?: () => void;
    onChange?: (params: {
        key: string;
        value: string;
    }) => void;
    onPaste?: (e: any) => void;
    onBlur?: (e: any, type: string) => void;
}
declare const LabelItem: React.FC<LabelItemProps>;
export default LabelItem;
