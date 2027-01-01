import e from "./components/label-info2.es.js";
import t from "./wrapper/index.es.js";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Form as i, Switch as a } from "antd";
import o from "styled-components";
//#region src/lib/components/form/switch.tsx
var s = o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-inline: 14px;
  .ant-switch {
    margin-top: 0 !important;
  }
`, c = (o) => {
	let { label: c, value: l, required: u, description: d, isInFormItems: f = !0, defaultValue: p, checkStatus: m, labelWidth: h, size: g = "small", ..._ } = o, v = "", y = i?.Item?.useStatus?.();
	v = (f ? y?.status : "") || "";
	let b = (e, t) => {
		o.onChange?.(e, t);
	};
	return /* @__PURE__ */ n(t, {
		required: u,
		status: m || v,
		className: "no-focus",
		disabled: o.disabled,
		children: /* @__PURE__ */ r(s, { children: [/* @__PURE__ */ n(e, {
			label: c,
			description: d
		}), /* @__PURE__ */ n(a, {
			..._,
			size: g,
			defaultValue: p,
			style: {
				marginBottom: 0,
				marginTop: 16,
				marginInline: 0
			},
			value: l,
			onChange: b
		})] })
	});
};
//#endregion
export { c as default };
