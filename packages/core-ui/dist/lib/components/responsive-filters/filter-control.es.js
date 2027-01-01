import e from "../form/base/select.es.js";
import t from "./filter-option-group.es.js";
import { jsx as n } from "react/jsx-runtime";
import { Input as r } from "antd";
import { SearchOutlined as i } from "@ant-design/icons";
//#region src/lib/components/responsive-filters/filter-control.tsx
var a = ({ filter: a, context: o }) => {
	let { value: s, onChange: c, onOpenChange: l } = o;
	switch (a.type) {
		case "input": return /* @__PURE__ */ n(r, {
			allowClear: !0,
			prefix: /* @__PURE__ */ n(i, { style: { color: "var(--ant-color-text-placeholder)" } }),
			...a.inputProps,
			"aria-label": a.label,
			placeholder: a.placeholder ?? a.label,
			disabled: a.disabled,
			style: {
				...a.inputProps?.style,
				width: "100%"
			},
			value: String(s ?? ""),
			onChange: (e) => c(e.target.value)
		});
		case "select": return /* @__PURE__ */ n(e, {
			allowClear: !0,
			...a.selectProps,
			"aria-label": a.label,
			placeholder: a.placeholder ?? a.label,
			disabled: a.disabled,
			style: {
				...a.selectProps?.style,
				width: "100%"
			},
			value: s,
			options: a.options,
			onChange: c,
			onOpenChange: (e) => {
				l(e), a.selectProps?.onOpenChange?.(e);
			}
		});
		case "options": return /* @__PURE__ */ n(t, {
			label: a.label,
			options: a.disabled ? a.options.map((e) => ({
				...e,
				disabled: !0
			})) : a.options,
			value: typeof s == "string" || typeof s == "number" ? s : void 0,
			onChange: c
		});
		case "custom": return a.render(o);
	}
};
//#endregion
export { a as default };
