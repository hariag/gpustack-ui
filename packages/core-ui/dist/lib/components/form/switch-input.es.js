import e from "./components/label-info2.es.js";
import { useState as t } from "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Switch as i, Tooltip as a } from "antd";
import o from "styled-components";
//#region src/lib/components/form/switch-input.tsx
var s = o.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 8px;
  border: 1px solid var(--ant-color-border);
  border-radius: var(--ant-border-radius);
  padding: 12px 14px;
  min-height: 54px;
`, c = o.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`, l = (o) => {
	let { label: l, description: u, checked: d, defaultChecked: f, onChange: p, children: m, style: h, alwaysShowChildren: g = !0, size: _, btnTips: v } = o, [y, b] = t(f || !1);
	return /* @__PURE__ */ r(s, {
		style: h,
		children: [/* @__PURE__ */ r(c, { children: [/* @__PURE__ */ n(e, {
			label: l,
			description: u
		}), /* @__PURE__ */ n(a, {
			title: v,
			children: /* @__PURE__ */ n(i, {
				size: _,
				checked: d === void 0 ? y : d,
				onChange: (e) => {
					b(e), p?.(e);
				}
			})
		})] }), (g || y) && m]
	});
};
//#endregion
export { l as default };
