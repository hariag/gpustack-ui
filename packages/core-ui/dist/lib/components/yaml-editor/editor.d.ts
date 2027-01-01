import { default as React } from 'react';
import { JsonEditorProps } from '../json-editor';
interface ViewerProps {
    ref?: any;
    defaultLang?: string;
    config?: any;
    value: string;
    height?: string | number;
    theme?: string;
    header?: React.ReactNode;
    placeholder?: string;
    variant?: 'bordered' | 'borderless';
    schema?: any;
    path?: string;
    onChange?: (value: string | undefined, event: any) => void;
    onBlur?: () => void;
    onFocus?: () => void;
}
export declare function JsonEditorInner({ value, height, path, schema, isDarkTheme, options, onChange }: JsonEditorProps): import("react/jsx-runtime").JSX.Element;
declare const EditorInner: React.FC<ViewerProps>;
export interface DiffViewerProps {
    original: string;
    modified: string;
    height?: string | number;
    theme?: string;
    header?: React.ReactNode;
    readOnly?: boolean;
    onBlur?: (value: string) => void;
    onChange?: (value: string) => void;
}
export interface DiffEditorHandle {
    getValue: () => string;
}
declare const DiffEditorInner: React.ForwardRefExoticComponent<DiffViewerProps & React.RefAttributes<DiffEditorHandle>>;
export { DiffEditorInner };
export default EditorInner;
