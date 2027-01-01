import { PickerField as e } from "./date-picker.es.js";
import { forwardRef as t } from "react";
import { jsx as n } from "react/jsx-runtime";
import { TimePicker as r } from "antd";
//#region src/lib/components/form/time-picker.tsx
var i = t((t, i) => /* @__PURE__ */ n(e, {
	...t,
	Picker: r,
	ref: i
})), a = t((t, i) => /* @__PURE__ */ n(e, {
	...t,
	Picker: r.RangePicker,
	ref: i
}));
i.RangePicker = a;
//#endregion
export { a as SealTimeRangePicker, i as default };
