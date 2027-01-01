import e from "./hint-input.es.js";
/* empty css                    */
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { Button as r } from "antd";
import { MinusOutlined as i } from "@ant-design/icons";
//#region src/lib/components/list-input/list-item.tsx
var a = (a) => {
	let { onRemove: o, onChange: s, onBlur: c, onPaste: l, label: u, value: d, options: f, trim: p = !0, data: m, required: h, disabled: g, renderItem: _ } = a, v = (e) => {
		s(e);
	};
	return /* @__PURE__ */ n("div", {
		className: "list-item",
		children: [_ ? _(m, {
			onChange: v,
			onBlur: c,
			onPaste: l
		}) : /* @__PURE__ */ t(e, {
			value: d,
			onChange: v,
			onBlur: c,
			onPaste: l,
			label: u,
			sourceOptions: f,
			trim: p,
			placeholder: a.placeholder,
			disabled: g
		}), !h && !g && /* @__PURE__ */ t(r, {
			size: "small",
			className: "btn",
			type: "default",
			shape: "circle",
			icon: /* @__PURE__ */ t(i, {}),
			onClick: o
		})]
	});
};
//#endregion
export { a as default };
