import { default as React } from 'react';
interface RadioButtonsProps {
    options: {
        value: any;
        label: React.ReactNode;
    }[];
    value: string;
    gap?: number;
    onChange: (value: string) => void;
}
declare const RadioButtons: React.FC<RadioButtonsProps>;
export default RadioButtons;
