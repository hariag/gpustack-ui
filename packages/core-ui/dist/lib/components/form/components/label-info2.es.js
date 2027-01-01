/* empty css              */
import "react";
import { Fragment as e, jsx as t, jsxs as n } from "react/jsx-runtime";
import { Tooltip as r } from "antd";
import { QuestionCircleOutlined as i } from "@ant-design/icons";
//#region src/lib/components/form/components/label-info.tsx
var a = (a) => {
	let { required: o, description: s, label: c, labelExtra: l } = a || {};
	return c ? /* @__PURE__ */ n("span", {
		className: "label-text",
		children: [/* @__PURE__ */ t(r, {
			title: s || !1,
			children: /* @__PURE__ */ n(e, { children: [/* @__PURE__ */ t("span", { children: c }), (o || s) && /* @__PURE__ */ n("span", {
				className: "note-info",
				children: [o ? /* @__PURE__ */ t("span", {
					className: "star",
					style: { color: "red" },
					children: "﹡"
				}) : null, s ? /* @__PURE__ */ t("span", {
					className: "desc desc-icon",
					style: {
						marginLeft: o ? 5 : 0,
						color: "gray"
					},
					children: /* @__PURE__ */ t(i, {})
				}) : null]
			})] })
		}), l]
	}) : null;
};
//#endregion
export { a as default };
