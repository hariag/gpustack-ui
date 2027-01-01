import "react";
import { Fragment as e, jsx as t, jsxs as n } from "react/jsx-runtime";
import { Typography as r } from "antd";
import { WarningOutlined as i } from "@ant-design/icons";
//#region src/lib/components/alert-info/index.tsx
var a = (a) => {
	let { message: o, type: s, rows: c = 1, ellipsis: l, style: u } = a;
	return /* @__PURE__ */ t(e, { children: o ? /* @__PURE__ */ n(r.Paragraph, {
		type: s,
		ellipsis: l === void 0 ? {
			rows: c,
			tooltip: o
		} : l,
		style: {
			fontWeight: 400,
			whiteSpace: "pre-line",
			textAlign: "center",
			padding: "2px 5px",
			borderRadius: "var(--border-radius-base)",
			margin: 0,
			backgroundColor: "var(--ant-color-error-bg)",
			...u
		},
		children: [/* @__PURE__ */ t(i, { className: "m-r-8" }), o]
	}) : null });
};
//#endregion
export { a as default };
