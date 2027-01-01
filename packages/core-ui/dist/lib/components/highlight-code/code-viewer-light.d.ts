interface CodeViewerProps {
    code: string;
    copyValue?: string;
    lang: string;
    autodetect?: boolean;
    ignoreIllegals?: boolean;
    copyable?: boolean;
    height?: string | number;
    style?: React.CSSProperties;
    xScrollable?: boolean;
    showHeader?: boolean;
}
declare const LightViewer: React.FC<CodeViewerProps>;
export default LightViewer;
