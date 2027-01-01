import e from "../../hooks/useIntl.es.js";
import { useEscHint as t } from "../../hooks/use-esc-hint.es.js";
import "react";
import { Fragment as n, jsx as r, jsxs as i } from "react/jsx-runtime";
import { Button as a, Drawer as o } from "antd";
import { CloseOutlined as s } from "@ant-design/icons";
//#region src/lib/components/scroller-modal/gs-drawer.tsx
var c = !0, l = {
	right: "8px 8px 8px 0",
	left: "8px 0 8px 8px",
	top: "8px 8px 0 8px",
	bottom: "0 8px 8px 8px"
}, u = (u) => {
	let { title: d, closable: f = !0, mask: p, styles: m, floating: h = c, placement: g = "right", ..._ } = u, v = e(), y = typeof m == "function" ? void 0 : m, { EscHint: b } = t({ enabled: !u.keyboard && u.open }), x = (e) => {
		u.onClose?.(e);
	}, S = h ? {
		padding: l[g] ?? "8px 8px 8px 0",
		background: "transparent",
		boxShadow: "none",
		maxWidth: "100vw",
		...y?.wrapper
	} : { ...y?.wrapper }, C = h ? {
		borderRadius: "var(--border-radius-modal, 12px)",
		border: "1px solid var(--color-border-container, var(--ant-color-border-secondary))",
		boxShadow: "var(--ant-box-shadow-secondary)",
		overflow: "hidden",
		...y?.section
	} : {
		borderRadius: "6px 0 0 6px",
		...y?.section
	};
	return /* @__PURE__ */ r(n, { children: /* @__PURE__ */ i(o, {
		..._,
		placement: g,
		styles: {
			wrapper: S,
			root: { ...y?.root },
			body: {
				flex: 1,
				minHeight: 0,
				height: "auto",
				paddingBlock: 16,
				paddingInline: 0,
				overflowX: "hidden",
				...y?.body
			},
			section: C
		},
		closable: !1,
		mask: p,
		title: /* @__PURE__ */ i("div", {
			className: "flex-between flex-center",
			children: [/* @__PURE__ */ r("span", {
				style: {
					color: "var(--ant-color-text)",
					fontWeight: "var(--font-weight-medium)",
					fontSize: "var(--font-size-base)"
				},
				children: d
			}), f && /* @__PURE__ */ r(a, {
				type: "text",
				size: "small",
				onClick: x,
				"aria-label": v.formatMessage({ id: "common.button.close" }),
				children: /* @__PURE__ */ r(s, {})
			})]
		}),
		children: [_.children, b]
	}) });
};
//#endregion
export { u as default };
