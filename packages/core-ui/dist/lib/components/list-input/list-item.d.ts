import { default as React } from 'react';
interface LabelItemProps {
    onRemove: () => void;
    onChange: (value: string) => void;
    onBlur?: (e: any) => void;
    onPaste?: (e: any) => void;
    renderItem?: (data: any, props: {
        onChange: (value: string) => void;
        onBlur?: (e: any) => void;
        onPaste?: (e: any) => void;
    }) => React.ReactNode;
    value: string;
    label?: string;
    placeholder?: string;
    options?: Global.HintOptions[];
    trim?: boolean;
    data?: any;
    disabled?: boolean;
    required?: boolean;
}
declare const ListItem: React.FC<LabelItemProps>;
export default ListItem;
