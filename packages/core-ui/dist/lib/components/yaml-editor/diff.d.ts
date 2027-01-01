import { DiffEditorHandle, DiffViewerProps } from './editor';
export type YamlDiffEditorHandle = DiffEditorHandle;
export type YamlDiffEditorProps = Omit<DiffViewerProps, 'theme'> & {
    isDarkTheme?: boolean;
};
declare const YamlDiffEditor: import('react').ForwardRefExoticComponent<Omit<DiffViewerProps, "theme"> & {
    isDarkTheme?: boolean;
} & import('react').RefAttributes<DiffEditorHandle>>;
export default YamlDiffEditor;
