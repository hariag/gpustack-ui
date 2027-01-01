import { EditorProps } from '@monaco-editor/react';
export interface JsonEditorProps {
    value: string;
    height?: string | number;
    /** Stable model URI; omitted paths are unique to each mounted editor. */
    path?: string;
    /** Inline JSON schema, registered only for this editor's model. */
    schema?: Record<string, unknown>;
    isDarkTheme?: boolean;
    options?: EditorProps['options'];
    onChange?: EditorProps['onChange'];
}
export default function JsonEditor({ height, ...props }: JsonEditorProps): import("react/jsx-runtime").JSX.Element;
