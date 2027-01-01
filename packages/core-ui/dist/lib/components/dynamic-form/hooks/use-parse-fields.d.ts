import { FieldSchema } from '../config/types';
interface ParsedField {
    name: (string | number)[];
    schema: FieldSchema;
}
declare const useParsedFields: (schema: Record<string, FieldSchema>) => ParsedField[];
export default useParsedFields;
