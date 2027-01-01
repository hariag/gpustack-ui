import { default as React } from 'react';
interface EditorwrapProps {
    headerHeight?: number;
    header?: React.ReactNode;
    children: React.ReactNode;
    variant?: 'bordered' | 'borderless';
    styles?: {
        wrapper?: React.CSSProperties;
        header?: React.CSSProperties;
        content?: React.CSSProperties;
    };
}
declare const EditorWrap: React.FC<EditorwrapProps>;
export default EditorWrap;
