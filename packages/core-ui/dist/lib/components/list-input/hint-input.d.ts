import { default as React } from 'react';
interface HintInputProps {
    value: string;
    label?: string;
    onChange: (value: string) => void;
    onBlur?: (e: any) => void;
    onPaste?: (e: any) => void;
    placeholder?: string;
    trim?: boolean;
    disabled?: boolean;
    sourceOptions?: Global.HintOptions[];
}
declare const HintInput: React.FC<HintInputProps>;
export default HintInput;
