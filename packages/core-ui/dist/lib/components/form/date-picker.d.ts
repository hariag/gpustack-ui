import { DatePickerProps } from 'antd';
import { RangePickerProps } from 'antd/es/date-picker';
import { default as React } from 'react';
import { SealFormItemProps } from './types';
export type SealPickerProps = SealFormItemProps & {
    alwaysFocus?: boolean;
    ref?: any;
    style?: React.CSSProperties;
};
/**
 * Shared floating-label shell for antd's single DatePicker and RangePicker.
 * `Picker` is the antd component to render; everything else mirrors SealSelect:
 * a `Wrapper` draws the bordered box + floating label, and an `isFocus` state
 * machine keeps the label raised whenever the field is focused, open, or filled.
 */
export declare const PickerField: React.FC<Record<string, any> & SealPickerProps & {
    Picker: React.ComponentType<any>;
}>;
declare const SealDatePicker: React.FC<DatePickerProps & SealPickerProps>;
declare const SealRangePicker: React.FC<RangePickerProps & SealPickerProps>;
type SealDatePickerType = typeof SealDatePicker & {
    RangePicker: typeof SealRangePicker;
};
export { SealRangePicker as RangePicker };
declare const _default: SealDatePickerType;
export default _default;
