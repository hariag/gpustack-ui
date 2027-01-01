import { AutoCompleteProps } from 'antd/lib';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
declare const SealAutoComplete: React.FC<AutoCompleteProps & SealFormItemProps & {
    onPaste?: (e: any) => void;
    onInput?: (e: Event) => void;
    clearSpaceOnBlur?: boolean;
    alwaysFocus?: boolean;
}>;
export default SealAutoComplete;
