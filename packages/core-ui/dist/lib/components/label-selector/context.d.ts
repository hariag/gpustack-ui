import { default as React } from 'react';
export interface LabelSelectorContextProps {
    options?: Array<{
        label: string;
        value: string | number;
        children?: {
            label: string;
            value: string | number;
        }[];
    }>;
    placeholder?: string[];
    currentData?: Record<string, any>;
}
export declare const LabelSelectorContext: React.Context<LabelSelectorContextProps>;
export declare const useLabelSelectorContext: () => LabelSelectorContextProps;
