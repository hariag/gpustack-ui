import { default as React } from 'react';
interface MarkdownViewerProps {
    content: string;
    height?: string;
    theme?: 'light' | 'dark';
    generateImgLink?: (src: string) => string;
}
declare const _default: React.NamedExoticComponent<MarkdownViewerProps>;
export default _default;
