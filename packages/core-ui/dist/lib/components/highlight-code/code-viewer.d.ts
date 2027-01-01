interface CodeViewerProps {
    code: string;
    copyValue?: string;
    lang: string;
    autodetect?: boolean;
    ignoreIllegals?: boolean;
    copyable?: boolean;
    height?: string | number;
    theme?: 'light' | 'dark';
    style?: React.CSSProperties;
    xScrollable?: boolean;
    showHeader?: boolean;
}
declare const CodeViewer: React.FC<CodeViewerProps>;
export default CodeViewer;
