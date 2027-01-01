import { FormWidgetProps } from '../config/types';
declare const FormWidget: React.FC<FormWidgetProps & {
    onChange?: (data: any) => void;
    disabled?: boolean;
}>;
export default FormWidget;
