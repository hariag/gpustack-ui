import { TimePickerProps } from 'antd';
import { RangePickerTimeProps } from 'antd/es/time-picker';
import { default as React } from 'react';
import { SealPickerProps } from './date-picker';
/**
 * Floating-label shell for antd's TimePicker / TimePicker.RangePicker.
 * antd's TimePicker is a DatePicker under the hood (same `.ant-picker` markup),
 * so it reuses `PickerField` and the shared date-picker styles verbatim — only
 * the underlying `Picker` differs.
 */
declare const SealTimePicker: React.FC<TimePickerProps & SealPickerProps>;
declare const SealTimeRangePicker: React.FC<RangePickerTimeProps<any> & SealPickerProps>;
type SealTimePickerType = typeof SealTimePicker & {
    RangePicker: typeof SealTimeRangePicker;
};
export { SealTimeRangePicker as TimeRangePicker };
declare const _default: SealTimePickerType;
export default _default;
