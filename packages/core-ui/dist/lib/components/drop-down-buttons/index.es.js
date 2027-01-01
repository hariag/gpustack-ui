import e from "../../hooks/useIntl.es.js";
import t from "../../hooks/useAccess.es.js";
import n from "./index.module.es.js";
import r from "lodash";
import "react";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
import { Button as s, Dropdown as c, Space as l, Tooltip as u } from "antd";
import { MoreOutlined as d } from "@ant-design/icons";
//#region src/lib/components/drop-down-buttons/index.tsx
var f = ({ items: f, size: p = "middle", trigger: m = ["hover"], showText: h, disabled: g, variant: _, color: v, extra: y, onSelect: b }) => {
	let x = e(), S = t(), C = (f ?? []).filter((e) => e ? e?.access ? S?.[e.access] : !0 : !1), w = C.findIndex((e) => e?.type !== "divider"), T = C[w], E = C.slice(w + 1).reduce((e, t) => ((t?.type !== "divider" || e.length > 0 && r.last(e)?.type !== "divider") && e.push(t), e), []);
	r.last(E)?.type === "divider" && E.pop();
	let D = (e) => {
		let t = E.find((t) => t.type !== "divider" && String(t.key) === String(e.key));
		t && b(e.key, t);
	}, O = () => {
		b(T.key, T);
	}, k = (e) => e?.locale || e?.locale === void 0 ? x.formatMessage({ id: e?.label }) : e?.label;
	if (!T) return /* @__PURE__ */ a("span", {});
	let A = k(T), j = typeof A == "string" ? A : void 0;
	return /* @__PURE__ */ a(i, { children: E.length === 0 ? /* @__PURE__ */ a(u, {
		title: A,
		children: /* @__PURE__ */ a(s, {
			className: n[p],
			icon: T.icon,
			size: p,
			...T.props,
			onClick: O,
			"aria-label": j
		})
	}) : /* @__PURE__ */ o(l.Compact, { children: [/* @__PURE__ */ a(i, { children: h ? /* @__PURE__ */ o(s, {
		...T.props,
		disabled: T.disabled || g,
		className: n[p],
		onClick: O,
		size: p,
		icon: T.icon,
		variant: _,
		color: v,
		children: [A, y]
	}) : /* @__PURE__ */ a(u, {
		title: A,
		children: /* @__PURE__ */ a(s, {
			...T.props,
			className: n[p],
			onClick: O,
			size: p,
			icon: T.icon,
			disabled: T.disabled,
			"aria-label": j
		})
	}, "leftButton") }), /* @__PURE__ */ a(c, {
		disabled: g,
		trigger: m,
		placement: "bottomRight",
		styles: {
			root: { minWidth: 160 },
			itemIcon: { fontSize: 14 }
		},
		menu: {
			onClick: D,
			items: E.map((e) => e.type === "divider" ? e : {
				...r.omit(e, [
					"label",
					"locale",
					"onClick"
				]),
				...e.props,
				label: k(e)
			})
		},
		children: /* @__PURE__ */ a(s, {
			icon: /* @__PURE__ */ a(d, {}),
			size: p,
			variant: _,
			color: "default",
			"aria-label": x.formatMessage({ id: "common.button.more" }),
			className: n[p]
		}, "menu")
	})] }) });
};
//#endregion
export { f as default };
