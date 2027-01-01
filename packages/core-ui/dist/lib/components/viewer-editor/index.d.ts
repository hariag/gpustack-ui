import { default as React } from 'react';
interface ViewerProps {
    ref?: any;
    lang: string;
    defaultLang?: string;
    config?: any;
    value: string;
    height?: string | number;
    theme?: string;
    header?: React.ReactNode;
    placeholder?: string;
    variant?: 'bordered' | 'borderless';
}
declare const ViewerEditor: React.FC<ViewerProps>;
export default ViewerEditor;
