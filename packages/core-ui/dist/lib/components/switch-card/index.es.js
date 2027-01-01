import e from "./styles.module.es.js";
import { useState as t } from "react";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { Switch as i, Typography as a } from "antd";
//#region src/lib/components/switch-card/index.tsx
var o = (o) => {
	let { label: s, value: c, defaultValue: l, children: u, description: d, onChange: f, showSwitch: p = !0, styles: m, action: h } = o, g = c !== void 0, [_, v] = t(l ?? !1), y = g ? !!c : _, b = (e) => {
		g || v(e), f?.(e);
	};
	return /* @__PURE__ */ r("div", {
		className: e.wrapper,
		style: { ...m?.wrapper },
		children: [
			/* @__PURE__ */ r("div", {
				className: e.buttonWrapper,
				style: { ...m?.checkboxWrapper },
				children: [
					/* @__PURE__ */ n("span", {
						className: e.label,
						style: { ...m?.label },
						children: /* @__PURE__ */ n("span", { children: s })
					}),
					p && /* @__PURE__ */ n(i, {
						checked: y,
						onChange: b
					}),
					h
				]
			}),
			d && /* @__PURE__ */ n(a.Text, {
				type: "secondary",
				children: d
			}),
			y && /* @__PURE__ */ n("div", { children: u })
		]
	});
};
//#endregion
export { o as default };
