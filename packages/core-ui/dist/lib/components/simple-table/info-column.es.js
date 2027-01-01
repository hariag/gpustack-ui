import e from "../../hooks/useIntl.es.js";
import "react";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { Divider as r } from "antd";
//#region src/lib/components/simple-table/info-column.tsx
var i = (i) => {
	let { data: a, fieldList: o, style: s } = i, c = e();
	return !a || typeof a != "object" || !o?.length ? null : /* @__PURE__ */ t("span", {
		className: "flex",
		style: s,
		children: o.map((e, i) => {
			let s = a[e.key];
			return /* @__PURE__ */ n("span", {
				className: "flex-center",
				children: [/* @__PURE__ */ n("span", {
					className: "flex-column flex-center",
					children: [/* @__PURE__ */ n("span", { children: [" ", e.locale ? c.formatMessage({ id: e.label }) : e.label] }), /* @__PURE__ */ n("span", {
						style: { color: "var(--color-white-quaternary)" },
						children: [" ", e.render?.(s, a) ?? s]
					})]
				}), i < o.length - 1 ? /* @__PURE__ */ t(r, {
					orientation: "vertical",
					style: {
						height: 30,
						marginInline: 12,
						borderColor: "var(--color-white-light-2)",
						alignSelf: "center"
					}
				}) : null]
			}, e.key || i);
		})
	});
};
//#endregion
export { i as default };
