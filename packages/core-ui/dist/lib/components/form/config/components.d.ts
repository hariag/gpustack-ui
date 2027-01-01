import { Checkbox } from 'antd';
import { default as AutoComplete } from '../auto-complete';
import { default as CInput } from '../input';
import { default as SealSelect } from '../select';
import { default as Slider } from '../slider';
import { default as Switch } from '../switch';
declare const components: {
    InputNumber: typeof CInput.Number;
    Select: typeof SealSelect;
    Slider: React.ComponentType<typeof Slider>;
    TextArea: typeof CInput.TextArea;
    Textarea: typeof CInput.TextArea;
    Input: typeof CInput.Input;
    Checkbox: typeof Checkbox;
    Switch: typeof Switch;
    AutoComplete: typeof AutoComplete;
};
export default components;
