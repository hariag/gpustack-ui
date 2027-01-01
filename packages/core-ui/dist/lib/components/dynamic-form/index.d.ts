import { default as React } from 'react';
import { FieldSchema } from './config/types';
interface DynamicFormProps {
    schema: FieldSchema;
    onSubmit: (values: any) => void;
}
declare const DynamicForm: React.FC<DynamicFormProps>;
export default DynamicForm;
