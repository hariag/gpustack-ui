import { default as React } from 'react';
interface SelectPanelProps {
    searchPlaceholder?: string;
    height?: number;
    leftWidth?: number;
    options: Array<{
        key: string;
        title: string;
    }>;
    value?: string[];
    notFoundContent?: React.ReactNode;
    onChange?: (value: string[]) => void;
    styles?: {
        container?: React.CSSProperties;
        left?: React.CSSProperties;
        right?: React.CSSProperties;
        header?: React.CSSProperties;
    };
}
declare const SelectPanel: React.FC<SelectPanelProps>;
export default SelectPanel;
