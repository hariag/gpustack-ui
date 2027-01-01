import { default as React } from 'react';
declare const HighlightCode: React.FC<{
    code: string;
    lang?: string;
    copyable?: boolean;
    theme?: 'light' | 'dark' | 'realDark';
    fixedTheme?: 'light' | 'dark';
    xScrollable?: boolean;
    height?: string | number;
    style?: React.CSSProperties;
    copyValue?: string;
    showHeader?: boolean;
}>;
export default HighlightCode;
