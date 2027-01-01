import e from "./components/label-info2.es.js";
import t from "./wrapper/index.es.js";
import "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Checkbox as i, Form as a } from "antd";
import o from "styled-components";
//#region src/lib/components/form/checkbox.tsx
var s = o.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-inline: 14px;
  cursor: pointer;
  .ant-checkbox-wrapper {
    margin-top: 0 !important;
  }
`, c = (o) => {
	let { label: c, checked: l, required: u, description: d, isInFormItems: f = !0, defaultChecked: p, checkStatus: m, ...h } = o, g = "", _ = a?.Item?.useStatus?.();
	g = o.checkStatus || (f ? _?.status : "") || "";
	let v = (e) => {
		o.onChange?.(e);
	};
	return /* @__PURE__ */ n(t, {
		required: u,
		status: g,
		className: "no-focus",
		children: /* @__PURE__ */ r(s, {
			onClick: () => {
				v({ target: { checked: !l } });
			},
			children: [/* @__PURE__ */ n(e, {
				label: c,
				description: d
			}), /* @__PURE__ */ n(i, {
				...h,
				defaultChecked: p,
				style: {
					marginBottom: 0,
					marginTop: 16,
					marginInline: 0
				},
				checked: l,
				onChange: v
			})]
		})
	});
};
//#endregion
export { c as default };
