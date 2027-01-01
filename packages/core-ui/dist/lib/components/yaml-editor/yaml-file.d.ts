export declare const MAX_YAML_FILE_SIZE: number;
export interface YamlFileRejection {
    id: string;
    values: Record<string, string>;
}
export interface YamlFileCandidate {
    name: string;
    type: string;
    size: number;
}
/**
 * Why this file cannot be opened, or `null` when it can.
 *
 * Call it *before* reading the file: reading is already the expensive half, so
 * a file that will not be accepted must never reach `readAsText` /
 * `File.text()`. `accept` on the input is a filter, not a guarantee — a
 * drag-and-drop arrives whatever its name says.
 */
export declare const checkYamlFile: (file: YamlFileCandidate, maxSize?: number) => YamlFileRejection | null;
