import "react";
import { jsx as e, jsxs as t } from "react/jsx-runtime";
import { Checkbox as n, Tooltip as r } from "antd";
import { QuestionCircleOutlined as i } from "@ant-design/icons";
import "antd/es/checkbox";
//#region src/lib/components/form/checkbox-field.tsx
var a = ({ description: a, label: o, checked: s, onChange: c, ...l }) => /* @__PURE__ */ e(n, {
	className: "p-l-6",
	checked: s,
	onChange: c,
	...l,
	children: /* @__PURE__ */ t(r, {
		title: a || !1,
		children: [/* @__PURE__ */ e("span", {
			style: { color: "var(--ant-color-text-tertiary)" },
			children: o
		}), !!a && /* @__PURE__ */ e(i, {
			className: "m-l-4",
			style: { color: "var(--ant-color-text-tertiary)" }
		})]
	})
});
//#endregion
export { a as default };
